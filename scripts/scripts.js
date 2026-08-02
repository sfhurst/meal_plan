const meals = [
  {
    category: "Side",
    name: "Beans & Rice",
    method: "Cooktop",
    time: "20 Minutes",
    source: "Pantry",
    main: ["Beans", "Rice"],
    sides: [],
    addons: ["Smoked Sausage", "Onions", "Tomatoes", "Beans"],
    shopping_list: ["Beans", "Rice", "Smoked Sausage", "Onions", "Tomatoes"],
  },
  {
    category: "Sandwich",
    name: "Fried Bologna Sandwiches",
    method: "Cooktop",
    time: "20 Minutes",
    source: "Pantry",
    main: ["Bologna", "Bread"],
    sides: ["Chips", "Fries", "Tater Tots", "Slaw"],
    addons: ["Onions"],
    shopping_list: ["Bologna", "Bread", "Chips", "Fries", "Tater Tots", "Slaw", "Onions"],
  },
  {
    category: "Sandwich",
    name: "Fried Egg Sandwiches",
    method: "Griddle",
    time: "20 Minutes",
    source: "Pantry",
    main: ["Fried Eggs", "Bread"],
    sides: ["Chips", "Fries", "Tater Tots", "Slaw"],
    addons: ["Mayo", "Cheese"],
    shopping_list: ["Fried Eggs", "Bread", "Chips", "Fries", "Tater Tots", "Slaw", "Mayo", "Cheese"],
  },
  {
    category: "Sandwich",
    name: "Hot Dogs",
    method: "Cooktop",
    time: "20 Minutes",
    source: "Pantry",
    main: ["Hot Dogs", "Buns"],
    sides: ["Chips", "Fries", "Tater Tots", "Mac & Cheese", "Slaw"],
    addons: ["Onions", "Peppers"],
    shopping_list: ["Hot Dogs", "Buns", "Chips", "Fries", "Tater Tots", "Mac & Cheese", "Slaw", "Onions", "Peppers"],
  },
  {
    category: "Side",
    name: "Chef Salad",
    method: "Cold Prep",
    time: "20 Minutes",
    source: "Pantry",
    main: ["Salad", "Deli Meat", "Salad Dressing"],
    sides: ["Bread", "Cheese"],
    addons: ["Onions", "Mushrooms", "Boiled Eggs"],
    shopping_list: ["Salad", "Deli Meat", "Salad Dressing", "Bread", "Cheese", "Onions", "Mushrooms", "Boiled Eggs"],
  },
  {
    category: "Side",
    name: "Mac & Cheese & Peas",
    method: "Cooktop",
    time: "20 Minutes",
    source: "Pantry",
    main: ["Macaroni Noodles", "Cheese"],
    sides: ["Peas"],
    addons: [],
    shopping_list: ["Macaroni Noodles", "Cheese", "Peas"],
  },
  {
    category: "Breakfast",
    name: "Pancakes / Waffles / French Toast",
    method: "Griddle",
    time: "20 Minutes",
    source: "Pantry",
    main: ["Pancakes", "Waffles", "French Toast"],
    sides: ["Eggs", "Bacon", "Sausage"],
    addons: ["Chocolate Chips", "Whipped Cream", "Fruits"],
    shopping_list: ["Pancakes", "Waffles", "French Toast", "Eggs", "Bacon", "Sausage", "Chocolate Chips", "Whipped Cream", "Fruits"],
  },
  {
    category: "Dinner",
    name: "Spaghetti",
    method: "Cooktop",
    time: "20 Minutes",
    source: "Pantry",
    main: ["Spaghetti"],
    sides: ["Cheese Bread", "Salad"],
    addons: ["Rao's"],
    shopping_list: ["Spaghetti", "Cheese Bread", "Salad", "Rao's"],
  },
  {
    category: "Sandwich",
    name: "Sub Sandwiches",
    method: "Cold Prep",
    time: "20 Minutes",
    source: "Plan",
    main: ["Deli Meats", "Sub Buns", "Cabbage Wraps"],
    sides: ["Chips", "Fries", "Tater Tots", "Slaw"],
    addons: ["Mayo", "Cheese", "Onions", "Lettuce"],
    shopping_list: ["Deli Meats", "Sub Buns", "Cabbage Wraps", "Chips", "Fries", "Tater Tots", "Slaw", "Mayo", "Cheese", "Onions", "Lettuce"],
  },
  {
    category: "Breakfast",
    name: "Bacon & Eggs / Omelette",
    method: "Cooktop",
    time: "30 Minutes",
    source: "Pantry",
    main: ["Eggs", "Bacon", "Sausage"],
    sides: ["Hashbrowns", "Skillet Potatoes", "Biscuits", "Tater Tots"],
    addons: [],
    shopping_list: ["Eggs", "Bacon", "Sausage", "Hashbrowns", "Skillet Potatoes", "Biscuits", "Tater Tots"],
  },
  {
    category: "Side",
    name: "Beans & Cornbread",
    method: "Range",
    time: "30 Minutes",
    source: "Pantry",
    main: ["Beans", "Cornbread"],
    sides: [],
    addons: ["Mayo"],
    shopping_list: ["Beans", "Cornbread", "Mayo"],
  },
  {
    category: "Breakfast",
    name: "Biscuits & Gravy",
    method: "Range",
    time: "30 Minutes",
    source: "Pantry",
    main: ["Biscuits", "Sausage Gravy"],
    sides: ["Eggs"],
    addons: [],
    shopping_list: ["Biscuits", "Sausage Gravy", "Eggs"],
  },
  {
    category: "Sandwich",
    name: "Chicken Salad",
    method: "Cold Prep",
    time: "30 Minutes",
    source: "Plan",
    main: ["Chicken", "Mayo", "Croissants", "Cabbage Wrap"],
    sides: ["Slaw"],
    addons: ["Grapes", "Olives"],
    shopping_list: ["Chicken", "Mayo", "Croissants", "Cabbage Wrap", "Slaw", "Grapes", "Olives"],
  },
  {
    category: "Dinner",
    name: "Fish Sticks",
    method: "Range",
    time: "30 Minutes",
    source: "Pantry",
    main: ["Fish Sticks"],
    sides: ["Mac & Cheese", "Corn", "Mashed Potatoes"],
    addons: [],
    shopping_list: ["Fish Sticks", "Mac & Cheese", "Corn", "Mashed Potatoes"],
  },
  {
    category: "Sandwich",
    name: "Grilled Cheese & Tomato Soup",
    method: "Griddle",
    time: "30 Minutes",
    source: "Pantry",
    main: ["Grilled Cheese"],
    sides: ["Tomato Soup"],
    addons: ["Basil"],
    shopping_list: ["Grilled Cheese", "Tomato Soup", "Basil"],
  },
  {
    category: "Dinner",
    name: "Alfredo",
    method: "Cooktop",
    time: "40 Minutes",
    source: "Pantry",
    main: ["Pasta"],
    sides: ["Garlic Bread"],
    addons: ["Chicken", "Shrimp", "Broccoli"],
    shopping_list: ["Pasta", "Garlic Bread", "Heavy Cream", "Parmesan Cheese", "Butter", "Garlic", "Fresh Basil", "Oregano", "Italian Seasoning"],
  },
  {
    category: "Dinner",
    name: "Chili",
    method: "Cooktop",
    time: "2 Hours",
    source: "Plan",
    main: ["Hamburger", "Chorizo", "Peppers"],
    sides: ["Crackers", "Cornbread"],
    addons: ["Beans", "Cheese", "Onions"],
    shopping_list: ["Hamburger", "Chorizo", "Peppers", "Crackers", "Cornbread", "Beans", "Cheese", "Onions"],
  },
  {
    category: "Dinner",
    name: "Potato Soup",
    method: "Crockpot",
    time: "6 Hours",
    source: "Pantry",
    main: ["Potatoes", "Milk", "Onions"],
    sides: ["Oyster Crackers"],
    addons: ["Cheese"],
    shopping_list: ["Potatoes", "Milk", "Onions", "Oyster Crackers", "Cheese"],
  },
  {
    category: "Sandwich",
    name: "French Bread Chicken Sandwiches",
    method: "Cooktop",
    time: "30 Minutes",
    source: "Plan",
    main: ["Chicken", "French Bread", "Cabbage Wrap"],
    sides: ["Chips", "Fries", "Tater Tots", "Slaw"],
    addons: ["Mayo", "Cheese", "Onions"],
    shopping_list: ["Chicken", "French Bread", "Cabbage Wrap", "Chips", "Fries", "Tater Tots", "Slaw", "Mayo", "Cheese", "Onions"],
  },
  {
    category: "Side",
    name: "Fried Rice",
    method: "Cooktop",
    time: "30 Minutes",
    source: "Pantry",
    main: ["Rice"],
    sides: [],
    addons: ["Peas", "Carrots", "Onions", "Eggs"],
    shopping_list: ["Rice", "Peas", "Carrots", "Onions", "Eggs"],
  },
  {
    category: "Sandwich",
    name: "Hot Ham & Cheese Sandwiches",
    method: "Griddle",
    time: "30 Minutes",
    source: "Plan",
    main: ["Ham", "Cheese", "Bread"],
    sides: ["Chips", "Fries", "Tater Tots", "Slaw"],
    addons: ["Mayo", "Onions"],
    shopping_list: ["Ham", "Cheese", "Bread", "Chips", "Fries", "Tater Tots", "Slaw", "Mayo", "Onions"],
  },
  {
    category: "Sandwich",
    name: "Pulled Pork Sandwiches",
    method: "Cooktop",
    time: "30 Minutes",
    source: "Plan",
    main: ["Pulled Pork / Pork Loin", "Buns"],
    sides: ["Chips", "Fries", "Tater Tots", "Slaw"],
    addons: ["Mayo"],
    shopping_list: ["Pulled Pork / Pork Loin", "Buns", "Chips", "Fries", "Tater Tots", "Slaw", "Mayo"],
  },
  {
    category: "Dinner",
    name: "Spaghetti Cacio e Pepe",
    method: "Cooktop",
    time: "30 Minutes",
    source: "Pantry",
    main: ["Spaghetti Noodles", "Parmigiano-Reggiano", "Pecorino-Romano"],
    sides: [],
    addons: ["Lemon", "Garlic"],
    shopping_list: ["Spaghetti Noodles", "Parmigiano-Reggiano", "Pecorino-Romano", "Lemon", "Garlic"],
  },
  {
    category: "Side",
    name: "Tater Tots",
    method: "Oven",
    time: "30 Minutes",
    source: "Pantry",
    main: ["Tater Tots"],
    sides: [],
    addons: ["Cheese", "Pulled Pork", "Onions", "Peppers"],
    shopping_list: ["Tater Tots", "Cheese", "Pulled Pork", "Onions", "Peppers"],
  },
  {
    category: "Dinner",
    name: "Baked Ham",
    method: "Range",
    time: "40 Minutes",
    source: "Plan",
    main: ["Ham", "Pineapple", "Cherries", "Brown Sugar"],
    sides: ["Mashed Potatoes", "Corn", "Rolls"],
    addons: [],
    shopping_list: ["Ham", "Pineapple", "Cherries", "Brown Sugar", "Mashed Potatoes", "Corn", "Rolls"],
  },
  {
    category: "Casserole",
    name: "Baked Mac & Cheese",
    method: "Range",
    time: "40 Minutes",
    source: "Pantry",
    main: ["Macaroni Noodles", "Cheese"],
    sides: ["Bread"],
    addons: [],
    shopping_list: ["Macaroni Noodles", "Cheese", "Bread"],
  },
  {
    category: "Dinner",
    name: "Black Bean Burritos",
    method: "Cooktop",
    time: "40 Minutes",
    source: "Pantry",
    main: ["Black Beans", "Tortillas", "Cream Cheese"],
    sides: ["Rice"],
    addons: ["Cilantro", "Onions"],
    shopping_list: ["Black Beans", "Tortillas", "Cream Cheese", "Rice", "Cilantro", "Onions"],
  },
  {
    category: "Side",
    name: "Brussel's Sprouts",
    method: "Cooktop",
    time: "40 Minutes",
    source: "Plan",
    main: ["Brussel's Sprouts"],
    sides: [],
    addons: ["Bacon", "Mustard"],
    shopping_list: ["Brussel's Sprouts", "Bacon", "Mustard"],
  },
  {
    category: "Dinner",
    name: "Chicken Dumplings",
    method: "Cooktop",
    time: "40 Minutes",
    source: "Plan",
    main: ["Rotisserie Chicken", "Canned Biscuits"],
    sides: [],
    addons: [],
    shopping_list: ["Rotisserie Chicken", "Canned Biscuits"],
  },
  {
    category: "Dinner",
    name: "Goulash",
    method: "Cooktop",
    time: "40 Minutes",
    source: "Plan",
    main: ["Hamburger", "Chorizo", "Macaroni", "Tomatoes"],
    sides: [],
    addons: ["Onions", "Mushrooms", "Cheese"],
    shopping_list: ["Hamburger", "Chorizo", "Macaroni", "Tomatoes", "Onions", "Mushrooms", "Cheese"],
  },
  {
    category: "Dinner",
    name: "Grilled Chicken",
    method: "Cooktop",
    time: "40 Minutes",
    source: "Plan",
    main: ["Chicken"],
    sides: ["Brussel's Sprouts", "Mushrooms"],
    addons: [],
    shopping_list: ["Chicken", "Brussel's Sprouts", "Mushrooms"],
  },
  {
    category: "Sandwich",
    name: "Hamburgers",
    method: "Grill",
    time: "40 Minutes",
    source: "Pantry",
    main: ["Hamburgers", "Buns", "Cabbage Wrap"],
    sides: ["Green Beans", "Mushrooms"],
    addons: ["Onions", "Lettuce", "Cheese"],
    shopping_list: ["Hamburgers", "Buns", "Cabbage Wrap", "Green Beans", "Mushrooms", "Onions", "Lettuce", "Cheese"],
  },
  {
    category: "Casserole",
    name: "Mexican Fiesta Pan",
    method: "Range",
    time: "40 Minutes",
    source: "Plan",
    main: ["Sausage", "Green Peppers", "Beans", "Chihuahua Queso"],
    sides: ["Chips", "Fiesta Corn"],
    addons: ["Sour Cream", "Onions", "Jalapeno Peppers"],
    shopping_list: ["Sausage", "Green Peppers", "Beans", "Chihuahua Queso", "Chips", "Fiesta Corn", "Sour Cream", "Onions", "Jalapeno Peppers"],
  },
  {
    category: "Dinner",
    name: "Porkchops",
    method: "Cooktop",
    time: "40 Minutes",
    source: "Plan",
    main: ["Porkchops"],
    sides: ["Greens", "Mashed Potatoes", "Baked Beans", "Beans"],
    addons: ["Cornbread"],
    shopping_list: ["Porkchops", "Greens", "Mashed Potatoes", "Baked Beans", "Beans", "Cornbread"],
  },
  {
    category: "Dinner",
    name: "Ravioli",
    method: "Cooktop",
    time: "40 Minutes",
    source: "Pantry",
    main: ["Ravioli"],
    sides: ["Garlic Bread"],
    addons: ["Mushroom Sauce", "Alfredo Sauce", "Cheese Sauce", "Tomato Sauce"],
    shopping_list: ["Ravioli", "Garlic Bread", "Mushroom Sauce", "Alfredo Sauce", "Cheese Sauce", "Tomato Sauce"],
  },
  {
    category: "Dinner",
    name: "Salmon",
    method: "Range",
    time: "40 Minutes",
    source: "Plan",
    main: ["Salmon", "Cod"],
    sides: ["Asparagus", "Green Beans", "Greens", "Rice"],
    addons: [],
    shopping_list: ["Salmon", "Cod", "Asparagus", "Green Beans", "Greens", "Rice"],
  },
  {
    category: "Dinner",
    name: "Shish Kabobs",
    method: "Grill",
    time: "40 Minutes",
    source: "Plan",
    main: ["Chicken", "Beef"],
    sides: [],
    addons: ["Shrimp", "Onions", "Mushrooms", "Zucchini", "Peppers"],
    shopping_list: ["Chicken", "Beef", "Shrimp", "Onions", "Mushrooms", "Zucchini", "Peppers"],
  },
  {
    category: "Dinner",
    name: "Shrimp & Grits",
    method: "Cooktop",
    time: "40 Minutes",
    source: "Pantry",
    main: ["Shrimp", "Grits", "Bacon", "Cheese"],
    sides: [],
    addons: ["Green Onions", "Parsley Leaves"],
    shopping_list: ["Shrimp", "Grits", "Bacon", "Cheese", "Green Onions", "Parsley Leaves"],
  },
  {
    category: "Dinner",
    name: "Smoked Sausage",
    method: "Cooktop",
    time: "40 Minutes",
    source: "Pantry",
    main: ["Smoked Sausage"],
    sides: ["Potatoes", "Cabbage"],
    addons: ["Onions"],
    shopping_list: ["Smoked Sausage", "Potatoes", "Cabbage", "Onions"],
  },
  {
    category: "Dinner",
    name: "Steak",
    method: "Grill",
    time: "40 Minutes",
    source: "Plan",
    main: ["Filets"],
    sides: ["Asparagus", "Potatoes", "Mushrooms"],
    addons: ["Onions"],
    shopping_list: ["Filets", "Asparagus", "Potatoes", "Mushrooms", "Onions"],
  },
  {
    category: "Dinner",
    name: "Tacos",
    method: "Range",
    time: "40 Minutes",
    source: "Plan",
    main: ["Beef Tacos", "Pork Tacos", "Chicken Tacos"],
    sides: ["Beans", "Rice"],
    addons: ["Lettuce", "Onion", "Cheese", "Tomato"],
    shopping_list: ["Beef Tacos", "Pork Tacos", "Chicken Tacos", "Beans", "Rice", "Lettuce", "Onion", "Cheese", "Tomato"],
  },
  {
    category: "Casserole",
    name: "Baked Ziti",
    method: "Range",
    time: "50 Minutes",
    source: "Plan",
    main: ["Ziti", "Mozzarella", "Sweet Italian Sausage", "Canned Tomatoes"],
    sides: ["Bread", "Salad"],
    addons: ["Parmesan"],
    shopping_list: ["Ziti", "Mozzarella", "Sweet Italian Sausage", "Canned Tomatoes", "Bread", "Salad", "Parmesan"],
  },
  {
    category: "Dinner",
    name: "Beef Stroganoff",
    method: "Cooktop",
    time: "50 Minutes",
    source: "Plan",
    main: ["Sirloin", "Button Mushrooms", "Fettuccine Noodles"],
    sides: [],
    addons: ["Lemon Juice", "Parsley Leaves"],
    shopping_list: ["Sirloin", "Button Mushrooms", "Fettuccine Noodles", "Lemon Juice", "Parsley Leaves"],
  },
  {
    category: "Casserole",
    name: "Chicken Pot Pie",
    method: "Oven",
    time: "50 Minutes",
    source: "Plan",
    main: ["Rotisserie Chicken", "Pie Crust", "Vegetables", "Cream of Chicken"],
    sides: [],
    addons: [],
    shopping_list: ["Rotisserie Chicken", "Pie Crust", "Vegetables", "Cream of Chicken"],
  },
  {
    category: "Dinner",
    name: "Coq Au Vin",
    method: "Cooktop",
    time: "50 Minutes",
    source: "Plan",
    main: ["Rotisserie Chicken", "Cremini Mushrooms", "Pearl Onions", "Red Wine"],
    sides: ["Mashed Potatoes"],
    addons: ["Thyme", "Bacon", "Parsley Leaves"],
    shopping_list: ["Rotisserie Chicken", "Cremini Mushrooms", "Pearl Onions", "Red Wine", "Mashed Potatoes", "Thyme", "Bacon", "Parsley Leaves"],
  },
  {
    category: "Dinner",
    name: "Hamburger Steak",
    method: "Cooktop",
    time: "50 Minutes",
    source: "Plan",
    main: ["Hamburger", "Gravy"],
    sides: ["Mashed Potatoes", "Corn", "Rolls"],
    addons: [],
    shopping_list: ["Hamburger", "Gravy", "Mashed Potatoes", "Corn", "Rolls"],
  },
  {
    category: "Dinner",
    name: "Sheet Pan Meal",
    method: "Oven",
    time: "50 Minutes",
    source: "Plan",
    main: ["Vegetables", "Chicken", "Pork Chops"],
    sides: ["Rolls"],
    addons: ["Garlic", "Red Wine Vinegar", "Cumin"],
    shopping_list: ["Vegetables", "Chicken", "Pork Chops", "Rolls", "Garlic", "Red Wine Vinegar", "Cumin"],
  },
  {
    category: "Dinner",
    name: "Skillet Potatoes",
    method: "Cooktop",
    time: "50 Minutes",
    source: "Pantry",
    main: ["Potatoes", "Onions"],
    sides: [],
    addons: ["Smoked Sausage"],
    shopping_list: ["Potatoes", "Onions", "Smoked Sausage"],
  },
  {
    name: "Stir Fry",
    category: "Dinner",
    method: "Cooktop",
    time: "50 Minutes",
    source: "Plan",
    main: ["Chicken", "Shrimp"],
    sides: ["Broccoli", "Mushrooms", "Rice"],
    addons: ["Peppers", "Onions", "Water Chestnuts", "Bamboo Shoots"],
    shopping_list: ["Chicken", "Shrimp", "Broccoli", "Mushrooms", "Rice", "Peppers", "Onions", "Water Chestnuts", "Bamboo Shoots"],
  },
  {
    name: "Crab Legs",
    category: "Dinner",
    method: "Cooktop",
    time: "60 Minutes",
    source: "Plan",
    main: ["Crab Legs"],
    sides: ["Corn on the Cob", "Potatoes"],
    addons: ["Garlic Butter"],
    shopping_list: ["Crab Legs", "Corn on the Cob", "Potatoes", "Garlic Butter"],
  },
  {
    name: "Homemade Pizzas",
    category: "Dinner",
    method: "Oven",
    time: "60 Minutes",
    source: "Plan",
    main: ["Pizza Crusts", "Pizza Sauce", "Barbeque Sauce"],
    sides: [],
    addons: ["Toppings"],
    shopping_list: ["Pizza Crusts", "Pizza Sauce", "Barbeque Sauce", "Toppings"],
  },
  {
    name: "Meatloaf",
    category: "Dinner",
    method: "Range",
    time: "60 Minutes",
    source: "Plan",
    main: ["Hamburger", "Ketchup", "Green Pepper", "Onion"],
    sides: ["Mashed Potatoes", "Creamed Peas", "Corn", "Rolls"],
    addons: [],
    shopping_list: ["Hamburger", "Ketchup", "Green Pepper", "Onion", "Mashed Potatoes", "Creamed Peas", "Corn", "Rolls"],
  },
  {
    name: "Baked Potatoes",
    category: "Dinner",
    method: "Oven",
    time: "90 Minutes",
    source: "Pantry",
    main: ["Potatoes", "Butter", "Sour Cream"],
    sides: [],
    addons: ["Bacon", "Cheese"],
    shopping_list: ["Potatoes", "Butter", "Sour Cream", "Bacon", "Cheese"],
  },
  {
    name: "Chicken Tikka Marsala",
    category: "Dinner",
    method: "Cooktop",
    time: "2 Hours",
    source: "Plan",
    main: ["Chicken", "Tomatoes", "Yogurt"],
    sides: ["Naan"],
    addons: ["Basil", "Garlic"],
    shopping_list: ["Chicken", "Tomatoes", "Yogurt", "Naan", "Basil", "Garlic"],
  },
  {
    name: "Gumbo",
    category: "Dinner",
    method: "Cooktop",
    time: "2 Hours",
    source: "Pantry",
    main: ["Chicken", "Vegetable Broth", "Smoked Sausage"],
    sides: ["Rice", "French Bread"],
    addons: ["Onions", "Celery", "Bell Peppers"],
    shopping_list: ["Chicken", "Vegetable Broth", "Smoked Sausage", "Rice", "French Bread", "Onions", "Celery", "Bell Peppers"],
  },
  {
    name: "Meatballs & Tomato Sauce",
    category: "Dinner",
    method: "Cooktop",
    time: "2 Hours",
    source: "Plan",
    main: ["Hamburger"],
    sides: ["Spaghetti", "Garlic Bread"],
    addons: ["Basil"],
    shopping_list: ["Hamburger", "Spaghetti", "Garlic Bread", "Basil"],
  },
  {
    name: "Kale Soup",
    category: "Dinner",
    method: "Crockpot",
    time: "6 Hours",
    source: "Plan",
    main: ["Kale", "Broth"],
    sides: [],
    addons: ["Onions", "Vegetables"],
    shopping_list: ["Kale", "Broth", "Onions", "Vegetables"],
  },
  {
    name: "Vegetable Soup",
    category: "Dinner",
    method: "Crockpot",
    time: "6 Hours",
    source: "Pantry",
    main: ["Vegetables", "Broth"],
    sides: ["Crackers"],
    addons: [],
    shopping_list: ["Vegetables", "Broth", "Crackers"],
  },
  {
    name: "Angel Roast Beef",
    category: "Dinner",
    method: "Crockpot",
    time: "8 Hours",
    source: "Plan",
    main: ["Chuck Roast"],
    sides: ["Rolls", "Mashed Potatoes"],
    addons: [],
    shopping_list: ["Chuck Roast", "Rolls", "Mashed Potatoes"],
  },
  {
    name: "Beef Stew",
    category: "Dinner",
    method: "Crockpot",
    time: "8 Hours",
    source: "Plan",
    main: ["Chuck", "Carrots", "Potatoes", "Onions"],
    sides: ["Rolls", "Corn"],
    addons: ["Peas"],
    shopping_list: ["Chuck", "Carrots", "Potatoes", "Onions", "Rolls", "Corn", "Peas"],
  },
  {
    name: "Ribs",
    category: "Dinner",
    method: "Crockpot",
    time: "8 Hours",
    source: "Plan",
    main: ["Ribs"],
    sides: ["Baked Beans", "Corn on the Cob", "Green Beans"],
    addons: [],
    shopping_list: ["Ribs", "Baked Beans", "Corn on the Cob", "Green Beans"],
  },
  {
    name: "Bolognese",
    category: "Dinner",
    method: "Cooktop",
    time: "60 Minutes",
    source: "Plan",
    main: ["Ground Beef", "Tomatoes", "Onion"],
    sides: ["Pasta", "Bread"],
    addons: ["Parmesan"],
    shopping_list: ["Ground Beef", "Tomatoes", "Onion", "Pasta", "Bread", "Parmesan"],
  },
  {
    name: "Hachis Parmentier",
    category: "Casserole",
    method: "Oven",
    time: "60 Minutes",
    source: "Plan",
    main: ["Ground Beef", "Mashed Potatoes"],
    sides: [],
    addons: ["Cheese"],
    shopping_list: ["Ground Beef", "Mashed Potatoes", "Cheese"],
  },
  {
    name: "Shepherd’s Pie",
    category: "Casserole",
    method: "Oven",
    time: "60 Minutes",
    source: "Plan",
    main: ["Ground Meat", "Mashed Potatoes", "Vegetables"],
    sides: [],
    addons: [],
    shopping_list: ["Ground Meat", "Mashed Potatoes", "Vegetables"],
  },
  {
    name: "15 Bean Soup",
    category: "Dinner",
    method: "Crockpot",
    time: "8 Hours",
    source: "Plan",
    main: ["15 Bean Mix"],
    sides: ["Cornbread"],
    addons: ["Ham"],
    shopping_list: ["15 Bean Mix", "Cornbread", "Ham"],
  },
  {
    name: "Hawaiian Roll Sliders",
    category: "Sandwich",
    method: "Oven",
    time: "30 Minutes",
    source: "Plan",
    main: ["Hawaiian Rolls", "Meat", "Cheese"],
    sides: ["Chips"],
    addons: [],
    shopping_list: ["Hawaiian Rolls", "Meat", "Cheese", "Chips"],
  },
  {
    name: "Smashed Dumplings",
    category: "Side",
    method: "Cooktop",
    time: "20 Minutes",
    source: "Plan",
    main: ["Dumplings"],
    sides: [],
    addons: ["Dipping Sauce"],
    shopping_list: ["Dumplings", "Dipping Sauce"],
  },
  {
    name: "Garlic Parmesan Cabbage",
    category: "Side",
    method: "Oven",
    time: "30 Minutes",
    source: "Plan",
    main: ["Cabbage"],
    sides: [],
    addons: ["Parmesan"],
    shopping_list: ["Cabbage", "Parmesan"],
  },
  {
    name: "Tortellini and Italian Sausage Soup",
    category: "Dinner",
    method: "Cooktop",
    time: "40 Minutes",
    source: "Plan",
    main: ["Tortellini", "Italian Sausage"],
    sides: ["Bread"],
    addons: [],
    shopping_list: ["Tortellini", "Italian Sausage", "Bread"],
  },
  {
    name: "Ditalini and Italian Sausage Soup",
    category: "Dinner",
    method: "Cooktop",
    time: "40 Minutes",
    source: "Plan",
    main: ["Ditalini", "Italian Sausage"],
    sides: ["Bread"],
    addons: [],
    shopping_list: ["Ditalini", "Italian Sausage", "Bread"],
  },
  {
    name: "Zuppa Toscana Soup",
    category: "Dinner",
    method: "Cooktop",
    time: "40 Minutes",
    source: "Plan",
    main: ["Italian Sausage", "Potatoes", "Kale"],
    sides: ["Bread"],
    addons: [],
    shopping_list: ["Italian Sausage", "Potatoes", "Kale", "Bread"],
  },
  {
    name: "Creamy Smoked Gouda Scalloped Potatoes",
    category: "Side",
    method: "Oven",
    time: "60 Minutes",
    source: "Plan",
    main: ["Potatoes", "Smoked Gouda"],
    sides: [],
    addons: [],
    shopping_list: ["Potatoes", "Smoked Gouda"],
  },
  {
    name: "Chili Cheese Potato Skillet",
    category: "Dinner",
    method: "Cooktop",
    time: "30 Minutes",
    source: "Plan",
    main: ["Potatoes", "Chili"],
    sides: [],
    addons: ["Cheese"],
    shopping_list: ["Potatoes", "Chili", "Cheese"],
  },
  {
    name: "Homemade Potato Soup",
    category: "Dinner",
    method: "Cooktop",
    time: "40 Minutes",
    source: "Plan",
    main: ["Potatoes"],
    sides: ["Bread"],
    addons: ["Bacon", "Cheese"],
    shopping_list: ["Potatoes", "Bread", "Bacon", "Cheese"],
  },
  {
    name: "White Chili",
    category: "Dinner",
    method: "Crockpot",
    time: "6 Hours",
    source: "Plan",
    main: ["Chicken", "White Beans"],
    sides: ["Cornbread"],
    addons: [],
    shopping_list: ["Chicken", "White Beans", "Cornbread"],
  },
  {
    name: "Mexican Potato Soup",
    category: "Dinner",
    method: "Cooktop",
    time: "40 Minutes",
    source: "Plan",
    main: ["Potatoes"],
    sides: ["Tortillas"],
    addons: ["Cheese"],
    shopping_list: ["Potatoes", "Tortillas", "Cheese"],
  },
  {
    name: "Baked Spaghetti",
    category: "Casserole",
    method: "Oven",
    time: "45 Minutes",
    source: "Plan",
    main: ["Spaghetti", "Meat Sauce"],
    sides: ["Bread"],
    addons: ["Cheese"],
    shopping_list: ["Spaghetti", "Meat Sauce", "Bread", "Cheese"],
  },
  {
    name: "French Onion Soup",
    category: "Dinner",
    method: "Cooktop",
    time: "60 Minutes",
    source: "Plan",
    main: ["Onions"],
    sides: ["Bread"],
    addons: ["Gruyere"],
    shopping_list: ["Onions", "Bread", "Gruyere"],
  },
  {
    name: "Burrito Bowls",
    category: "Dinner",
    method: "Cooktop",
    time: "30 Minutes",
    source: "Plan",
    main: ["Rice", "Protein"],
    sides: [],
    addons: ["Salsa", "Cheese"],
    shopping_list: ["Rice", "Protein", "Salsa", "Cheese"],
  },
  {
    name: "Crockpot Chicken Pot Pie",
    category: "Dinner",
    method: "Crockpot",
    time: "6 Hours",
    source: "Plan",
    main: ["Chicken", "Vegetables"],
    sides: ["Biscuits"],
    addons: [],
    shopping_list: ["Chicken", "Vegetables", "Biscuits"],
  },
  {
    name: "Pot Roast",
    category: "Dinner",
    method: "Crockpot",
    time: "8 Hours",
    source: "Plan",
    main: ["Chuck Roast", "Potatoes", "Carrots"],
    sides: ["Rolls"],
    addons: [],
    shopping_list: ["Chuck Roast", "Potatoes", "Carrots", "Rolls"],
  },
  {
    name: "Chicken Caesar Wraps",
    category: "Sandwich",
    method: "Cooktop",
    time: "20 Minutes",
    source: "Plan",
    main: ["Chicken", "Tortillas"],
    sides: ["Chips"],
    addons: [],
    shopping_list: ["Chicken", "Tortillas", "Chips"],
  },
  {
    name: "Breakfast Burritos",
    category: "Breakfast",
    method: "Griddle",
    time: "30 Minutes",
    source: "Plan",
    main: ["Eggs", "Tortillas"],
    sides: [],
    addons: ["Cheese", "Sausage"],
    shopping_list: ["Eggs", "Tortillas", "Cheese", "Sausage"],
  },
];

