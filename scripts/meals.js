// Edit and add meal objects in this file.
const meals = [
  {
    "category": "Side",
    "name": "Beans & Rice",
    "method": "Cooktop",
    "time": "20 Minutes",
    "source": "Pantry",
    "main": [
      "Beans",
      "Rice"
    ],
    "sides": [],
    "addons": [
      "Smoked Sausage",
      "Onions",
      "Tomatoes",
      "Beans"
    ],
    "shopping_list": [
      "Beans",
      "Rice",
      "Smoked Sausage",
      "Onions",
      "Tomatoes"
    ],
    "notes": ""
  },
  {
    "category": "Sandwich",
    "name": "Fried Bologna Sandwiches",
    "method": "Cooktop",
    "time": "20 Minutes",
    "source": "Pantry",
    "main": [
      "Bologna",
      "Bread"
    ],
    "sides": [
      "Chips",
      "Fries",
      "Tater Tots",
      "Slaw"
    ],
    "addons": [
      "Onions"
    ],
    "shopping_list": [
      "Bologna",
      "Bread",
      "Chips",
      "Fries",
      "Tater Tots",
      "Slaw",
      "Onions"
    ],
    "notes": ""
  },
  {
    "category": "Sandwich",
    "name": "Fried Egg Sandwiches",
    "method": "Griddle",
    "time": "20 Minutes",
    "source": "Pantry",
    "main": [
      "Fried Eggs",
      "Bread"
    ],
    "sides": [
      "Chips",
      "Fries",
      "Tater Tots",
      "Slaw"
    ],
    "addons": [
      "Mayo",
      "Cheese"
    ],
    "shopping_list": [
      "Eggs",
      "Bread",
      "Chips",
      "Fries",
      "Tater Tots",
      "Slaw",
      "Mayo",
      "Cheese"
    ],
    "notes": ""
  },
  {
    "category": "Sandwich",
    "name": "Hot Dogs",
    "method": "Cooktop",
    "time": "20 Minutes",
    "source": "Pantry",
    "main": [
      "Hot Dogs",
      "Buns"
    ],
    "sides": [
      "Chips",
      "Fries",
      "Tater Tots",
      "Mac & Cheese",
      "Slaw"
    ],
    "addons": [
      "Onions",
      "Peppers"
    ],
    "shopping_list": [
      "Hot Dogs",
      "Buns",
      "Chips",
      "Fries",
      "Tater Tots",
      "Mac & Cheese",
      "Slaw",
      "Onions",
      "Peppers"
    ],
    "notes": ""
  },
  {
    "category": "Side",
    "name": "Chef Salad",
    "method": "Cold Prep",
    "time": "20 Minutes",
    "source": "Pantry",
    "main": [
      "Salad",
      "Deli Meat",
      "Salad Dressing"
    ],
    "sides": [
      "Bread",
      "Cheese"
    ],
    "addons": [
      "Onions",
      "Mushrooms",
      "Boiled Eggs"
    ],
    "shopping_list": [
      "Salad",
      "Deli Meat",
      "Salad Dressing",
      "Bread",
      "Cheese",
      "Onions",
      "Mushrooms",
      "Boiled Eggs"
    ],
    "notes": ""
  },
  {
    "category": "Side",
    "name": "Mac & Cheese & Peas",
    "method": "Cooktop",
    "time": "20 Minutes",
    "source": "Pantry",
    "main": [
      "Macaroni",
      "Cheese"
    ],
    "sides": [
      "Peas"
    ],
    "addons": [],
    "shopping_list": [
      "Macaroni",
      "Cheese",
      "Peas"
    ],
    "notes": ""
  },
  {
    "category": "Breakfast",
    "name": "Pancakes / Waffles / French Toast",
    "method": "Griddle",
    "time": "20 Minutes",
    "source": "Pantry",
    "main": [
      "Pancakes",
      "Waffles",
      "French Toast"
    ],
    "sides": [
      "Eggs",
      "Bacon",
      "Sausage"
    ],
    "addons": [
      "Chocolate Chips",
      "Whipped Cream",
      "Fruits"
    ],
    "shopping_list": [
      "Pancake Mix",
      "Bread",
      "Eggs",
      "Bacon",
      "Sausage",
      "Chocolate Chips",
      "Whipped Cream",
      "Fruits"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Spaghetti",
    "method": "Cooktop",
    "time": "20 Minutes",
    "source": "Pantry",
    "main": [
      "Spaghetti"
    ],
    "sides": [
      "Cheese Bread",
      "Salad"
    ],
    "addons": [
      "Rao's"
    ],
    "shopping_list": [
      "Spaghetti",
      "Cheese Bread",
      "Salad",
      "Rao's"
    ],
    "notes": ""
  },
  {
    "category": "Sandwich",
    "name": "Sub Sandwiches",
    "method": "Cold Prep",
    "time": "20 Minutes",
    "source": "Plan",
    "main": [
      "Deli Meats",
      "Sub Buns",
      "Cabbage Wraps"
    ],
    "sides": [
      "Chips",
      "Fries",
      "Tater Tots",
      "Slaw"
    ],
    "addons": [
      "Mayo",
      "Cheese",
      "Onions",
      "Lettuce"
    ],
    "shopping_list": [
      "Deli Meat",
      "Sub Buns",
      "Cabbage Wraps",
      "Chips",
      "Fries",
      "Tater Tots",
      "Slaw",
      "Mayo",
      "Cheese",
      "Onions",
      "Lettuce"
    ],
    "notes": ""
  },
  {
    "category": "Breakfast",
    "name": "Bacon & Eggs / Omelette",
    "method": "Cooktop",
    "time": "30 Minutes",
    "source": "Pantry",
    "main": [
      "Eggs",
      "Bacon",
      "Sausage"
    ],
    "sides": [
      "Hashbrowns",
      "Skillet Potatoes",
      "Biscuits",
      "Tater Tots"
    ],
    "addons": [],
    "shopping_list": [
      "Eggs",
      "Bacon",
      "Sausage",
      "Hashbrowns",
      "Skillet Potatoes",
      "Biscuits",
      "Tater Tots"
    ],
    "notes": ""
  },
  {
    "category": "Side",
    "name": "Beans & Cornbread",
    "method": "Range",
    "time": "30 Minutes",
    "source": "Pantry",
    "main": [
      "Beans",
      "Cornbread"
    ],
    "sides": [],
    "addons": [
      "Mayo"
    ],
    "shopping_list": [
      "Beans",
      "Cornbread",
      "Mayo"
    ],
    "notes": ""
  },
  {
    "category": "Breakfast",
    "name": "Biscuits & Gravy",
    "method": "Range",
    "time": "30 Minutes",
    "source": "Pantry",
    "main": [
      "Biscuits",
      "Sausage Gravy"
    ],
    "sides": [
      "Eggs"
    ],
    "addons": [],
    "shopping_list": [
      "Biscuits",
      "Sausage Gravy",
      "Eggs"
    ],
    "notes": ""
  },
  {
    "category": "Sandwich",
    "name": "Chicken Salad",
    "method": "Cold Prep",
    "time": "30 Minutes",
    "source": "Plan",
    "main": [
      "Chicken",
      "Mayo",
      "Croissants",
      "Cabbage Wraps"
    ],
    "sides": [
      "Slaw"
    ],
    "addons": [
      "Grapes",
      "Olives"
    ],
    "shopping_list": [
      "Chicken",
      "Mayo",
      "Croissants",
      "Cabbage Wraps",
      "Slaw",
      "Grapes",
      "Olives"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Fish Sticks",
    "method": "Range",
    "time": "30 Minutes",
    "source": "Pantry",
    "main": [
      "Fish Sticks"
    ],
    "sides": [
      "Mac & Cheese",
      "Corn",
      "Mashed Potatoes"
    ],
    "addons": [],
    "shopping_list": [
      "Fish Sticks",
      "Mac & Cheese",
      "Corn",
      "Mashed Potatoes"
    ],
    "notes": ""
  },
  {
    "category": "Sandwich",
    "name": "Grilled Cheese & Tomato Soup",
    "method": "Griddle",
    "time": "30 Minutes",
    "source": "Pantry",
    "main": [
      "Grilled Cheese"
    ],
    "sides": [
      "Tomato Soup"
    ],
    "addons": [
      "Basil"
    ],
    "shopping_list": [
      "Cheese",
      "Tomato Soup",
      "Basil",
      "Bread"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Alfredo",
    "method": "Cooktop",
    "time": "40 Minutes",
    "source": "Pantry",
    "main": [
      "Pasta"
    ],
    "sides": [
      "Garlic Bread"
    ],
    "addons": [
      "Chicken",
      "Shrimp",
      "Broccoli"
    ],
    "shopping_list": [
      "Pasta",
      "Parmigiano-Reggiano",
      "Heavy Cream",
      "Garlic",
      "Fresh Basil",
      "Garlic Bread"
    ],
    "notes": "Pasta\nGarlic Bread\nButter\nHeavy Cream\nParmesan Cheese\nGarlic\nFresh Basil\nOregano\nItalian Seasoning\nWhite Wine"
  },
  {
    "category": "Dinner",
    "name": "Chili",
    "method": "Cooktop",
    "time": "2 Hours",
    "source": "Plan",
    "main": [
      "Hamburger",
      "Chorizo",
      "Peppers"
    ],
    "sides": [
      "Crackers",
      "Cornbread"
    ],
    "addons": [
      "Beans",
      "Cheese",
      "Onions"
    ],
    "shopping_list": [
      "Ground Beef",
      "Chorizo",
      "Peppers",
      "Crackers",
      "Cornbread",
      "Beans",
      "Cheese",
      "Onions"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Potato Soup",
    "method": "Crockpot",
    "time": "6 Hours",
    "source": "Pantry",
    "main": [
      "Potatoes",
      "Milk",
      "Onions"
    ],
    "sides": [
      "Oyster Crackers"
    ],
    "addons": [
      "Cheese"
    ],
    "shopping_list": [
      "Potatoes",
      "Milk",
      "Onions",
      "Oyster Crackers",
      "Cheese"
    ],
    "notes": ""
  },
  {
    "category": "Sandwich",
    "name": "French Bread Chicken Sandwiches",
    "method": "Cooktop",
    "time": "30 Minutes",
    "source": "Plan",
    "main": [
      "Chicken",
      "French Bread",
      "Cabbage Wraps"
    ],
    "sides": [
      "Chips",
      "Fries",
      "Tater Tots",
      "Slaw"
    ],
    "addons": [
      "Mayo",
      "Cheese",
      "Onions"
    ],
    "shopping_list": [
      "Chicken",
      "French Bread",
      "Cabbage Wraps",
      "Chips",
      "Fries",
      "Tater Tots",
      "Slaw",
      "Mayo",
      "Cheese",
      "Onions"
    ],
    "notes": ""
  },
  {
    "category": "Side",
    "name": "Fried Rice",
    "method": "Cooktop",
    "time": "30 Minutes",
    "source": "Pantry",
    "main": [
      "Rice"
    ],
    "sides": [],
    "addons": [
      "Peas",
      "Carrots",
      "Onions",
      "Eggs"
    ],
    "shopping_list": [
      "Rice",
      "Peas",
      "Carrots",
      "Onions",
      "Eggs"
    ],
    "notes": ""
  },
  {
    "category": "Sandwich",
    "name": "Hot Ham & Cheese Sandwiches",
    "method": "Griddle",
    "time": "30 Minutes",
    "source": "Plan",
    "main": [
      "Ham",
      "Cheese",
      "Bread"
    ],
    "sides": [
      "Chips",
      "Fries",
      "Tater Tots",
      "Slaw"
    ],
    "addons": [
      "Mayo",
      "Onions"
    ],
    "shopping_list": [
      "Ham",
      "Cheese",
      "Bread",
      "Chips",
      "Fries",
      "Tater Tots",
      "Slaw",
      "Mayo",
      "Onions"
    ],
    "notes": ""
  },
  {
    "category": "Sandwich",
    "name": "Pulled Pork Sandwiches",
    "method": "Cooktop",
    "time": "30 Minutes",
    "source": "Plan",
    "main": [
      "Pulled Pork",
      "Buns"
    ],
    "sides": [
      "Chips",
      "Fries",
      "Tater Tots",
      "Slaw"
    ],
    "addons": [
      "Mayo"
    ],
    "shopping_list": [
      "Pulled Pork",
      "Buns",
      "Chips",
      "Fries",
      "Tater Tots",
      "Slaw",
      "Mayo"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Spaghetti Cacio e Pepe",
    "method": "Cooktop",
    "time": "30 Minutes",
    "source": "Pantry",
    "main": [
      "Spaghetti",
      "Parmigiano-Reggiano",
      "Pecorino-Romano"
    ],
    "sides": [],
    "addons": [
      "Lemon",
      "Garlic"
    ],
    "shopping_list": [
      "Spaghetti",
      "Parmigiano-Reggiano",
      "Pecorino-Romano",
      "Lemons",
      "Garlic"
    ],
    "notes": ""
  },
  {
    "category": "Side",
    "name": "Tater Tots",
    "method": "Oven",
    "time": "30 Minutes",
    "source": "Pantry",
    "main": [
      "Tater Tots"
    ],
    "sides": [],
    "addons": [
      "Cheese",
      "Pulled Pork",
      "Onions",
      "Peppers"
    ],
    "shopping_list": [
      "Tater Tots",
      "Cheese",
      "Pulled Pork",
      "Onions",
      "Peppers"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Baked Ham",
    "method": "Range",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Ham",
      "Pineapple",
      "Cherries",
      "Brown Sugar"
    ],
    "sides": [
      "Mashed Potatoes",
      "Corn",
      "Rolls"
    ],
    "addons": [],
    "shopping_list": [
      "Ham",
      "Pineapple",
      "Cherries",
      "Brown Sugar",
      "Mashed Potatoes",
      "Corn",
      "Rolls"
    ],
    "notes": ""
  },
  {
    "category": "Casserole",
    "name": "Baked Mac & Cheese",
    "method": "Range",
    "time": "40 Minutes",
    "source": "Pantry",
    "main": [
      "Macaroni",
      "Cheese"
    ],
    "sides": [
      "Bread"
    ],
    "addons": [],
    "shopping_list": [
      "Macaroni",
      "Cheese",
      "Bread"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Black Bean Burritos",
    "method": "Cooktop",
    "time": "40 Minutes",
    "source": "Pantry",
    "main": [
      "Black Beans",
      "Tortillas",
      "Cream Cheese"
    ],
    "sides": [
      "Rice"
    ],
    "addons": [
      "Cilantro",
      "Onions"
    ],
    "shopping_list": [
      "Black Beans",
      "Tortillas",
      "Cream Cheese",
      "Rice",
      "Cilantro",
      "Onions"
    ],
    "notes": ""
  },
  {
    "category": "Side",
    "name": "Brussel's Sprouts",
    "method": "Cooktop",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Brussel's Sprouts"
    ],
    "sides": [],
    "addons": [
      "Bacon",
      "Mustard"
    ],
    "shopping_list": [
      "Brussel's Sprouts",
      "Bacon",
      "Mustard"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Chicken Dumplings",
    "method": "Cooktop",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Rotisserie Chicken",
      "Canned Biscuits"
    ],
    "sides": [],
    "addons": [],
    "shopping_list": [
      "Rotisserie Chicken",
      "Canned Biscuits"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Goulash",
    "method": "Cooktop",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Hamburger",
      "Chorizo",
      "Macaroni",
      "Tomatoes"
    ],
    "sides": [],
    "addons": [
      "Onions",
      "Mushrooms",
      "Cheese"
    ],
    "shopping_list": [
      "Ground Beef",
      "Chorizo",
      "Macaroni",
      "Tomatoes",
      "Onions",
      "Mushrooms",
      "Cheese"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Grilled Chicken",
    "method": "Cooktop",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Chicken"
    ],
    "sides": [
      "Brussel's Sprouts",
      "Mushrooms"
    ],
    "addons": [],
    "shopping_list": [
      "Chicken",
      "Brussel's Sprouts",
      "Mushrooms"
    ],
    "notes": ""
  },
  {
    "category": "Sandwich",
    "name": "Hamburgers",
    "method": "Grill",
    "time": "40 Minutes",
    "source": "Pantry",
    "main": [
      "Hamburgers",
      "Buns",
      "Cabbage Wraps"
    ],
    "sides": [
      "Green Beans",
      "Mushrooms"
    ],
    "addons": [
      "Onions",
      "Lettuce",
      "Cheese"
    ],
    "shopping_list": [
      "Ground Beef",
      "Buns",
      "Cabbage Wraps",
      "Green Beans",
      "Mushrooms",
      "Onions",
      "Lettuce",
      "Cheese"
    ],
    "notes": ""
  },
  {
    "category": "Casserole",
    "name": "Mexican Fiesta Pan",
    "method": "Range",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Sausage",
      "Green Peppers",
      "Beans",
      "Chihuahua Queso"
    ],
    "sides": [
      "Chips",
      "Fiesta Corn"
    ],
    "addons": [
      "Sour Cream",
      "Onions",
      "Jalapeno Peppers"
    ],
    "shopping_list": [
      "Sausage",
      "Green Peppers",
      "Beans",
      "Chihuahua Queso",
      "Chips",
      "Fiesta Corn",
      "Sour Cream",
      "Onions",
      "Jalapeno Peppers"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Porkchops",
    "method": "Cooktop",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Porkchops"
    ],
    "sides": [
      "Greens",
      "Mashed Potatoes",
      "Baked Beans",
      "Beans"
    ],
    "addons": [
      "Cornbread"
    ],
    "shopping_list": [
      "Porkchops",
      "Greens",
      "Mashed Potatoes",
      "Baked Beans",
      "Beans",
      "Cornbread"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Ravioli",
    "method": "Cooktop",
    "time": "40 Minutes",
    "source": "Pantry",
    "main": [
      "Ravioli"
    ],
    "sides": [
      "Garlic Bread"
    ],
    "addons": [
      "Mushroom Sauce",
      "Alfredo Sauce",
      "Cheese Sauce",
      "Tomato Sauce"
    ],
    "shopping_list": [
      "Ravioli",
      "Garlic Bread"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Salmon",
    "method": "Range",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Salmon",
      "Cod"
    ],
    "sides": [
      "Asparagus",
      "Green Beans",
      "Greens",
      "Rice"
    ],
    "addons": [],
    "shopping_list": [
      "Salmon",
      "Cod",
      "Asparagus",
      "Green Beans",
      "Greens",
      "Rice"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Shish Kabobs",
    "method": "Grill",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Chicken",
      "Beef"
    ],
    "sides": [],
    "addons": [
      "Shrimp",
      "Onions",
      "Mushrooms",
      "Zucchini",
      "Peppers"
    ],
    "shopping_list": [
      "Chicken",
      "Beef",
      "Shrimp",
      "Onions",
      "Mushrooms",
      "Zucchini",
      "Peppers"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Shrimp & Grits",
    "method": "Cooktop",
    "time": "40 Minutes",
    "source": "Pantry",
    "main": [
      "Shrimp",
      "Grits",
      "Bacon",
      "Cheese"
    ],
    "sides": [],
    "addons": [
      "Green Onions",
      "Parsley Leaves"
    ],
    "shopping_list": [
      "Shrimp",
      "Grits",
      "Bacon",
      "Cheese",
      "Green Onions",
      "Parsley Leaves"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Smoked Sausage",
    "method": "Cooktop",
    "time": "40 Minutes",
    "source": "Pantry",
    "main": [
      "Smoked Sausage"
    ],
    "sides": [
      "Potatoes",
      "Cabbage"
    ],
    "addons": [
      "Onions"
    ],
    "shopping_list": [
      "Smoked Sausage",
      "Potatoes",
      "Cabbage",
      "Onions"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Steak",
    "method": "Grill",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Filets"
    ],
    "sides": [
      "Asparagus",
      "Potatoes",
      "Mushrooms"
    ],
    "addons": [
      "Onions"
    ],
    "shopping_list": [
      "Filets",
      "Asparagus",
      "Potatoes",
      "Mushrooms",
      "Onions"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Tacos",
    "method": "Range",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Beef Tacos",
      "Pork Tacos",
      "Chicken Tacos"
    ],
    "sides": [
      "Beans",
      "Rice"
    ],
    "addons": [
      "Lettuce",
      "Onion",
      "Cheese",
      "Tomatoes"
    ],
    "shopping_list": [
      "Ground Beef",
      "Beans",
      "Rice",
      "Lettuce",
      "Onion",
      "Cheese",
      "Tomatoes"
    ],
    "notes": ""
  },
  {
    "category": "Casserole",
    "name": "Baked Ziti",
    "method": "Range",
    "time": "50 Minutes",
    "source": "Plan",
    "main": [
      "Ziti",
      "Mozzarella",
      "Sweet Italian Sausage",
      "Canned Tomatoes"
    ],
    "sides": [
      "Bread",
      "Salad"
    ],
    "addons": [
      "Parmesan Cheese"
    ],
    "shopping_list": [
      "Ziti",
      "Mozzarella",
      "Sweet Italian Sausage",
      "Canned Tomatoes",
      "Bread",
      "Salad"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Beef Stroganoff",
    "method": "Cooktop",
    "time": "50 Minutes",
    "source": "Plan",
    "main": [
      "Sirloin",
      "Button Mushrooms",
      "Fettuccine"
    ],
    "sides": [],
    "addons": [
      "Lemon Juice",
      "Parsley Leaves"
    ],
    "shopping_list": [
      "Sirloin",
      "Button Mushrooms",
      "Fettuccine",
      "Lemon Juice",
      "Parsley Leaves"
    ],
    "notes": ""
  },
  {
    "category": "Casserole",
    "name": "Chicken Pot Pie",
    "method": "Oven",
    "time": "50 Minutes",
    "source": "Plan",
    "main": [
      "Rotisserie Chicken",
      "Pie Crust",
      "Vegetables",
      "Cream of Chicken"
    ],
    "sides": [],
    "addons": [],
    "shopping_list": [
      "Rotisserie Chicken",
      "Pie Crust",
      "Cream of Chicken"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Coq Au Vin",
    "method": "Cooktop",
    "time": "50 Minutes",
    "source": "Plan",
    "main": [
      "Rotisserie Chicken",
      "Cremini Mushrooms",
      "Pearl Onions",
      "Red Wine"
    ],
    "sides": [
      "Mashed Potatoes"
    ],
    "addons": [
      "Thyme",
      "Bacon",
      "Parsley Leaves"
    ],
    "shopping_list": [
      "Rotisserie Chicken",
      "Cremini Mushrooms",
      "Pearl Onions",
      "Red Wine",
      "Mashed Potatoes",
      "Thyme",
      "Bacon",
      "Parsley Leaves"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Hamburger Steak",
    "method": "Cooktop",
    "time": "50 Minutes",
    "source": "Plan",
    "main": [
      "Hamburger",
      "Gravy"
    ],
    "sides": [
      "Mashed Potatoes",
      "Corn",
      "Rolls"
    ],
    "addons": [],
    "shopping_list": [
      "Ground Beef",
      "Gravy",
      "Mashed Potatoes",
      "Corn",
      "Rolls"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Sheet Pan Meal",
    "method": "Oven",
    "time": "50 Minutes",
    "source": "Plan",
    "main": [
      "Vegetables",
      "Chicken",
      "Pork Chops"
    ],
    "sides": [
      "Rolls"
    ],
    "addons": [
      "Garlic",
      "Red Wine Vinegar",
      "Cumin"
    ],
    "shopping_list": [
      "Chicken",
      "Pork Chops",
      "Rolls",
      "Garlic",
      "Red Wine Vinegar",
      "Cumin"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Skillet Potatoes",
    "method": "Cooktop",
    "time": "50 Minutes",
    "source": "Pantry",
    "main": [
      "Potatoes",
      "Onions"
    ],
    "sides": [],
    "addons": [
      "Smoked Sausage"
    ],
    "shopping_list": [
      "Potatoes",
      "Onions",
      "Smoked Sausage"
    ],
    "notes": ""
  },
  {
    "name": "Stir Fry",
    "category": "Dinner",
    "method": "Cooktop",
    "time": "50 Minutes",
    "source": "Plan",
    "main": [
      "Chicken",
      "Shrimp"
    ],
    "sides": [
      "Broccoli",
      "Mushrooms",
      "Rice"
    ],
    "addons": [
      "Peppers",
      "Onions",
      "Water Chestnuts",
      "Bamboo Shoots"
    ],
    "shopping_list": [
      "Chicken",
      "Shrimp",
      "Broccoli",
      "Mushrooms",
      "Rice",
      "Peppers",
      "Onions",
      "Water Chestnuts",
      "Bamboo Shoots"
    ],
    "notes": ""
  },
  {
    "name": "Crab Legs",
    "category": "Dinner",
    "method": "Cooktop",
    "time": "60 Minutes",
    "source": "Plan",
    "main": [
      "Crab Legs"
    ],
    "sides": [
      "Corn on the Cob",
      "Potatoes"
    ],
    "addons": [
      "Garlic Butter"
    ],
    "shopping_list": [
      "Crab Legs",
      "Corn on the Cob",
      "Potatoes",
      "Garlic Butter"
    ],
    "notes": ""
  },
  {
    "name": "Homemade Pizzas",
    "category": "Dinner",
    "method": "Oven",
    "time": "60 Minutes",
    "source": "Plan",
    "main": [
      "Pizza Crusts",
      "Pizza Sauce",
      "Barbeque Sauce"
    ],
    "sides": [],
    "addons": [
      "Toppings"
    ],
    "shopping_list": [
      "Pizza Crusts",
      "Pizza Sauce",
      "Barbeque Sauce"
    ],
    "notes": ""
  },
  {
    "name": "Meatloaf",
    "category": "Dinner",
    "method": "Range",
    "time": "60 Minutes",
    "source": "Plan",
    "main": [
      "Hamburger",
      "Ketchup",
      "Green Peppers",
      "Onion"
    ],
    "sides": [
      "Mashed Potatoes",
      "Creamed Peas",
      "Corn",
      "Rolls"
    ],
    "addons": [],
    "shopping_list": [
      "Ground Beef",
      "Ketchup",
      "Green Peppers",
      "Onion",
      "Mashed Potatoes",
      "Creamed Peas",
      "Corn",
      "Rolls"
    ],
    "notes": ""
  },
  {
    "name": "Baked Potatoes",
    "category": "Dinner",
    "method": "Oven",
    "time": "90 Minutes",
    "source": "Pantry",
    "main": [
      "Potatoes",
      "Butter",
      "Sour Cream"
    ],
    "sides": [],
    "addons": [
      "Bacon",
      "Cheese"
    ],
    "shopping_list": [
      "Potatoes",
      "Butter",
      "Sour Cream",
      "Bacon",
      "Cheese"
    ],
    "notes": ""
  },
  {
    "name": "Chicken Tikka Marsala",
    "category": "Dinner",
    "method": "Cooktop",
    "time": "2 Hours",
    "source": "Plan",
    "main": [
      "Chicken",
      "Tomatoes",
      "Yogurt"
    ],
    "sides": [
      "Naan"
    ],
    "addons": [
      "Basil",
      "Garlic"
    ],
    "shopping_list": [
      "Chicken",
      "Tomatoes",
      "Yogurt",
      "Naan",
      "Basil",
      "Garlic"
    ],
    "notes": ""
  },
  {
    "name": "Gumbo",
    "category": "Dinner",
    "method": "Cooktop",
    "time": "2 Hours",
    "source": "Pantry",
    "main": [
      "Chicken",
      "Vegetable Broth",
      "Smoked Sausage"
    ],
    "sides": [
      "Rice",
      "French Bread"
    ],
    "addons": [
      "Onions",
      "Celery",
      "Bell Peppers"
    ],
    "shopping_list": [
      "Chicken",
      "Vegetable Broth",
      "Smoked Sausage",
      "Rice",
      "French Bread",
      "Onions",
      "Celery",
      "Bell Peppers"
    ],
    "notes": ""
  },
  {
    "name": "Meatballs & Tomato Sauce",
    "category": "Dinner",
    "method": "Cooktop",
    "time": "2 Hours",
    "source": "Plan",
    "main": [
      "Hamburger"
    ],
    "sides": [
      "Spaghetti",
      "Garlic Bread"
    ],
    "addons": [
      "Basil"
    ],
    "shopping_list": [
      "Ground Beef",
      "Spaghetti",
      "Garlic Bread",
      "Basil"
    ],
    "notes": ""
  },
  {
    "name": "Kale Soup",
    "category": "Dinner",
    "method": "Crockpot",
    "time": "6 Hours",
    "source": "Plan",
    "main": [
      "Kale",
      "Vegetable Broth"
    ],
    "sides": [],
    "addons": [
      "Onions",
      "Vegetables"
    ],
    "shopping_list": [
      "Kale",
      "Vegetable Broth",
      "Onions"
    ],
    "notes": ""
  },
  {
    "name": "Vegetable Soup",
    "category": "Dinner",
    "method": "Crockpot",
    "time": "6 Hours",
    "source": "Pantry",
    "main": [
      "Vegetables",
      "Beef Broth"
    ],
    "sides": [
      "Crackers"
    ],
    "addons": [],
    "shopping_list": [
      "Beef Broth",
      "Crackers"
    ],
    "notes": ""
  },
  {
    "name": "Angel Roast Beef",
    "category": "Dinner",
    "method": "Crockpot",
    "time": "8 Hours",
    "source": "Plan",
    "main": [
      "Chuck Roast"
    ],
    "sides": [
      "Rolls",
      "Mashed Potatoes"
    ],
    "addons": [],
    "shopping_list": [
      "Chuck Roast",
      "Rolls",
      "Mashed Potatoes"
    ],
    "notes": ""
  },
  {
    "name": "Beef Stew",
    "category": "Dinner",
    "method": "Crockpot",
    "time": "8 Hours",
    "source": "Plan",
    "main": [
      "Chuck",
      "Carrots",
      "Potatoes",
      "Onions"
    ],
    "sides": [
      "Rolls",
      "Corn"
    ],
    "addons": [
      "Peas"
    ],
    "shopping_list": [
      "Chuck",
      "Carrots",
      "Potatoes",
      "Onions",
      "Rolls",
      "Corn",
      "Peas"
    ],
    "notes": ""
  },
  {
    "name": "Ribs",
    "category": "Dinner",
    "method": "Crockpot",
    "time": "8 Hours",
    "source": "Plan",
    "main": [
      "Ribs"
    ],
    "sides": [
      "Baked Beans",
      "Corn on the Cob",
      "Green Beans"
    ],
    "addons": [],
    "shopping_list": [
      "Ribs",
      "Baked Beans",
      "Corn on the Cob",
      "Green Beans"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Bolognese",
    "method": "Cooktop",
    "time": "2 Hours",
    "source": "Plan",
    "main": [
      "Ground Beef",
      "Tomatoes",
      "Onion"
    ],
    "sides": [
      "Pasta",
      "Bread"
    ],
    "addons": [
      "Carrots",
      "Celery",
      "Tomato Paste"
    ],
    "shopping_list": [
      "Ground Beef",
      "Tomatoes",
      "Onion",
      "Carrots",
      "Celery",
      "Fettuccine",
      "Whole Milk",
      "Parmigiano-Reggiano"
    ],
    "notes": "Cook onions, carrots, and celery slowly until soft.\nBrown the meat.\nAdd wine and let it reduce.\nStir in tomato paste and tomatoes.\nAdd milk.\nSimmer gently for 2–4 hours, adding stock as needed.\n\nBy the end, the vegetables almost disappear into the sauce, and the meat becomes incredibly tender."
  },
  {
    "category": "Casserole",
    "name": "Hachis Parmentier",
    "method": "Oven",
    "time": "60 Minutes",
    "source": "Plan",
    "main": [
      "Ground Beef",
      "Mashed Potatoes"
    ],
    "sides": [],
    "addons": [
      "Cheese"
    ],
    "shopping_list": [
      "Ground Beef",
      "Mashed Potatoes",
      "Parmesan Cheese"
    ],
    "notes": "Bottom layer: seasoned ground beef (or leftover roast beef)\nTop layer: buttery mashed potatoes\nFinish: grated Gruyère or Parmesan\nBaked until bubbling with a golden crust"
  },
  {
    "name": "Shepherd’s Pie",
    "category": "Casserole",
    "method": "Oven",
    "time": "60 Minutes",
    "source": "Plan",
    "main": [
      "Ground Meat",
      "Mashed Potatoes",
      "Vegetables"
    ],
    "sides": [],
    "addons": [],
    "shopping_list": [
      "Ground Meat",
      "Mashed Potatoes"
    ],
    "notes": ""
  },
  {
    "name": "15 Bean Soup",
    "category": "Dinner",
    "method": "Crockpot",
    "time": "8 Hours",
    "source": "Plan",
    "main": [
      "15 Bean Mix"
    ],
    "sides": [
      "Cornbread"
    ],
    "addons": [
      "Ham"
    ],
    "shopping_list": [
      "15 Bean Mix",
      "Cornbread",
      "Ham"
    ],
    "notes": ""
  },
  {
    "name": "Hawaiian Roll Sliders",
    "category": "Sandwich",
    "method": "Oven",
    "time": "30 Minutes",
    "source": "Plan",
    "main": [
      "Hawaiian Rolls",
      "Deli Meat",
      "Cheese"
    ],
    "sides": [
      "Chips"
    ],
    "addons": [],
    "shopping_list": [
      "Hawaiian Rolls",
      "Deli Meat",
      "Cheese",
      "Chips"
    ],
    "notes": ""
  },
  {
    "name": "Smashed Dumplings",
    "category": "Side",
    "method": "Cooktop",
    "time": "20 Minutes",
    "source": "Plan",
    "main": [
      "Dumplings"
    ],
    "sides": [],
    "addons": [
      "Dipping Sauce"
    ],
    "shopping_list": [
      "Dumplings"
    ],
    "notes": ""
  },
  {
    "name": "Garlic Parmesan Cabbage",
    "category": "Side",
    "method": "Oven",
    "time": "30 Minutes",
    "source": "Plan",
    "main": [
      "Cabbage"
    ],
    "sides": [],
    "addons": [
      "Parmesan Cheese"
    ],
    "shopping_list": [
      "Cabbage",
      "Parmesan Cheese"
    ],
    "notes": ""
  },
  {
    "name": "Tortellini and Italian Sausage Soup",
    "category": "Dinner",
    "method": "Cooktop",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Tortellini",
      "Italian Sausage"
    ],
    "sides": [
      "Bread"
    ],
    "addons": [],
    "shopping_list": [
      "Tortellini",
      "Italian Sausage",
      "Bread"
    ],
    "notes": ""
  },
  {
    "name": "Ditalini and Italian Sausage Soup",
    "category": "Dinner",
    "method": "Cooktop",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Ditalini",
      "Italian Sausage"
    ],
    "sides": [
      "Bread"
    ],
    "addons": [],
    "shopping_list": [
      "Ditalini",
      "Italian Sausage",
      "Bread"
    ],
    "notes": ""
  },
  {
    "name": "Zuppa Toscana Soup",
    "category": "Dinner",
    "method": "Cooktop",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Italian Sausage",
      "Potatoes",
      "Kale"
    ],
    "sides": [
      "Bread"
    ],
    "addons": [],
    "shopping_list": [
      "Italian Sausage",
      "Potatoes",
      "Kale",
      "Bread"
    ],
    "notes": ""
  },
  {
    "name": "Creamy Smoked Gouda Scalloped Potatoes",
    "category": "Side",
    "method": "Oven",
    "time": "60 Minutes",
    "source": "Plan",
    "main": [
      "Potatoes",
      "Smoked Gouda"
    ],
    "sides": [],
    "addons": [],
    "shopping_list": [
      "Potatoes",
      "Smoked Gouda"
    ],
    "notes": ""
  },
  {
    "name": "Chili Cheese Potato Skillet",
    "category": "Dinner",
    "method": "Cooktop",
    "time": "30 Minutes",
    "source": "Plan",
    "main": [
      "Potatoes",
      "Chili"
    ],
    "sides": [],
    "addons": [
      "Cheese"
    ],
    "shopping_list": [
      "Potatoes",
      "Chili",
      "Cheese"
    ],
    "notes": ""
  },
  {
    "name": "Homemade Potato Soup",
    "category": "Dinner",
    "method": "Cooktop",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Potatoes"
    ],
    "sides": [
      "Bread"
    ],
    "addons": [
      "Bacon",
      "Cheese"
    ],
    "shopping_list": [
      "Potatoes",
      "Bread",
      "Bacon",
      "Cheese"
    ],
    "notes": ""
  },
  {
    "name": "White Chili",
    "category": "Dinner",
    "method": "Crockpot",
    "time": "6 Hours",
    "source": "Plan",
    "main": [
      "Chicken",
      "White Beans"
    ],
    "sides": [
      "Cornbread"
    ],
    "addons": [],
    "shopping_list": [
      "Chicken",
      "White Beans",
      "Cornbread"
    ],
    "notes": ""
  },
  {
    "name": "Mexican Potato Soup",
    "category": "Dinner",
    "method": "Cooktop",
    "time": "40 Minutes",
    "source": "Plan",
    "main": [
      "Potatoes"
    ],
    "sides": [
      "Tortillas"
    ],
    "addons": [
      "Cheese"
    ],
    "shopping_list": [
      "Potatoes",
      "Tortillas",
      "Cheese"
    ],
    "notes": ""
  },
  {
    "category": "Casserole",
    "name": "Baked Spaghetti",
    "method": "Oven",
    "time": "45 Minutes",
    "source": "Plan",
    "main": [
      "Spaghetti",
      "Italian Sausage",
      "Ground Beef"
    ],
    "sides": [
      "Garlic Bread",
      "Salad"
    ],
    "addons": [
      "Cheese"
    ],
    "shopping_list": [
      "Spaghetti",
      "Spaghetti Sauce",
      "Garlic Bread",
      "Cheese",
      "Italian Sausage",
      "Ground Beef"
    ],
    "notes": ""
  },
  {
    "name": "French Onion Soup",
    "category": "Dinner",
    "method": "Cooktop",
    "time": "60 Minutes",
    "source": "Plan",
    "main": [
      "Onions"
    ],
    "sides": [
      "Bread"
    ],
    "addons": [
      "Gruyere"
    ],
    "shopping_list": [
      "Onions",
      "Bread",
      "Gruyere"
    ],
    "notes": ""
  },
  {
    "name": "Burrito Bowls",
    "category": "Dinner",
    "method": "Cooktop",
    "time": "30 Minutes",
    "source": "Plan",
    "main": [
      "Rice"
    ],
    "sides": [],
    "addons": [
      "Salsa",
      "Cheese"
    ],
    "shopping_list": [
      "Rice",
      "Ground Beef",
      "Salsa",
      "Cheese"
    ],
    "notes": ""
  },
  {
    "name": "Crockpot Chicken Pot Pie",
    "category": "Dinner",
    "method": "Crockpot",
    "time": "6 Hours",
    "source": "Plan",
    "main": [
      "Chicken",
      "Vegetables"
    ],
    "sides": [
      "Biscuits"
    ],
    "addons": [],
    "shopping_list": [
      "Chicken",
      "Biscuits"
    ],
    "notes": ""
  },
  {
    "name": "Pot Roast",
    "category": "Dinner",
    "method": "Crockpot",
    "time": "8 Hours",
    "source": "Plan",
    "main": [
      "Chuck Roast",
      "Potatoes",
      "Carrots"
    ],
    "sides": [
      "Rolls"
    ],
    "addons": [],
    "shopping_list": [
      "Chuck Roast",
      "Potatoes",
      "Carrots",
      "Rolls"
    ],
    "notes": ""
  },
  {
    "name": "Chicken Caesar Wraps",
    "category": "Sandwich",
    "method": "Cooktop",
    "time": "20 Minutes",
    "source": "Plan",
    "main": [
      "Chicken",
      "Tortillas"
    ],
    "sides": [
      "Chips"
    ],
    "addons": [],
    "shopping_list": [
      "Chicken",
      "Tortillas",
      "Chips"
    ],
    "notes": ""
  },
  {
    "name": "Breakfast Burritos",
    "category": "Breakfast",
    "method": "Griddle",
    "time": "30 Minutes",
    "source": "Plan",
    "main": [
      "Eggs",
      "Tortillas"
    ],
    "sides": [],
    "addons": [
      "Cheese",
      "Sausage"
    ],
    "shopping_list": [
      "Eggs",
      "Tortillas",
      "Cheese",
      "Sausage"
    ],
    "notes": ""
  },
  {
    "category": "Dinner",
    "name": "Saag",
    "method": "Cooktop",
    "time": "30 Minutes",
    "source": "Plan",
    "main": [
      "Spinach"
    ],
    "sides": [
      "Naan"
    ],
    "addons": [],
    "shopping_list": [
      "Spinach",
      "Heavy Cream"
    ],
    "notes": "4 cups spinach leaves\n2 tbsp butter or ghee\n2–3 garlic cloves, minced\n1-inch piece of ginger, minced\n1/2 tsp cumin powder\n1/4 tsp turmeric powder\n1/2 tsp garam masala\n1/2 tsp ground coriander\nSalt, to taste\n1/4 cup heavy cream"
  }
];
