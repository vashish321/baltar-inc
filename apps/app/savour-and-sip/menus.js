import { COURSES } from './menu/winter/menu';

/*
 * Every Savour & Sip menu. `drink` is a drink from that menu: the glass on the
 * home page pours it, and `accent` and `tint` colour the page to match.
 * `glass` names the recipe in site/glass.js.
 */
export const MENUS = [
  {
    id: 'winter', name: 'Winter', line: 'Slow-cooked mains, roasted roots and Caribbean favourites.',
    drink: 'Sorrel and ginger', glass: 'sorrel', accent: '#a5132e', tint: '#fceef0',
    href: '/savour-and-sip/menu/winter',
    courses: COURSES,
  },
  {
    id: "flavours-of-the-season", name: "Flavours of the Season", line: "Seasonal cooking built on local ingredients.",
    drink: "Blackberry bourbon smash", glass: "smash", accent: "#6d1f4a", tint: "#f6ecf2",
    href: "/savour-and-sip/menu#flavours-of-the-season",
    courses: [
      ["Fresh and Vibrant Salads", [
        ["Spring Kale Crunch", "Hand-massaged kale with candied pecans, shaved carrots, crisp apple, dried cranberries, and a house poppy seed dressing."],
        ["Classic Caesar, Elevated", "Crisp romaine hearts with smoky bacon lardons, shaved Parmesan, garlic croutons, and a bright lemon Caesar dressing."],
        ["Roasted Beet and Chickpea Salad", "Seasoned chickpeas paired with fresh roasted beets, creamy feta, and a zesty lemon-garlic vinaigrette."],
      ]],
      ["Chef's Mains", [
        ["Guinness BBQ Chicken Breast", "Herb-brined and marinated chicken breast finished with a house-made Guinness barbecue glaze."],
        ["12-Hour Slow-Roasted Beef Spare Ribs", "Marinated overnight and slow-cooked for 12 hours, fall-off-the-bone ribs glazed in a red wine teriyaki reduction."],
        ["Korean-Style Pork Chops", "Overnight-marinated in sweet chili, gochujang, ginger, garlic, and soy, topped with fresh green onion."],
      ]],
      ["Hearty Sides and Vegetables", [
        ["Honey Garlic Roasted Root Vegetable Medley", "Parsnips, carrots, yams, and sweet potatoes roasted until caramelized in a house honey-garlic glaze."],
        ["Seasonal Vegetable Medley", "A colourful blend of broccoli, snap peas, cauliflower, peppers, carrots, mushrooms, and baby corn."],
        ["Classic Ratatouille Gratin", "Layers of zucchini, eggplant, peppers, and potatoes simmered with fresh herbs, finished with béchamel."],
      ]],
      ["Add-ons and Substitutions", [
        ["Caribbean-Style Jerk Chicken", "Spiced and grilled jerk-marinated chicken."],
        ["Fragrant Rice Pilaf", "Fluffy basmati rice pilaf with aromatic herbs."],
        ["Pepper Roti", "Trinidadian stuffed flatbread with seasoned spicy filling."],
        ["Char Siu-Style Pork Chops", "Pork chops marinated in Cantonese char siu glaze."],
        ["Flaky Cheddar Biscuits", "Flaky, buttery biscuits with white cheddar and fresh chives."],
      ]],
      ["Artisan Sandwiches", [
        ["Herb-Roasted Turkey", "Rosemary garlic aioli, arugula and Havarti."],
        ["Mortadella and Ham", "Sun-dried tomato aioli, crisp lettuce and creamy Boursin."],
        ["Roast Beef Classic", "Honey mustard, spinach and sun-dried tomatoes."],
      ]],
      ["Desserts and Sweet Endings", [
        ["Seasonal Baked Pies", "Choose from apple, pear, strawberry and coconut cream, baked fresh and served golden."],
        ["Cookie and Pastry Platters", "Banana chocolate cookies, browned butter chocolate chip, and cranberry oatmeal cookies."],
        ["Fresh Seasonal Fruit Platter", "Oranges, kiwis, pineapple, strawberries, watermelon and blueberries."],
      ]],
      ["Bar Program", [
        ["Crisp White Wines", "Sauvignon Blanc, Pinot Grigio and Chardonnay, light and refreshing, ideal for salads and chicken."],
        ["Elegant Red Wines", "Cabernet Sauvignon, Merlot and Pinot Noir, rich and full-bodied."],
        ["Elderflower Spring Spritz", "Prosecco, elderflower liqueur, soda water, and a lemon twist."],
        ["Blackberry Bourbon Smash", "Bourbon muddled with fresh blackberries, mint, and a hint of lemon."],
        ["Mocktails", "Elderflower Fizz, Cucumber Mint Cooler and Virgin Mojito."],
      ]],
    ],
  },
  {
    id: "summer-sensation", name: "Summer Sensation", line: "Bold, fresh food for eating outdoors.",
    drink: "Watermelon mojito", glass: "mojito", accent: "#bf2c3f", tint: "#fdeeed",
    href: "/savour-and-sip/menu#summer-sensation",
    courses: [
      ["Appetizers and Grazing Boards", [
        ["Summer Charcuterie Board", "Prosciutto, brie, goat cheese, fig jam, dehydrated strawberries, crackers, nuts."],
        ["Tropical Shrimp Skewers", "Chili-lime shrimp with grilled pineapple on bamboo skewers."],
        ["Watermelon Gazpacho", "Garnished with mint and a drizzle of balsamic reduction."],
        ["Stuffed Cucumber Cups", "With herbed cream cheese or smoked salmon mousse."],
      ]],
      ["Salads and Sides", [
        ["Summer Berry Spinach Salad", "Baby spinach, strawberries, blueberries, goat cheese, candied pecans, raspberry vinaigrette."],
        ["Grilled Corn and Avocado Salad", "With cilantro-lime dressing and cherry tomatoes."],
        ["Classic Potato Salad", "Creamy, herbed, or mustard-based."],
        ["Coleslaw Trio", "Creamy slaw, vinegar slaw, and tropical slaw with mango."],
      ]],
      ["Grill and Main Courses", [
        ["BBQ Chicken Thighs or Breast", "Marinated in house spice rub or bourbon BBQ sauce."],
        ["Cedar-Plank Salmon", "With maple glaze and lemon dill butter."],
        ["Beef or Veggie Sliders", "On mini brioche buns with house pickles and chipotle mayo."],
        ["Jerk Chicken Drumsticks", "Spicy, smoky, served with grilled lime wedges."],
        ["Pulled Pork Sandwiches", "Served with tangy slaw and soft buns."],
        ["Grilled Vegetable Platter", "Seasonal squash, peppers, mushrooms, asparagus, balsamic drizzle."],
        ["Grilled Portobello Steaks or Jackfruit BBQ Sandwiches", "Plant-based option."],
      ]],
      ["Desserts", [
        ["Mini Cup Cheesecakes", "Strawberry swirl, key lime, or blueberry compote."],
        ["Fruit Skewers with Honey Yogurt Dip", "Colourful seasonal fruit, served with a honey-lime yogurt."],
      ]],
      ["Drinks and Add-Ons", [
        ["Fresh Lemonade Trio", "Classic, strawberry basil, and cucumber mint."],
        ["Iced Tea Infusions", "Hibiscus-berry, peach, and Earl Grey vanilla."],
        ["Watermelon Mojito", "Signature summer cocktail."],
        ["Pineapple Rum Punch", "Tropical and refreshing."],
        ["Sparkling Rosé Sangria", "Light and celebratory."],
        ["Classic Margarita", "Three selections available."],
      ]],
    ],
  },
  {
    id: "summer-crave", name: "Summer Crave", line: "Cool, easy to share, and made for warm days.",
    drink: "Blueberry basil spritz", glass: "spritz", accent: "#40469f", tint: "#eeeffa",
    href: "/savour-and-sip/menu#summer-crave",
    courses: [
      ["Signature Finger Sandwiches and Wraps", [
        ["Chicken Waldorf Mini Croissants", "Shredded chicken, apple, celery, grapes, and walnut in light mayo dressing."],
        ["Mediterranean Veggie Wraps (Vegan)", "Roasted red peppers, hummus, cucumber, olives, spinach, rolled in spinach tortillas and sliced into pinwheels."],
        ["Roast Beef and Arugula Sliders", "With horseradish aioli on soft mini brioche buns."],
      ]],
      ["Seafood Selection", [
        ["Classic Shrimp Cocktail", "Plump chilled shrimp served with lemon wedges and house-made cocktail sauce."],
        ["Mini Crab Cakes (Cold Served)", "Bite-sized with citrus aioli dip."],
        ["Smoked Trout Crostini", "Topped with lemon crème fraîche and chives on a crisp toast point."],
      ]],
      ["Fresh Platters and Grazing", [
        ["Fruit Skewers and Dip", "Colourful mix of pineapple, strawberry, mango, kiwi, and grapes, with honey-lime yogurt dip."],
        ["Coastal Cheese and Bites Board", "Brie, aged cheddar, grapes, dried fruits, nuts, artisan crackers, honey drizzle."],
        ["Crudité Cups", "Individual veggie cups with tzatziki or hummus, bell peppers, cucumber, cherry tomatoes, snap peas."],
      ]],
      ["Sweets", [
        ["Mini Cheesecake Bites", "Assorted: berry swirl, key lime, and chocolate marble."],
        ["Lemon Shortbread Bars", "Zesty and buttery with a delicate crumb, perfect for warm weather."],
      ]],
      ["Beverage Add-Ons", [
        ["Fresh Juice Jars", "Watermelon mint, pineapple ginger, cucumber lime."],
        ["Sparkling Infused Water Dispensers", "Strawberry basil, citrus cucumber."],
        ["Coconut Mojito", "Signature boat cocktail."],
        ["Blueberry Basil Spritz", "Light and refreshing."],
        ["Guava Lemonade", "Can be made non-alcoholic."],
      ]],
    ],
  },
  {
    id: "solstice-luxe", name: "Solstice Luxe", line: "Coastal summer flavours, plated with care.",
    drink: "Cucumber elderflower sparkler", glass: "sparkler", accent: "#37652c", tint: "#eff6ea",
    href: "/savour-and-sip/menu#solstice-luxe",
    courses: [
      ["Amuse-Bouche and Starters", [
        ["Mini Mexican Elote Cups", "Grilled corn, chili-lime crema, cotija cheese, cilantro, lime zest."],
        ["Ahi Tuna Tartare on Plantain Crisps", "Citrus ponzu, avocado, sesame, microgreens."],
        ["Crispy Halloumi Bites", "With hot honey drizzle and mint yogurt."],
        ["Heirloom Tomato and Burrata Spoons", "Aged balsamic pearls, basil oil, smoked sea salt."],
      ]],
      ["Shared Seasonal Salads", [
        ["Watermelon and Feta Mosaic", "With arugula, pickled shallot, mint vinaigrette."],
        ["Grilled Peach and Prosciutto Salad", "Baby greens, fennel, almonds, champagne vinaigrette."],
      ]],
      ["Main Courses", [
        ["Tequila-Lime Chicken Breast", "With poblano-corn salsa and charred scallion crema."],
        ["Cedar-Smoked Salmon", "Passionfruit glaze, on a roasted tomato quinoa bed."],
        ["Wild Mushroom and Truffle Risotto", "Finished with white truffle oil. Vegan option available."],
        ["Lamb Lollipops (upgrade)", "With pistachio mint gremolata."],
      ]],
      ["Luxury Sides", [
        ["Esquites Gratin (Street Corn Bake)", "Baked with cotija, crema, roasted garlic, chili-lime topping."],
        ["Charred Zucchini Ribbons and Baby Carrots", "With preserved lemon and sea salt."],
        ["Saffron Couscous with Roasted Chickpeas", "Light and fluffy with crisp textures."],
      ]],
      ["Desserts", [
        ["Mango and Coconut Panna Cotta", "Silky coconut cream base layered with mango purée, topped with candied lime zest and gold-dusted mint leaves."],
        ["Mango Cheesecake Domes", "Mousse-style with mango gelée core, crisp cookie base, tropical glaze, optional gold leaf."],
      ]],
      ["Signature Beverages", [
        ["Cucumber Elderflower Sparkler", "With edible flowers and cucumber ribbons."],
        ["Pineapple Jalapeño Agua Fresca", "Bright and bold."],
        ["Rosé Sangria with White Peach and Strawberry", "Light and floral."],
        ["Cocktail Bar (Optional)", "Mezcal Palomas, Hibiscus Margaritas, Coconut Daiquiris."],
      ]],
    ],
  },
  {
    id: "carnival-heat", name: "Carnival Heat", line: "Island cooking, from pepper wings to rum cake.",
    drink: "Rum punch", glass: "punch", accent: "#ad430b", tint: "#fef0e4",
    href: "/savour-and-sip/menu#carnival-heat",
    courses: [
      ["Island Starters and Street Bites", [
        ["Trini Pepper Wings", "Fried chicken in a light batter, marinated overnight in Chadon-Beni, cooked in a spicy sauce."],
        ["Bake and Buljol Sliders", "Fluffy fried bake with saltfish, sweet peppers, onions, and tomato, served mini for cocktail service."],
        ["Mini Beef Patties", "Flaky crust with scotch bonnet spice, available mild or spicy."],
        ["Sweet Plantain Cups", "Filled with spiced ackee, seasoned callaloo, or curried lentils."],
      ]],
      ["Caribbean-Style Sides", [
        ["Trini Macaroni Pie", "Baked with sharp cheddar, Caribbean seasoning, and golden top."],
        ["Festive Slaw", "Red cabbage, carrots, pineapple, tossed in citrus-honey dressing."],
        ["Rice and Peas (Jamaican-Style)", "Cooked in coconut milk, thyme, scallion, and kidney beans."],
        ["Cassava / Breadfruit (Optional Upgrade)", "Root vegetables boiled in coconut milk, taro leaves, carrots until tender."],
      ]],
      ["Main Attractions", [
        ["Jerk Chicken Quarters or Boneless Breast", "Served with house scotch bonnet sauce on the side."],
        ["Island BBQ Ribs", "Slow-cooked and glazed in guava-rum BBQ sauce."],
        ["Curry Goat or Duck", "Bone-in, tender and full of flavour, marinated with green seasoning and scotch bonnet, served with buss-up-shut (paratha roti)."],
        ["Fried Fish Fillets", "Seasoned with lime, allspice, and garlic, paired with pepper sauce or tartar dip."],
        ["Island Tacos Station (Optional Add-On)", "Fill-your-own: jerk chicken, grilled shrimp, tropical salsa, slaw, sauces."],
      ]],
      ["Sweet Tingz", [
        ["Mini Rum Cake Bites", "Rich, boozy, and moist with a rum glaze."],
        ["Sorrel Jelly Cups", "Chilled dessert served with hibiscus syrup and mint."],
      ]],
      ["Signature Festival Drinks", [
        ["Rum Punch (Classic or Frozen)", "Spiked with overproof rum, tropical juice blend, and a splash of lime."],
        ["Sorrel and Ginger", "With or without rum, tart, spicy, and refreshing."],
        ["Queen's Park Swizzle", "Classic Trinidad and Tobago cocktail."],
        ["Mango-Passionfruit Fizz", "Bright and bubbly. Non-alcoholic available."],
      ]],
      ["Add-On Options", [
        ["Pepper Roti", "Trinidadian stuffed flatbread."],
        ["Callaloo", "Thick and creamy taro leaf, carrots, pumpkin, and okra cooked with coconut milk. Crab optional."],
      ]],
    ],
  },
];