const PLAN_SIZE = 5;
const PLAN_STORAGE_KEY = "meal-planner-plan-v3";
const GROCERY_STORAGE_KEY = "meal-planner-grocery-v2";

function slugify(value) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const SECTION_ORDER = [
  "Produce", "Meat & Seafood", "Dairy & Eggs", "Bread & Bakery", "Frozen",
  "Pantry", "Canned Goods", "Sauces & Condiments", "Spices & Seasonings",
  "Snacks", "Drinks", "Household", "Personal Care", "Other"
];


const MASTER_SEED_ITEMS = [
  { name: "Allspice", section: "Spices & Seasonings" },
  { name: "Anise Seed", section: "Spices & Seasonings" },
  { name: "Bay Leaves", section: "Spices & Seasonings" },
  { name: "Black Pepper", section: "Spices & Seasonings" },
  { name: "Cajun Seasoning", section: "Spices & Seasonings" },
  { name: "Caraway Seed", section: "Spices & Seasonings" },
  { name: "Cardamom", section: "Spices & Seasonings" },
  { name: "Cayenne Pepper", section: "Spices & Seasonings" },
  { name: "Celery Salt", section: "Spices & Seasonings" },
  { name: "Chili Powder", section: "Spices & Seasonings" },
  { name: "Chinese Five-Spice", section: "Spices & Seasonings" },
  { name: "Cinnamon", section: "Spices & Seasonings" },
  { name: "Cloves", section: "Spices & Seasonings" },
  { name: "Coriander", section: "Spices & Seasonings" },
  { name: "Crushed Red Pepper", section: "Spices & Seasonings" },
  { name: "Cumin", section: "Spices & Seasonings" },
  { name: "Curry Powder", section: "Spices & Seasonings" },
  { name: "Dill Weed", section: "Spices & Seasonings" },
  { name: "Fennel Seed", section: "Spices & Seasonings" },
  { name: "Garlic Powder", section: "Spices & Seasonings" },
  { name: "Ginger", section: "Spices & Seasonings" },
  { name: "Ground Mustard", section: "Spices & Seasonings" },
  { name: "Italian Seasoning", section: "Spices & Seasonings" },
  { name: "Marjoram", section: "Spices & Seasonings" },
  { name: "Nutmeg", section: "Spices & Seasonings" },
  { name: "Onion Powder", section: "Spices & Seasonings" },
  { name: "Oregano", section: "Spices & Seasonings" },
  { name: "Paprika", section: "Spices & Seasonings" },
  { name: "Parsley", section: "Spices & Seasonings" },
  { name: "Poultry Seasoning", section: "Spices & Seasonings" },
  { name: "Pumpkin Pie Spice", section: "Spices & Seasonings" },
  { name: "Rosemary", section: "Spices & Seasonings" },
  { name: "Sage", section: "Spices & Seasonings" },
  { name: "Seasoned Salt", section: "Spices & Seasonings" },
  { name: "Smoked Paprika", section: "Spices & Seasonings" },
  { name: "Taco Seasoning", section: "Spices & Seasonings" },
  { name: "Thyme", section: "Spices & Seasonings" },
  { name: "Turmeric", section: "Spices & Seasonings" },
  { name: "White Pepper", section: "Spices & Seasonings" },
];

