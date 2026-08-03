const PLAN_SIZE = 5;
const PLAN_STORAGE_KEY = "meal-planner-plan-v3";
const GROCERY_STORAGE_KEY = "meal-planner-grocery-v2";
const MEAL_DRAFT_KEY = "meal-planner-meals-draft-v1";
const GROCERY_DRAFT_KEY = "meal-planner-master-draft-v1";

try {
  const mealDraft = JSON.parse(localStorage.getItem(MEAL_DRAFT_KEY));
  if (Array.isArray(mealDraft)) meals.splice(0, meals.length, ...mealDraft);
  const groceryDraft = JSON.parse(localStorage.getItem(GROCERY_DRAFT_KEY));
  if (groceryDraft && typeof groceryDraft === "object") {
    Object.keys(MASTER_GROCERIES).forEach(key => delete MASTER_GROCERIES[key]);
    Object.entries(groceryDraft).forEach(([key, value]) => MASTER_GROCERIES[key] = Array.isArray(value) ? value : []);
    SECTION_ORDER.splice(0, SECTION_ORDER.length, ...Object.keys(MASTER_GROCERIES));
  }
} catch {}

function slugify(value) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}


const mealById = new Map(meals.map((meal, index) => {
  meal.id = `${index}-${slugify(meal.name)}`;
  meal.shoppingListIds = [...new Set(meal.shopping_list.map(slugify))];
  return [meal.id, meal];
}));

const ingredientNames = new Map();
meals.forEach(meal => meal.shopping_list.forEach(name => {
  const id = slugify(name);
  if (!ingredientNames.has(id)) ingredientNames.set(id, name);
}));

function inferSection(name) {
  const key = name.toLowerCase();
  if (SECTION_OVERRIDES[key]) return SECTION_OVERRIDES[key];
  if (/onion|pepper|lettuce|salad|potato|tomato|carrot|broccoli|mushroom|fruit|vegetable|garlic|lemon|lime|apple|banana/.test(key)) return "Produce";
  if (/chicken|beef|hamburger|pork|ham|sausage|bacon|fish|shrimp|meat|bologna|hot dog|roast/.test(key)) return "Meat & Seafood";
  if (/cheese|egg|milk|cream|butter/.test(key)) return "Dairy & Eggs";
  if (/bread|bun|roll|biscuit|croissant/.test(key)) return "Bread & Bakery";
  if (/frozen|fries|tater tot|fish stick|hashbrown/.test(key)) return "Frozen";
  if (/sauce|dressing|mayo|mustard|ketchup/.test(key)) return "Sauces & Condiments";
  if (/seasoning|spice|pepper|paprika|cumin|oregano|thyme|rosemary|sage|parsley|dill|cinnamon|nutmeg|clove|allspice|turmeric|curry|cayenne|bay leaves|cardamom|coriander|fennel|marjoram/.test(key)) return "Spices & Seasonings";
  if (/chip|cracker|popcorn/.test(key)) return "Snacks";
  return "Pantry";
}

const masterItemMap = new Map();
SECTION_ORDER.forEach(section => {
  (MASTER_GROCERIES[section] || []).forEach(name => {
    const id = slugify(name);
    masterItemMap.set(id, { id, name, section });
  });
});
ingredientNames.forEach((name, id) => {
  if (!masterItemMap.has(id)) masterItemMap.set(id, { id, name, section: inferSection(name) });
});
const masterItems = [...masterItemMap.values()]
  .sort((a, b) => a.name.localeCompare(b.name));
const masterById = new Map(masterItems.map(item => [item.id, item]));

const elements = {
  pageTitle: document.getElementById("page-title"), intro: document.getElementById("page-intro"),
  lockedCount: document.getElementById("locked-count"), planPage: document.getElementById("meal-plan-page"),
  groceryPage: document.getElementById("grocery-page"), meals: document.getElementById("meals"),
  planOverview: document.getElementById("plan-overview"), rerollButton: document.getElementById("reroll-button"),
  newPlanButton: document.getElementById("new-plan-button"), saveStatus: document.getElementById("save-status"),
  shoppingPanel: document.getElementById("shopping-panel"), masterPanel: document.getElementById("master-panel"),
  shoppingSections: document.getElementById("shopping-sections"), masterSections: document.getElementById("master-sections"),
  progress: document.getElementById("shopping-progress"), masterSearch: document.getElementById("master-search"),
  manualInput: document.getElementById("manual-input"), addManualButton: document.getElementById("add-manual-button"),
  clearCheckedButton: document.getElementById("clear-checked-button"),
  mealPicker: document.getElementById("meal-picker"), mealPickerList: document.getElementById("meal-picker-list")
};

