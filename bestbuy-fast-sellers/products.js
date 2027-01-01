// BestBuy fast sellers. To add a product: copy a line, give it the next id, and put its photo in pics/.
window.UPDATED = "1 January 2027";
// Sections, in order. One with no products is greyed out.
window.CATEGORIES = ["Drinks", "Toiletries", "Asian foods", "Tea", "Milk"];
// Shelves inside a section, in order: colour, and the product whose photo is on the tile.
window.GROUPS = [
  {"name": "Soft drinks", "tint": "#fde3e1", "photo": 1},
  {"name": "Malt drinks", "tint": "#fdebc8", "photo": 6},
  {"name": "Juice & fruit drinks", "tint": "#ddf0d3", "photo": 20},
  {"name": "Other drinks & ice", "tint": "#d9e8fb", "photo": 26}
];
window.PRODUCTS = [
  {"id": 1, "cat": "Drinks", "group": "Soft drinks", "name": "Coca-Cola Original Taste (Solo Coke)", "type": "Soft drinks", "size": "35cl", "photo": "pics/01.jpg"},
  {"id": 2, "cat": "Drinks", "group": "Soft drinks", "name": "Fanta Orange", "type": "Soft drinks", "size": "35cl", "photo": "pics/02.jpg"},
  {"id": 3, "cat": "Drinks", "group": "Soft drinks", "name": "Coca-Cola Original Taste, Less Sugar", "type": "Soft drinks", "size": "50cl", "photo": "pics/03.jpg"},
  {"id": 4, "cat": "Drinks", "group": "Soft drinks", "name": "Fanta Orange", "type": "Soft drinks", "size": "50cl", "photo": "pics/04.jpg"},
  {"id": 5, "cat": "Drinks", "group": "Soft drinks", "name": "Coca-Cola Original Taste (Can)", "type": "Soft drinks", "size": "33cl", "photo": "pics/05.jpg"},
  {"id": 6, "cat": "Drinks", "group": "Malt drinks", "name": "Maltina Classic (Can)", "type": "Malt drinks", "size": "33cl", "photo": "pics/06.jpg"},
  {"id": 7, "cat": "Drinks", "group": "Malt drinks", "name": "Amstel Malta (Can)", "type": "Malt drinks", "size": "33cl", "photo": "pics/07.jpg"},
  {"id": 8, "cat": "Drinks", "group": "Soft drinks", "name": "Sprite (Can)", "type": "Soft drinks", "size": "33cl", "photo": "pics/08.jpg"},
  {"id": 9, "cat": "Drinks", "group": "Malt drinks", "name": "Maltina Classic (Bottle)", "type": "Malt drinks", "size": "33cl", "photo": "pics/09.jpg"},
  {"id": 10, "cat": "Drinks", "group": "Juice & fruit drinks", "name": "5Alive Berry Blast", "type": "Fruit drinks", "size": "78cl", "photo": "pics/10.jpg"},
  {"id": 11, "cat": "Drinks", "group": "Juice & fruit drinks", "name": "Capri-Sun Orange", "type": "Fruit drinks", "size": "20cl", "photo": "pics/11.jpg"},
  {"id": 12, "cat": "Drinks", "group": "Juice & fruit drinks", "name": "Ribena Blackcurrant & Strawberry", "type": "Fruit drinks", "size": "25cl", "photo": "pics/12.jpg"},
  {"id": 13, "cat": "Drinks", "group": "Juice & fruit drinks", "name": "Ribena Blackcurrant", "type": "Fruit drinks", "size": "25cl", "photo": "pics/13.jpg"},
  {"id": 14, "cat": "Drinks", "group": "Juice & fruit drinks", "name": "Chivita Exotic Pineapple & Coconut", "type": "Fruit drinks", "size": "12.5cl", "photo": "pics/14.jpg"},
  {"id": 15, "cat": "Drinks", "group": "Juice & fruit drinks", "name": "Chivita Happy Hour Orange Safari", "type": "Fruit drinks", "size": "12.5cl", "photo": "pics/15.jpg"},
  {"id": 16, "cat": "Drinks", "group": "Juice & fruit drinks", "name": "Chivita Happy Hour Tasty Tango", "type": "Fruit drinks", "size": "12.5cl", "photo": "pics/16.jpg"},
  {"id": 17, "cat": "Drinks", "group": "Juice & fruit drinks", "name": "Ribena Blackcurrant (Triangle pack)", "type": "Fruit drinks", "size": "12.5cl", "photo": "pics/17.jpg"},
  {"id": 18, "cat": "Drinks", "group": "Juice & fruit drinks", "name": "Ribena Blackcurrant & Strawberry (Triangle pack)", "type": "Fruit drinks", "size": "12.5cl", "photo": "pics/18.jpg"},
  {"id": 19, "cat": "Drinks", "group": "Other drinks & ice", "name": "Lucozade Boost Regular (Triangle pack)", "type": "Energy drinks", "size": "12.5cl", "photo": "pics/19.jpg"},
  {"id": 20, "cat": "Drinks", "group": "Juice & fruit drinks", "name": "Chivita Orange Juice", "type": "Fruit juice", "size": "1L", "photo": "pics/20.jpg"},
  {"id": 21, "cat": "Drinks", "group": "Other drinks & ice", "name": "Chivita Ice Tea Lemon", "type": "Iced tea", "size": "1L", "photo": "pics/21.jpg"},
  {"id": 22, "cat": "Drinks", "group": "Soft drinks", "name": "Schweppes Virgin Mojito (Can)", "type": "Soft drinks", "size": "33cl", "photo": "pics/22.jpg"},
  {"id": 23, "cat": "Drinks", "group": "Soft drinks", "name": "Schweppes Chapman (Can)", "type": "Soft drinks", "size": "33cl", "photo": "pics/23.jpg"},
  {"id": 24, "cat": "Drinks", "group": "Soft drinks", "name": "Schweppes Tonic Water (Can)", "type": "Soft drinks", "size": "33cl", "photo": "pics/24.jpg"},
  {"id": 25, "cat": "Drinks", "group": "Juice & fruit drinks", "name": "Sosa Cranberry", "type": "Fruit drinks", "size": "35cl", "photo": "pics/25.jpg"},
  {"id": 26, "cat": "Drinks", "group": "Other drinks & ice", "name": "Viju Wheat Flavoured Milk Drink", "type": "Milk drinks", "size": "50cl", "photo": "pics/26.jpg"},
  {"id": 27, "cat": "Drinks", "group": "Other drinks & ice", "name": "Ice Nation Ice Cubes", "type": "Ice", "size": "3kg", "photo": "pics/27.jpg"}
];