const SECTION_OVERRIDES = {
  "apples":"Produce","avocados":"Produce","bananas":"Produce","basil":"Produce","bell peppers":"Produce",
  "broccoli":"Produce","brussel's sprouts":"Produce","cabbage":"Produce","cabbage wrap":"Produce","cabbage wraps":"Produce",
  "carrots":"Produce","celery":"Produce","cilantro":"Produce","corn on the cob":"Produce","cucumbers":"Produce",
  "fruits":"Produce","garlic":"Produce","grapes":"Produce","green beans":"Produce","jalapenos":"Produce",
  "lemon":"Produce","lettuce":"Produce","mushrooms":"Produce","onions":"Produce","peppers":"Produce",
  "pineapple":"Produce","potatoes":"Produce","salad":"Produce","tomatoes":"Produce","vegetables":"Produce",
  "bacon":"Meat & Seafood","bologna":"Meat & Seafood","chicken":"Meat & Seafood","chorizo":"Meat & Seafood",
  "chuck roast":"Meat & Seafood","deli meat":"Meat & Seafood","deli meats":"Meat & Seafood","fish":"Meat & Seafood",
  "hamburger":"Meat & Seafood","hamburgers":"Meat & Seafood","ham":"Meat & Seafood","hot dogs":"Meat & Seafood",
  "pork chops":"Meat & Seafood","pork loin":"Meat & Seafood","pulled pork / pork loin":"Meat & Seafood",
  "rotisserie chicken":"Meat & Seafood","sausage":"Meat & Seafood","shrimp":"Meat & Seafood","smoked sausage":"Meat & Seafood",
  "boiled eggs":"Dairy & Eggs","butter":"Dairy & Eggs","cheese":"Dairy & Eggs","cream cheese":"Dairy & Eggs",
  "eggs":"Dairy & Eggs","fried eggs":"Dairy & Eggs","milk":"Dairy & Eggs","parmigiano-reggiano":"Dairy & Eggs",
  "pecorino-romano":"Dairy & Eggs","sour cream":"Dairy & Eggs","whipped cream":"Dairy & Eggs",
  "biscuits":"Bread & Bakery","bread":"Bread & Bakery","buns":"Bread & Bakery","cheese bread":"Bread & Bakery",
  "cornbread":"Bread & Bakery","croissants":"Bread & Bakery","french bread":"Bread & Bakery","garlic bread":"Bread & Bakery",
  "rolls":"Bread & Bakery","sub buns":"Bread & Bakery","tortillas":"Bread & Bakery",
  "fish sticks":"Frozen","fries":"Frozen","hashbrowns":"Frozen","tater tots":"Frozen","waffles":"Frozen",
  "black beans":"Canned Goods","beans":"Canned Goods","corn":"Canned Goods","peas":"Canned Goods","tomato soup":"Canned Goods",
  "tomatoes canned":"Canned Goods",
  "mayo":"Sauces & Condiments","mustard":"Sauces & Condiments","rao's":"Sauces & Condiments","salad dressing":"Sauces & Condiments",
  "alfredo sauce":"Sauces & Condiments","bbq sauce":"Sauces & Condiments","ketchup":"Sauces & Condiments","olives":"Sauces & Condiments",
  "brown sugar":"Pantry","chocolate chips":"Pantry","crackers":"Snacks","chips":"Snacks","oyster crackers":"Snacks",
  "mac & cheese":"Pantry","macaroni":"Pantry","macaroni noodles":"Pantry","pancakes":"Pantry","pasta":"Pantry",
  "rice":"Pantry","skillet potatoes":"Pantry","spaghetti":"Pantry","spaghetti noodles":"Pantry","sausage gravy":"Pantry",
  "slaw":"Produce","french toast":"Pantry","cherries":"Pantry",
  "fresh basil":"Produce","heavy cream":"Dairy & Eggs","parmesan cheese":"Dairy & Eggs",
  "italian seasoning":"Spices & Seasonings","oregano":"Spices & Seasonings","black pepper":"Spices & Seasonings",
  "garlic powder":"Spices & Seasonings","onion powder":"Spices & Seasonings","paprika":"Spices & Seasonings",
  "smoked paprika":"Spices & Seasonings","cumin":"Spices & Seasonings","chili powder":"Spices & Seasonings",
  "cayenne pepper":"Spices & Seasonings","crushed red pepper":"Spices & Seasonings","thyme":"Spices & Seasonings",
  "rosemary":"Spices & Seasonings","sage":"Spices & Seasonings","parsley":"Spices & Seasonings",
  "dill weed":"Spices & Seasonings","cinnamon":"Spices & Seasonings","nutmeg":"Spices & Seasonings",
  "cloves":"Spices & Seasonings","allspice":"Spices & Seasonings","turmeric":"Spices & Seasonings",
  "curry powder":"Spices & Seasonings","taco seasoning":"Spices & Seasonings","seasoned salt":"Spices & Seasonings"
};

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