let plan = loadPlan() ?? createPlan();
let grocery = loadGrocery();
let currentPage = "plan";
let groceryView = "shopping";
let pickerSlotIndex = null;
let lastOverviewTap = { index: null, time: 0 };

function shuffle(list) {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function createPlan() { return shuffle(meals).slice(0, PLAN_SIZE).map(meal => ({ mealId: meal.id, locked: false })); }
function loadPlan() {
  try {
    const saved = JSON.parse(localStorage.getItem(PLAN_STORAGE_KEY) || localStorage.getItem("meal-planner-plan-v2"));
    if (!saved?.plan || saved.plan.length !== PLAN_SIZE) return null;
    return saved.plan.every(x => mealById.has(x.mealId)) ? saved.plan : null;
  } catch { return null; }
}
function loadGrocery() {
  try {
    const saved = JSON.parse(localStorage.getItem(GROCERY_STORAGE_KEY) || localStorage.getItem("meal-planner-grocery-v1"));
    return { selected: saved?.selected || [], manual: saved?.manual || [], checked: saved?.checked || {}, excluded: saved?.excluded || [] };
  } catch { return { selected: [], manual: [], checked: {}, excluded: [] }; }
}
function savePlan(message = "Your current plan is saved on this device.") {
  localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify({ plan }));
  elements.saveStatus.textContent = message;
}
function saveGrocery() { localStorage.setItem(GROCERY_STORAGE_KEY, JSON.stringify(grocery)); }

function rerollUnlocked() {
  const indexes = plan.map((item, i) => item.locked ? null : i).filter(i => i !== null);
  if (!indexes.length) { elements.saveStatus.textContent = "All five meals are locked."; return; }
  const current = new Set(plan.map(x => x.mealId));
  const replacements = shuffle(meals.filter(meal => !current.has(meal.id))).slice(0, indexes.length);
  indexes.forEach((planIndex, i) => plan[planIndex] = { mealId: replacements[i].id, locked: false });
  savePlan("Unlocked meals rerolled and saved."); renderAll();
}
function startNewPlan() {
  plan = createPlan(); grocery = { selected: [], manual: [], checked: {}, excluded: [] };
  savePlan("A new plan was created. The shopping list was cleared."); saveGrocery(); renderAll();
}
function restoreMealShoppingItems(mealId) {
  const meal = mealById.get(mealId);
  if (!meal) return;
  const needed = new Set(meal.shoppingListIds);
  grocery.excluded = grocery.excluded.filter(id => !needed.has(id));
  needed.forEach(id => delete grocery.checked[id]);
  saveGrocery();
}

function toggleLock(index) {
  plan[index].locked = !plan[index].locked;
  if (plan[index].locked) restoreMealShoppingItems(plan[index].mealId);
  savePlan(`${mealById.get(plan[index].mealId).name} ${plan[index].locked ? "locked" : "unlocked"}.`);
  renderAll();
}

function createDetailGroup(title, values) {
  const group = document.createElement("div"); group.className = `detail-group${values.length ? "" : " is-empty"}`;
  const h = document.createElement("h3"); h.textContent = title;
  const p = document.createElement("p"); p.textContent = values.length ? values.join(", ") : "None listed";
  group.append(h, p); return group;
}
function lockButton(item, index, compact = false) {
  const meal = mealById.get(item.mealId); const button = document.createElement("button");
  button.className = compact ? "overview-lock-button" : "lock-button"; button.type = "button";
  button.setAttribute("aria-pressed", String(item.locked)); button.setAttribute("aria-label", `${item.locked ? "Unlock" : "Lock"} ${meal.name}`);
  button.textContent = compact ? (item.locked ? "🔒" : "🔓") : (item.locked ? "Locked" : "Lock");
  button.addEventListener("click", () => toggleLock(index)); return button;
}
function createOverviewItem(item, index) {
  const meal = mealById.get(item.mealId), li = document.createElement("li"); li.className = `overview-item${item.locked ? " is-locked" : ""}`;
  const n = document.createElement("span"); n.className = "overview-number"; n.textContent = index + 1;
  const name = document.createElement("span"); name.className = `overview-name${item.locked ? "" : " can-pick"}`; name.textContent = meal.name;
  if (!item.locked) {
    name.setAttribute("title", "Double-tap to choose a specific meal");
    name.addEventListener("dblclick", () => openMealPicker(index));
    name.addEventListener("pointerup", event => {
      if (event.pointerType === "mouse") return;
      const now = Date.now();
      if (lastOverviewTap.index === index && now - lastOverviewTap.time < 375) {
        lastOverviewTap = { index: null, time: 0 };
        openMealPicker(index);
      } else {
        lastOverviewTap = { index, time: now };
      }
    });
  }
  li.append(n, name, lockButton(item, index, true)); return li;
}

function openMealPicker(index) {
  if (plan[index]?.locked) return;
  pickerSlotIndex = index;
  const usedMealIds = new Set(plan.map((item, slot) => slot === index ? null : item.mealId).filter(Boolean));
  const options = meals
    .filter(meal => !usedMealIds.has(meal.id))
    .sort((a, b) => a.name.localeCompare(b.name));
  const fragment = document.createDocumentFragment();
  options.forEach(meal => {
    const button = document.createElement("button");
    button.className = "meal-picker-option";
    button.type = "button";
    button.textContent = meal.name;
    button.addEventListener("click", () => chooseMeal(meal.id));
    fragment.append(button);
  });
  elements.mealPickerList.replaceChildren(fragment);
  elements.mealPicker.showModal();
}

function chooseMeal(mealId) {
  if (pickerSlotIndex === null || !plan[pickerSlotIndex]) return;
  plan[pickerSlotIndex] = { mealId, locked: true };
  restoreMealShoppingItems(mealId);
  savePlan();
  renderAll();
  elements.mealPicker.close();
  pickerSlotIndex = null;
}

function createMealCard(item, index) {
  const meal = mealById.get(item.mealId), card = document.createElement("article"); card.className = `meal-card${item.locked ? " is-locked" : ""}`;
  const header = document.createElement("div"); header.className = "meal-card-header";
  const wrap = document.createElement("div"), number = document.createElement("p"), title = document.createElement("h2");
  number.className = "meal-number"; number.textContent = `Meal ${index + 1}`; title.textContent = meal.name; wrap.append(number, title); header.append(wrap, lockButton(item, index));
  const meta = document.createElement("div"); meta.className = "meal-meta";
  [meal.category, meal.method, meal.time, meal.source].forEach(value => { const span=document.createElement("span"); span.className="meta-pill"; span.textContent=value; meta.append(span); });
  const details = document.createElement("div"); details.className = "meal-details";
  details.append(createDetailGroup("Main", meal.main), createDetailGroup("Sides", meal.sides), createDetailGroup("Add-ons", meal.addons));
  card.append(header, meta, details);
  if (meal.notes && meal.notes.trim()) {
    card.classList.add("has-notes");
    card.addEventListener("click", event => {
      if (event.target.closest("button")) return;
      let notes = card.querySelector(".meal-notes");
      if (notes) { notes.remove(); return; }
      notes = document.createElement("section"); notes.className = "meal-notes";
      const heading = document.createElement("h3"); heading.textContent = "Notes / Recipe";
      const text = document.createElement("div"); text.textContent = meal.notes;
      notes.append(heading, text); card.append(notes);
    });
  }
  return card;
}