const masterItemMap = new Map(
  MASTER_SEED_ITEMS.map(item => [slugify(item.name), { id: slugify(item.name), ...item }])
);
ingredientNames.forEach((name, id) => {
  masterItemMap.set(id, { id, name, section: inferSection(name) });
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
  clearCheckedButton: document.getElementById("clear-checked-button")
};

let plan = loadPlan() ?? createPlan();
let grocery = loadGrocery();
let currentPage = "plan";
let groceryView = "shopping";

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
function toggleLock(index) {
  plan[index].locked = !plan[index].locked;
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
  const name = document.createElement("span"); name.className = "overview-name"; name.textContent = meal.name;
  li.append(n, name, lockButton(item, index, true)); return li;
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
  card.append(header, meta, details); return card;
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
  const items = getShoppingItems(), unchecked = items.filter(x => !grocery.checked[x.id]).length;
  elements.progress.textContent = `${unchecked} / ${items.length} remaining`;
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
function renderMaster() {
  const query = elements.masterSearch.value.trim().toLowerCase();
  const filtered = masterItems.filter(x => x.name.toLowerCase().includes(query)); const frag=document.createDocumentFragment();
  SECTION_ORDER.forEach(section => {
    const arr = filtered.filter(x => x.section === section);
    if (!arr.length) return;
    const group = sectionElement(section, arr, masterRow, false);
    group.open = false;
    group.addEventListener("toggle", () => {
      if (!group.open || !group.parentElement) return;
      group.parentElement.querySelectorAll("details.grocery-section").forEach(other => {
        if (other !== group) other.open = false;
      });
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
savePlan(); saveGrocery(); renderAll(); showPage("plan"); showGroceryView("shopping");