function getShoppingItems() {
  const items = new Map();
  function ensure(id, fallbackName, section) {
    if (!items.has(id)) items.set(id, { id, name: masterById.get(id)?.name || fallbackName, section: masterById.get(id)?.section || section || "Other", mealSources: new Set(), selected: false, manual: false });
    return items.get(id);
  }
  plan.filter(x => x.locked).forEach(x => {
    const meal = mealById.get(x.mealId);
    meal.shoppingListIds.forEach(id => ensure(id, ingredientNames.get(id), "Pantry").mealSources.add(meal.id));
  });
  grocery.selected.forEach(id => ensure(id, ingredientNames.get(id), "Other").selected = true);
  grocery.manual.forEach(entry => { const item = ensure(entry.id, entry.name, "Other"); item.manual = true; item.name = entry.name; item.section = "Other"; });
  return [...items.values()].filter(item => !grocery.excluded.includes(item.id)).sort((a,b) => a.name.localeCompare(b.name));
}
function toggleChecked(id) { grocery.checked[id] = !grocery.checked[id]; saveGrocery(); renderShopping(); }
function toggleMaster(id) {
  const isSelected = grocery.selected.includes(id);
  grocery.selected = isSelected ? grocery.selected.filter(x => x !== id) : [...grocery.selected, id];
  if (!isSelected) grocery.excluded = grocery.excluded.filter(x => x !== id);
  if (isSelected && !getShoppingItems().some(x => x.id === id)) delete grocery.checked[id];
  saveGrocery(); renderGrocery();
}
function addManualItems() {
  const lines = elements.manualInput.value.split(/\n/).map(x => x.trim()).filter(Boolean);
  lines.forEach(name => {
    const base = `manual-${slugify(name) || "item"}`; let id = base, i = 2;
    while (grocery.manual.some(x => x.id === id && x.name.toLowerCase() !== name.toLowerCase())) id = `${base}-${i++}`;
    if (!grocery.manual.some(x => x.name.toLowerCase() === name.toLowerCase())) grocery.manual.push({ id, name });
  });
  elements.manualInput.value = ""; saveGrocery(); renderShopping();
}
function removeItem(item) {
  if (item.manual) grocery.manual = grocery.manual.filter(x => x.id !== item.id);
  grocery.selected = grocery.selected.filter(id => id !== item.id);
  if (item.mealSources.size && !grocery.excluded.includes(item.id)) grocery.excluded.push(item.id);
  delete grocery.checked[item.id];
  saveGrocery(); renderGrocery();
}
function clearChecked() {
  const checkedIds = new Set(Object.entries(grocery.checked).filter(([,v]) => v).map(([id]) => id));
  grocery.manual = grocery.manual.filter(x => !checkedIds.has(x.id));
  grocery.selected = grocery.selected.filter(id => !checkedIds.has(id));
  checkedIds.forEach(id => delete grocery.checked[id]); saveGrocery(); renderGrocery();
}

function sectionElement(name, items, itemRenderer, autoCollapse = false) {
  const details = document.createElement("details"); details.className = "grocery-section";
  const remaining = items.filter(item => !grocery.checked[item.id]).length;
  details.open = !(autoCollapse && items.length && remaining === 0);
  const summary = document.createElement("summary");
  const title = document.createElement("span"); title.textContent = name;
  const count = document.createElement("span"); count.className = "section-count"; count.textContent = autoCollapse ? remaining : items.length;
  summary.append(title, count); const list = document.createElement("div"); list.className = "grocery-items";
  items.forEach(item => list.append(itemRenderer(item))); details.append(summary, list); return details;
}
function shoppingRow(item) {
  const row = document.createElement("div"); row.className = `shopping-row${grocery.checked[item.id] ? " is-checked" : ""}`;
  const label = document.createElement("label"); label.className = "shopping-label";
  const checkbox = document.createElement("input"); checkbox.type = "checkbox"; checkbox.checked = !!grocery.checked[item.id]; checkbox.addEventListener("change", () => toggleChecked(item.id));
  const text = document.createElement("span"); text.className = "shopping-name"; text.textContent = item.name + (item.mealSources.size > 1 ? ` (${item.mealSources.size})` : "");
  label.append(checkbox, text); row.append(label);
  const remove=document.createElement("button"); remove.className="remove-item"; remove.type="button"; remove.textContent="×"; remove.setAttribute("aria-label",`Remove ${item.name} from this shopping list`); remove.addEventListener("click",()=>removeItem(item)); row.append(remove);
  return row;
}
function renderShopping() {
  const items = getShoppingItems(), completed = items.filter(x => grocery.checked[x.id]).length;
  elements.progress.textContent = `${completed} / ${items.length} completed`;
  const frag = document.createDocumentFragment();
  SECTION_ORDER.forEach(section => { const sectionItems = items.filter(x => x.section === section); if (sectionItems.length) frag.append(sectionElement(section, sectionItems, shoppingRow, true)); });
  if (!items.length) { const empty=document.createElement("p"); empty.className="empty-state"; empty.textContent="Lock meals or add items from the Master List."; frag.append(empty); }
  elements.shoppingSections.replaceChildren(frag);
}
function masterRow(item) {
  const label = document.createElement("label"); label.className = "master-row";
  const checkbox = document.createElement("input"); checkbox.type="checkbox"; checkbox.checked=grocery.selected.includes(item.id); checkbox.addEventListener("change",()=>toggleMaster(item.id));
  const name=document.createElement("span"); name.textContent=item.name; label.append(checkbox,name); return label;
}

function anchorOpenedSection(section) {
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      section.scrollIntoView({ block: "start", behavior: "auto" });
    });
  });
}
let openMasterSection = null;
function renderMaster() {
  const query = elements.masterSearch.value.trim().toLowerCase();
  const filtered = masterItems.filter(x => x.name.toLowerCase().includes(query)); const frag=document.createDocumentFragment();
  SECTION_ORDER.forEach(section => {
    const arr = filtered.filter(x => x.section === section);
    if (!arr.length) return;
    const group = sectionElement(section, arr, masterRow, false);
    group.open = openMasterSection === section;
    group.addEventListener("toggle", () => {
      if (!group.parentElement) return;
      if (group.open) {
        openMasterSection = section;
        group.parentElement.querySelectorAll("details.grocery-section").forEach(other => {
          if (other !== group) other.open = false;
        });
        anchorOpenedSection(group);
      } else if (openMasterSection === section) {
        openMasterSection = null;
      }
    });
    frag.append(group);
  });
  elements.masterSections.replaceChildren(frag);
}
function renderPlan() {
  const overview=document.createDocumentFragment(), cards=document.createDocumentFragment();
  plan.forEach((item,i)=>{ overview.append(createOverviewItem(item,i)); cards.append(createMealCard(item,i)); });
  elements.planOverview.replaceChildren(overview); elements.meals.replaceChildren(cards); elements.lockedCount.textContent=plan.filter(x=>x.locked).length;
}
function renderGrocery() { renderShopping(); renderMaster(); }
function renderAll() { renderPlan(); renderGrocery(); }
function showPage(page) {
  currentPage=page; const planActive=page==="plan"; elements.planPage.hidden=!planActive; elements.groceryPage.hidden=planActive;
  elements.pageTitle.textContent=planActive?"Meal Planner":"Grocery List";
  elements.intro.textContent=planActive?"Lock the meals you want. Reroll everything else.":"Build at home. Check items off while you shop.";
  document.querySelectorAll("[data-page]").forEach(btn=>btn.classList.toggle("is-active",btn.dataset.page===page));
  elements.lockedCount.parentElement.hidden=!planActive; if(!planActive) renderGrocery(); window.scrollTo({top:0,behavior:"instant"});
}
function showGroceryView(view) {
  groceryView=view; elements.shoppingPanel.hidden=view!=="shopping"; elements.masterPanel.hidden=view!=="master";
  document.querySelectorAll("[data-grocery-view]").forEach(btn=>btn.classList.toggle("is-active",btn.dataset.groceryView===view));
}

document.querySelectorAll("[data-page]").forEach(btn=>btn.addEventListener("click",()=>showPage(btn.dataset.page)));
document.querySelectorAll("[data-grocery-view]").forEach(btn=>btn.addEventListener("click",()=>showGroceryView(btn.dataset.groceryView)));
elements.rerollButton.addEventListener("click",rerollUnlocked); elements.newPlanButton.addEventListener("click",startNewPlan);
elements.addManualButton.addEventListener("click",addManualItems); elements.clearCheckedButton.addEventListener("click",clearChecked);
elements.masterSearch.addEventListener("input",renderMaster);
elements.mealPicker.addEventListener("cancel", event => event.preventDefault());
savePlan(); saveGrocery(); renderAll(); showPage("plan"); showGroceryView("shopping");

// Browser data editors -------------------------------------------------------
const PICKER_VALUES = {
  category: ["Breakfast", "Lunch", "Dinner", "Sandwich", "Casserole", "Soup", "Side", "Dessert"],
  method: ["Cooktop", "Oven", "Grill", "Griddle", "Slow Cooker", "Air Fryer", "No Cook"],
  source: ["Pantry", "Plan"]
};
function pickerValuesFor(field) {
  if (field === "time") {
    return [...new Set(meals.map(meal => meal.time).filter(Boolean))]
      .sort((a, b) => {
        const numberA = Number.parseInt(a, 10);
        const numberB = Number.parseInt(b, 10);
        if (Number.isNaN(numberA) && Number.isNaN(numberB)) return a.localeCompare(b);
        if (Number.isNaN(numberA)) return 1;
        if (Number.isNaN(numberB)) return -1;
        return numberA - numberB || a.localeCompare(b);
      });
  }
  return PICKER_VALUES[field] || [];
}
const editor = {
  mealDialog: document.getElementById("meal-editor-dialog"), groceryDialog: document.getElementById("grocery-editor-dialog"),
  mealSelector: document.getElementById("meal-editor-selector"), mealList: document.getElementById("meal-editor-list"),
  mealForm: document.getElementById("meal-editor-form"), addMeal: document.getElementById("add-meal-button"),
  exportMeals: document.getElementById("export-meals-button"), exportGroceries: document.getElementById("export-groceries-button"),
  grocerySections: document.getElementById("grocery-editor-sections"), addGrocery: document.getElementById("add-grocery-button"),
  valuePicker: document.getElementById("value-picker"), valueOptions: document.getElementById("value-picker-options"),
  groceryItemDialog: document.getElementById("grocery-item-editor"), groceryItemForm: document.getElementById("grocery-item-form"),
  suggestions: document.getElementById("grocery-suggestions")
};
let editingMealIndex = null, editingGrocery = null, mealEditBuffer = null;
const fieldEls = {
  name: document.getElementById("edit-meal-name"), category: document.getElementById("edit-meal-category"),
  method: document.getElementById("edit-meal-method"), time: document.getElementById("edit-meal-time"), source: document.getElementById("edit-meal-source"),
  main: document.getElementById("edit-meal-main"), sides: document.getElementById("edit-meal-sides"), addons: document.getElementById("edit-meal-addons"),
  shopping_list: document.getElementById("edit-meal-shopping"), notes: document.getElementById("edit-meal-notes")
};
function lines(value) { return value.split(/\n/).map(x => x.trim()).filter(Boolean); }
function rebuildDataIndexes() {
  mealById.clear(); ingredientNames.clear(); masterItemMap.clear(); masterById.clear();
  meals.forEach((meal,index) => { meal.notes ||= ""; meal.id=`${index}-${slugify(meal.name)}`; meal.shopping_list ||= []; meal.shoppingListIds=[...new Set(meal.shopping_list.map(slugify))]; mealById.set(meal.id,meal); meal.shopping_list.forEach(name=>{const id=slugify(name);if(!ingredientNames.has(id))ingredientNames.set(id,name);}); });
  SECTION_ORDER.splice(0,SECTION_ORDER.length,...Object.keys(MASTER_GROCERIES));
  SECTION_ORDER.forEach(section=>(MASTER_GROCERIES[section]||[]).forEach(name=>{const id=slugify(name);masterItemMap.set(id,{id,name,section});}));
  ingredientNames.forEach((name,id)=>{if(!masterItemMap.has(id))masterItemMap.set(id,{id,name,section:inferSection(name)});});
  masterItems.splice(0,masterItems.length,...[...masterItemMap.values()].sort((a,b)=>a.name.localeCompare(b.name)));
  masterItems.forEach(item=>masterById.set(item.id,item));
  plan = plan.map((entry,i) => mealById.has(entry.mealId) ? entry : {mealId: meals[i % meals.length].id,locked:false});
  savePlan(); renderAll();
}
function saveMealDraft(){ localStorage.setItem(MEAL_DRAFT_KEY,JSON.stringify(meals.map(({id,shoppingListIds,...meal})=>meal))); }
function saveGroceryDraft(){ localStorage.setItem(GROCERY_DRAFT_KEY,JSON.stringify(MASTER_GROCERIES)); }
function renderMealEditorList(){
  editor.mealForm.hidden=true; editor.mealSelector.hidden=false;
  const frag=document.createDocumentFragment();
  meals.map((meal,index)=>({meal,index})).sort((a,b)=>a.meal.name.localeCompare(b.meal.name)).forEach(({meal,index})=>{const b=document.createElement("button");b.className="editor-list-button";b.type="button";b.textContent=meal.name;b.onclick=()=>openMealEdit(index);frag.append(b);});
  editor.mealList.replaceChildren(frag);
}
function openMealEdit(index){
  editingMealIndex=index;
  const base=index===null?{category:"Dinner",name:"New Meal",method:"Cooktop",time:"30 Minutes",source:"Plan",main:[],sides:[],addons:[],shopping_list:[],notes:""}:meals[index];
  mealEditBuffer=JSON.parse(JSON.stringify(base));
  Object.keys(fieldEls).forEach(key=>{ if(["category","method","time","source"].includes(key)) fieldEls[key].textContent=mealEditBuffer[key]||""; else fieldEls[key].value=Array.isArray(mealEditBuffer[key])?mealEditBuffer[key].join("\n"):(mealEditBuffer[key]||""); });
  editor.mealSelector.hidden=true;editor.mealForm.hidden=false;document.getElementById("delete-meal-button").hidden=index===null;
}
function collectMeal(){ return {category:fieldEls.category.textContent,name:fieldEls.name.value.trim(),method:fieldEls.method.textContent,time:fieldEls.time.textContent,source:fieldEls.source.textContent,main:lines(fieldEls.main.value),sides:lines(fieldEls.sides.value),addons:lines(fieldEls.addons.value),shopping_list:lines(fieldEls.shopping_list.value),notes:fieldEls.notes.value.trim()}; }
editor.mealForm.addEventListener("submit",e=>{e.preventDefault();const value=collectMeal();if(!value.name)return;if(editingMealIndex===null){meals.push(value);}else{const oldId=meals[editingMealIndex].id;const newId=`${editingMealIndex}-${slugify(value.name)}`;plan.forEach(entry=>{if(entry.mealId===oldId)entry.mealId=newId;});meals[editingMealIndex]=value;}saveMealDraft();rebuildDataIndexes();renderMealEditorList();});
document.getElementById("back-to-meals-button").onclick=renderMealEditorList;
document.getElementById("delete-meal-button").onclick=()=>{if(editingMealIndex===null)return;meals.splice(editingMealIndex,1);saveMealDraft();rebuildDataIndexes();renderMealEditorList();};
editor.addMeal.onclick=()=>openMealEdit(null);
document.querySelectorAll("[data-meal-field]").forEach(button=>button.onclick=()=>{const field=button.dataset.mealField;editor.valueOptions.replaceChildren(...pickerValuesFor(field).map(value=>{const b=document.createElement("button");b.type="button";b.className="value-picker-option";b.textContent=value;b.onclick=()=>{fieldEls[field].textContent=value;editor.valuePicker.close();};return b;}));editor.valuePicker.showModal();});
fieldEls.shopping_list.addEventListener("input",()=>{const current=fieldEls.shopping_list.value.split(/\n/).pop().trim().toLowerCase();if(!current){editor.suggestions.hidden=true;return;}const matches=masterItems.filter(x=>x.name.toLowerCase().includes(current)).slice(0,8);editor.suggestions.replaceChildren(...matches.map(item=>{const b=document.createElement("button");b.type="button";b.className="autocomplete-option";b.textContent=item.name;b.onclick=()=>{const arr=fieldEls.shopping_list.value.split(/\n/);arr[arr.length-1]=item.name;fieldEls.shopping_list.value=arr.join("\n")+"\n";editor.suggestions.hidden=true;fieldEls.shopping_list.focus();};return b;}));editor.suggestions.hidden=!matches.length;});
function renderGroceryEditor(){
  document.getElementById("edit-grocery-section").replaceChildren(...SECTION_ORDER.map(s=>new Option(s,s)));
  const frag=document.createDocumentFragment();
  SECTION_ORDER.forEach(section=>{const items=(MASTER_GROCERIES[section]||[]).slice().sort((a,b)=>a.localeCompare(b));const d=document.createElement("details");d.className="grocery-section";const sum=document.createElement("summary");sum.innerHTML=`<span>${section}</span><span class="section-count">${items.length}</span>`;const list=document.createElement("div");list.className="grocery-items";items.forEach(name=>{const b=document.createElement("button");b.type="button";b.className="grocery-edit-row";b.textContent=name;b.onclick=()=>openGroceryEdit(section,name);list.append(b);});d.append(sum,list);d.addEventListener("toggle",()=>{if(d.open){d.parentElement.querySelectorAll("details").forEach(o=>{if(o!==d)o.open=false;});anchorOpenedSection(d);}});frag.append(d);});
  editor.grocerySections.replaceChildren(frag);
}
function mealsUsingGrocery(name){
  const target=slugify(name);
  return meals.filter(meal=>(meal.shopping_list||[]).some(item=>slugify(item)===target)).map(meal=>meal.name).sort((a,b)=>a.localeCompare(b));
}
function renderGroceryUsage(name){
  const box=document.getElementById("grocery-item-usage"), title=document.getElementById("grocery-item-usage-title"), list=document.getElementById("grocery-item-usage-list");
  const usedBy=name?mealsUsingGrocery(name):[];
  box.hidden=!name;
  if(!name)return;
  title.textContent=usedBy.length?`Used by ${usedBy.length} meal${usedBy.length===1?"":"s"}`:"Not used by any meals";
  list.replaceChildren(...usedBy.map(mealName=>{const li=document.createElement("li");li.textContent=mealName;return li;}));
  list.hidden=!usedBy.length;
}
function openGroceryEdit(section,name){editingGrocery=name?{section,name}:null;document.getElementById("edit-grocery-name").value=name||"";document.getElementById("edit-grocery-section").value=section||SECTION_ORDER[0];document.getElementById("delete-grocery-button").hidden=!name;renderGroceryUsage(name);editor.groceryItemDialog.showModal();}
editor.addGrocery.onclick=()=>openGroceryEdit(SECTION_ORDER[0],"");
editor.groceryItemForm.addEventListener("submit",e=>{e.preventDefault();const name=document.getElementById("edit-grocery-name").value.trim(),section=document.getElementById("edit-grocery-section").value;if(!name)return;if(editingGrocery)MASTER_GROCERIES[editingGrocery.section]=MASTER_GROCERIES[editingGrocery.section].filter(x=>x!==editingGrocery.name);MASTER_GROCERIES[section] ||= [];if(!MASTER_GROCERIES[section].some(x=>x.toLowerCase()===name.toLowerCase()))MASTER_GROCERIES[section].push(name);saveGroceryDraft();rebuildDataIndexes();editor.groceryItemDialog.close();renderGroceryEditor();});
document.getElementById("cancel-grocery-edit").onclick=()=>editor.groceryItemDialog.close();
document.getElementById("delete-grocery-button").onclick=()=>{if(!editingGrocery)return;MASTER_GROCERIES[editingGrocery.section]=MASTER_GROCERIES[editingGrocery.section].filter(x=>x!==editingGrocery.name);saveGroceryDraft();rebuildDataIndexes();editor.groceryItemDialog.close();renderGroceryEditor();};
function jsString(value){return JSON.stringify(value,null,2);}
function downloadFile(name,text){const blob=new Blob([text],{type:"text/javascript"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function exportMeals(){const clean=meals.map(({id,shoppingListIds,...meal})=>({...meal,notes:meal.notes||""}));downloadFile("meals.js",`// Edit and add meal objects in this file.\nconst meals = ${jsString(clean)};\n`);localStorage.removeItem(MEAL_DRAFT_KEY);}
function exportGroceries(){downloadFile("groceries.js",`// Edit the master grocery catalog in this file.\nconst MASTER_GROCERIES = ${jsString(MASTER_GROCERIES)};\n\nconst SECTION_ORDER = Object.keys(MASTER_GROCERIES);\n\nconst SECTION_OVERRIDES = ${jsString(SECTION_OVERRIDES)};\n`);localStorage.removeItem(GROCERY_DRAFT_KEY);}
function holdToExport(button,callback){let timer=null,start=()=>{button.classList.add("is-holding");timer=setTimeout(()=>{button.classList.remove("is-holding");callback();timer=null;},3000);},stop=()=>{button.classList.remove("is-holding");if(timer){clearTimeout(timer);timer=null;}};button.addEventListener("pointerdown",start);["pointerup","pointerleave","pointercancel"].forEach(x=>button.addEventListener(x,stop));button.addEventListener("contextmenu",e=>e.preventDefault());}
holdToExport(editor.exportMeals,exportMeals);holdToExport(editor.exportGroceries,exportGroceries);
function addLongPress(button,callback){let timer,long=false;button.addEventListener("pointerdown",()=>{long=false;timer=setTimeout(()=>{long=true;callback();},700);});["pointerup","pointerleave","pointercancel"].forEach(type=>button.addEventListener(type,()=>clearTimeout(timer)));button.addEventListener("click",e=>{if(long){e.preventDefault();e.stopImmediatePropagation();long=false;}},true);button.addEventListener("contextmenu",e=>e.preventDefault());}
const navButtons=[...document.querySelectorAll("[data-page]")];
addLongPress(navButtons.find(x=>x.dataset.page==="plan"),()=>{renderMealEditorList();editor.mealDialog.showModal();});
addLongPress(navButtons.find(x=>x.dataset.page==="grocery"),()=>{renderGroceryEditor();editor.groceryDialog.showModal();});
document.querySelectorAll("[data-close-editor]").forEach(b=>b.onclick=()=>b.closest("dialog").close());
[editor.mealDialog,editor.groceryDialog,editor.valuePicker,editor.groceryItemDialog].forEach(d=>d.addEventListener("cancel",e=>{e.preventDefault();d.close();}));
