// ══════════════════════════════════════════════
// 50+ RECIPE DATABASE
// ══════════════════════════════════════════════
const RDB = [
  {id:1,title:'Thai Basil Stir-fry',desc:'Bold wok-fried chicken with fresh basil and chili heat.',img:'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&q=80',time:20,cuisine:'Thai',cal:380,pro:28,car:22,fat:18,veg:false,adv:8,rating:4.8,ing:['Chicken breast','Thai basil','Fish sauce','Oyster sauce','Garlic','Chili','Bell peppers','Vegetable oil'],steps:['Heat oil in wok over high heat.','Add garlic and chili, stir-fry 30 sec.','Add chicken, cook until golden 4-5 min.','Add peppers and sauces, toss.','Finish with fresh basil. Serve over rice.']},
  {id:2,title:'Creamy Carbonara',desc:'Roman classic — silky egg sauce with crispy pancetta.',img:'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&q=80',time:25,cuisine:'Italian',cal:520,pro:24,car:68,fat:20,veg:false,adv:4,rating:4.9,ing:['Spaghetti','Pancetta','Eggs','Pecorino Romano','Black pepper','Garlic'],steps:['Cook pasta in salted boiling water.','Fry pancetta until crispy.','Whisk eggs with cheese and pepper.','Drain pasta, reserve water.','Toss off heat with egg mix and pancetta.']},
  {id:3,title:'Veggie Buddha Bowl',desc:'Nourishing bowl with quinoa, roasted chickpeas and tahini.',img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80',time:15,cuisine:'Mediterranean',cal:420,pro:18,car:55,fat:14,veg:true,adv:5,rating:4.7,ing:['Quinoa','Chickpeas','Avocado','Cherry tomatoes','Cucumber','Tahini','Lemon','Olive oil'],steps:['Cook quinoa.','Roast chickpeas 20 min at 200°C.','Slice vegetables.','Assemble bowl.','Drizzle tahini-lemon dressing.']},
  {id:4,title:'Spicy Korean Ramen',desc:'Fiery gochujang broth with pork belly and soft-boiled egg.',img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80',time:30,cuisine:'Korean',cal:480,pro:22,car:72,fat:12,veg:false,adv:9,rating:4.8,ing:['Ramen noodles','Gochujang','Soft-boiled eggs','Pork belly','Nori','Green onion','Sesame oil','Soy sauce'],steps:['Make broth with gochujang and soy.','Cook pork belly until crispy.','Soft-boil eggs 6 min.','Cook noodles in broth.','Top with pork, eggs, nori.']},
  {id:5,title:'Classic Cheeseburger',desc:'Juicy beef patty with melted cheddar on a brioche bun.',img:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',time:20,cuisine:'American',cal:650,pro:35,car:45,fat:38,veg:false,adv:2,rating:4.6,ing:['Beef patty','Cheddar cheese','Brioche bun','Lettuce','Tomato','Onion','Pickles','Ketchup'],steps:['Season patty with salt and pepper.','Grill 3-4 min per side.','Add cheese last minute.','Toast bun lightly.','Assemble with all toppings.']},
  {id:6,title:'Butter Chicken',desc:'Velvety tomato-cream sauce with tender marinated chicken.',img:'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600&q=80',time:45,cuisine:'Indian',cal:440,pro:32,car:24,fat:22,veg:false,adv:6,rating:4.9,ing:['Chicken','Tomatoes','Heavy cream','Garam masala','Ginger','Garlic','Butter','Onion','Cashews'],steps:['Marinate chicken 30 min.','Grill until charred.','Blend sauce ingredients.','Simmer with cream.','Add chicken, simmer 10 min.']},
  {id:7,title:'Salmon Teriyaki',desc:'Pan-seared salmon with glossy teriyaki glaze.',img:'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600&q=80',time:25,cuisine:'Japanese',cal:390,pro:38,car:28,fat:14,veg:false,adv:6,rating:4.7,ing:['Salmon fillet','Soy sauce','Mirin','Sake','Brown sugar','Sesame seeds','Green onion','Ginger'],steps:['Mix teriyaki sauce.','Marinate salmon 15 min.','Sear skin-side down 4 min.','Flip and glaze.','Garnish with sesame.']},
  {id:8,title:'Avocado Toast',desc:'Crispy sourdough topped with smashed avocado and chili.',img:'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=600&q=80',time:10,cuisine:'American',cal:320,pro:12,car:36,fat:16,veg:true,adv:2,rating:4.4,ing:['Sourdough bread','Avocado','Lemon juice','Red pepper flakes','Salt','Olive oil'],steps:['Toast sourdough.','Mash avocado with lemon.','Spread on toast.','Top with chili flakes.','Add poached egg if desired.']},
  {id:9,title:'Chicken Tacos',desc:'Smoky grilled chicken in warm corn tortillas with fresh salsa.',img:'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80',time:30,cuisine:'Mexican',cal:410,pro:28,car:42,fat:15,veg:false,adv:5,rating:4.7,ing:['Chicken','Corn tortillas','Lime','Cilantro','Red onion','Salsa','Jalapeño','Cumin'],steps:['Season chicken with spices.','Grill until cooked.','Slice thinly.','Warm tortillas.','Assemble with toppings.']},
  {id:10,title:'Mushroom Risotto',desc:'Creamy arborio rice with earthy mushrooms and Parmesan.',img:'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80',time:45,cuisine:'Italian',cal:460,pro:16,car:74,fat:12,veg:true,adv:6,rating:4.8,ing:['Arborio rice','Mushrooms','White wine','Parmesan','Butter','Onion','Garlic','Vegetable broth','Thyme'],steps:['Sauté onion and garlic.','Toast rice 2 min.','Add wine, stir.','Add broth ladle by ladle.','Fold in mushrooms and Parmesan.']},
  {id:11,title:'Pad Thai',desc:'Stir-fried rice noodles with tamarind, peanuts and lime.',img:'https://images.unsplash.com/photo-1559314809-0d155014e29e?w=600&q=80',time:20,cuisine:'Thai',cal:490,pro:24,car:65,fat:16,veg:false,adv:7,rating:4.7,ing:['Rice noodles','Shrimp','Eggs','Bean sprouts','Green onion','Tamarind paste','Fish sauce','Peanuts'],steps:['Soak noodles 30 min.','Stir-fry protein.','Push aside, scramble eggs.','Add noodles and sauce.','Top with peanuts and lime.']},
  {id:12,title:'Greek Salad',desc:'Classic village salad with feta, olives and oregano.',img:'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=600&q=80',time:10,cuisine:'Mediterranean',cal:280,pro:10,car:18,fat:20,veg:true,adv:3,rating:4.5,ing:['Cucumber','Tomatoes','Red onion','Kalamata olives','Feta cheese','Olive oil','Oregano','Lemon'],steps:['Chop cucumber and tomatoes.','Slice red onion.','Combine vegetables.','Crumble feta on top.','Dress with olive oil and oregano.']},
  {id:13,title:'French Omelette',desc:'Delicate fold with chives and melted Gruyère.',img:'https://images.unsplash.com/photo-1510693206972-df098062cb71?w=600&q=80',time:10,cuisine:'French',cal:290,pro:18,car:4,fat:22,veg:true,adv:4,rating:4.6,ing:['3 Eggs','Butter','Chives','Salt','Pepper','Gruyère cheese'],steps:['Beat eggs.','Melt butter low heat.','Stir gently.','Add cheese.','Fold and serve.']},
  {id:14,title:'Falafel Wrap',desc:'Crispy falafel with hummus, tahini and fresh herbs.',img:'https://images.unsplash.com/photo-1540713434306-58505cf1b6fc?w=600&q=80',time:35,cuisine:'Middle Eastern',cal:380,pro:16,car:58,fat:12,veg:true,adv:7,rating:4.6,ing:['Chickpeas','Parsley','Cumin','Coriander','Garlic','Pita bread','Hummus','Tomato','Cucumber'],steps:['Blend chickpeas with herbs.','Shape and fry.','Warm pita.','Assemble with hummus.','Top with vegetables.']},
  {id:15,title:'Fluffy Pancakes',desc:'Cloud-like stacks drizzled with warm maple syrup.',img:'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',time:25,cuisine:'American',cal:360,pro:10,car:58,fat:12,veg:true,adv:1,rating:4.8,ing:['Flour','Eggs','Milk','Butter','Sugar','Baking powder','Vanilla','Maple syrup'],steps:['Mix dry ingredients.','Whisk wet.','Combine gently.','Cook on buttered griddle.','Serve with maple syrup.']},
  {id:16,title:'Mango Sticky Rice',desc:'Thai dessert with glutinous rice and sweet coconut milk.',img:'https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=600&q=80',time:40,cuisine:'Thai',cal:410,pro:6,car:82,fat:8,veg:true,adv:6,rating:4.7,ing:['Glutinous rice','Mango','Coconut milk','Sugar','Salt','Sesame seeds'],steps:['Soak rice 4 hrs.','Steam 20 min.','Heat coconut milk with sugar.','Mix into hot rice.','Serve with mango.']},
  {id:17,title:'Beef Stir-fry',desc:'Tender beef strips with broccoli in savory oyster sauce.',img:'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80',time:20,cuisine:'Chinese',cal:430,pro:30,car:28,fat:20,veg:false,adv:5,rating:4.6,ing:['Beef strips','Broccoli','Soy sauce','Oyster sauce','Garlic','Ginger','Cornstarch','Sesame oil'],steps:['Marinate beef.','Blanch broccoli.','Stir-fry beef high heat.','Add broccoli and sauce.','Finish with sesame oil.']},
  {id:18,title:'Caesar Salad',desc:'Crunchy romaine with anchovy dressing and croutons.',img:'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=600&q=80',time:15,cuisine:'American',cal:310,pro:14,car:20,fat:20,veg:true,adv:2,rating:4.5,ing:['Romaine lettuce','Parmesan','Croutons','Caesar dressing','Lemon','Anchovies','Garlic'],steps:['Tear romaine.','Make dressing.','Toss with dressing.','Add croutons.','Top with Parmesan.']},
  {id:19,title:'Sushi Platter',desc:'Chef-style nigiri and maki rolls with wasabi and pickled ginger.',img:'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&q=80',time:60,cuisine:'Japanese',cal:340,pro:24,car:52,fat:6,veg:false,adv:9,rating:4.9,ing:['Sushi rice','Nori','Salmon','Tuna','Avocado','Cucumber','Wasabi','Soy sauce','Pickled ginger'],steps:['Cook sushi rice with vinegar.','Lay nori on bamboo mat.','Spread rice, add fillings.','Roll tightly and slice.','Serve with soy sauce.']},
  {id:20,title:'Shakshuka',desc:'Poached eggs in spiced tomato and pepper sauce.',img:'https://images.unsplash.com/photo-1590412200988-a436970781fa?w=600&q=80',time:25,cuisine:'Middle Eastern',cal:290,pro:16,car:22,fat:14,veg:true,adv:7,rating:4.8,ing:['Eggs','Tomatoes','Bell peppers','Onion','Garlic','Cumin','Paprika','Chili flakes','Cilantro','Feta'],steps:['Sauté onion, peppers, garlic.','Add tomatoes and spices.','Simmer 10 min.','Make wells, crack in eggs.','Cover and cook until set.']},
  {id:21,title:'Beef Tacos al Pastor',desc:'Marinated beef with pineapple and achiote on corn tortillas.',img:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80',time:40,cuisine:'Mexican',cal:490,pro:30,car:48,fat:20,veg:false,adv:8,rating:4.7,ing:['Beef','Pineapple','Achiote paste','Corn tortillas','Onion','Cilantro','Lime','Chili'],steps:['Marinate beef in achiote.','Grill over high heat.','Slice thin.','Warm tortillas.','Top with pineapple, onion, cilantro.']},
  {id:22,title:'Tiramisu',desc:'Classic Italian dessert with espresso-soaked ladyfingers.',img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&q=80',time:30,cuisine:'Italian',cal:420,pro:8,car:48,fat:20,veg:true,adv:5,rating:4.9,ing:['Ladyfingers','Mascarpone','Eggs','Sugar','Espresso','Rum','Cocoa powder'],steps:['Whip egg yolks with sugar.','Fold in mascarpone.','Dip ladyfingers in espresso.','Layer cream and ladyfingers.','Dust with cocoa and chill.']},
  {id:23,title:'Bibimbap',desc:'Korean rice bowl topped with sautéed vegetables and gochujang.',img:'https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=600&q=80',time:35,cuisine:'Korean',cal:450,pro:20,car:68,fat:10,veg:true,adv:8,rating:4.7,ing:['Steamed rice','Spinach','Carrots','Zucchini','Mushrooms','Fried egg','Gochujang','Sesame oil','Soy sauce'],steps:['Sauté vegetables separately.','Season each with soy and sesame.','Place rice in bowl.','Arrange vegetables on top.','Add fried egg and gochujang.']},
  {id:24,title:'Tom Yum Soup',desc:'Hot-sour Thai soup with lemongrass, shrimp and mushrooms.',img:'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80',time:25,cuisine:'Thai',cal:210,pro:18,car:14,fat:6,veg:false,adv:9,rating:4.8,ing:['Shrimp','Lemongrass','Kaffir lime leaves','Galangal','Thai chili','Fish sauce','Lime juice','Mushrooms','Tomatoes'],steps:['Boil lemongrass and galangal.','Add mushrooms and tomatoes.','Add shrimp.','Season with fish sauce and lime.','Garnish with cilantro.']},
  {id:25,title:'Margherita Pizza',desc:'Neapolitan pizza with San Marzano tomatoes and fresh mozzarella.',img:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80',time:30,cuisine:'Italian',cal:480,pro:20,car:62,fat:16,veg:true,adv:3,rating:4.8,ing:['Pizza dough','San Marzano tomatoes','Fresh mozzarella','Basil','Olive oil','Salt','Garlic'],steps:['Stretch dough thin.','Spread tomato sauce.','Add torn mozzarella.','Bake at 260°C 8-10 min.','Top with fresh basil.']},
  {id:26,title:'Palak Paneer',desc:'Cottage cheese cubes in a velvety spiced spinach gravy.',img:'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80',time:35,cuisine:'Indian',cal:380,pro:22,car:18,fat:22,veg:true,adv:6,rating:4.7,ing:['Paneer','Spinach','Onion','Tomatoes','Cream','Garlic','Ginger','Garam masala','Cumin','Coriander'],steps:['Blanch spinach, blend smooth.','Sauté onion, garlic, ginger.','Add tomatoes and spices.','Add spinach purée and cream.','Fold in paneer cubes.']},
  {id:27,title:'Beef Bourguignon',desc:'Slow-braised French stew with red wine, mushrooms and pearl onions.',img:'https://images.unsplash.com/photo-1605888969521-2d4b8a62a7a5?w=600&q=80',time:120,cuisine:'French',cal:580,pro:40,car:20,fat:30,veg:false,adv:7,rating:4.9,ing:['Beef chuck','Red wine','Mushrooms','Pearl onions','Carrots','Thyme','Bay leaves','Bacon lardons','Beef stock'],steps:['Brown beef in batches.','Sauté lardons and vegetables.','Deglaze with red wine.','Add stock and herbs.','Braise 2 hours.']},
  {id:28,title:'Prawn Curry',desc:'Fragrant coconut milk curry with juicy king prawns.',img:'https://images.unsplash.com/photo-1631292784640-2b24be784d5d?w=600&q=80',time:30,cuisine:'Indian',cal:360,pro:28,car:16,fat:18,veg:false,adv:7,rating:4.7,ing:['King prawns','Coconut milk','Onion','Tomatoes','Curry paste','Garlic','Ginger','Coriander','Lime'],steps:['Sauté onion, garlic, ginger.','Add curry paste and fry.','Add tomatoes and coconut milk.','Simmer 10 min.','Add prawns, cook 4 min.']},
  {id:29,title:'Croissant',desc:'Buttery, flaky French pastry — layers of laminated dough.',img:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80',time:90,cuisine:'French',cal:350,pro:8,car:38,fat:18,veg:true,adv:5,rating:4.8,ing:['Flour','Butter','Milk','Yeast','Sugar','Salt','Egg for wash'],steps:['Make dough and rest overnight.','Laminate with butter 3x.','Shape into crescents.','Proof 2 hours.','Egg wash and bake at 200°C.']},
  {id:30,title:'Jerk Chicken',desc:'Smoky Jamaican chicken marinated in scotch bonnet and allspice.',img:'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600&q=80',time:50,cuisine:'American',cal:420,pro:38,car:8,fat:22,veg:false,adv:9,rating:4.8,ing:['Chicken thighs','Scotch bonnet','Allspice','Thyme','Garlic','Ginger','Soy sauce','Brown sugar','Lime'],steps:['Blend jerk marinade.','Marinate chicken 4+ hrs.','Grill on medium-high.','Baste with remaining marinade.','Rest and serve with rice.']},
  {id:31,title:'Miso Ramen',desc:'Rich Japanese noodle soup with miso broth and chashu pork.',img:'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80',time:45,cuisine:'Japanese',cal:520,pro:28,car:58,fat:18,veg:false,adv:8,rating:4.9,ing:['Ramen noodles','Miso paste','Chashu pork','Soft-boiled egg','Nori','Corn','Butter','Green onion','Sesame'],steps:['Simmer pork in soy, mirin, sake.','Make miso broth.','Cook noodles.','Assemble bowls.','Top with all garnishes.']},
  {id:32,title:'Chicken Tikka Masala',desc:'Chargrilled chicken in aromatic orange tikka sauce.',img:'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&q=80',time:50,cuisine:'Indian',cal:460,pro:36,car:22,fat:24,veg:false,adv:6,rating:4.9,ing:['Chicken','Yogurt','Tikka paste','Cream','Tomatoes','Onion','Garlic','Ginger','Garam masala','Coriander'],steps:['Marinate chicken in yogurt and tikka paste.','Grill until charred.','Make sauce with onion and tomatoes.','Add cream and chicken.','Simmer and garnish with coriander.']},
  {id:33,title:'Lobster Bisque',desc:'Velvety French soup with fresh lobster and cognac.',img:'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&q=80',time:60,cuisine:'French',cal:380,pro:20,car:14,fat:24,veg:false,adv:10,rating:4.9,ing:['Lobster','Butter','Cream','Cognac','Onion','Celery','Carrot','Tomato paste','Tarragon','Brandy'],steps:['Sauté lobster shells.','Add mirepoix and tomato paste.','Deglaze with cognac.','Add cream and simmer.','Strain and add lobster meat.']},
  {id:34,title:'Spring Rolls',desc:'Crispy Vietnamese rolls with pork, shrimp and glass noodles.',img:'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=600&q=80',time:35,cuisine:'Asian',cal:280,pro:16,car:32,fat:10,veg:false,adv:6,rating:4.6,ing:['Rice paper','Pork mince','Shrimp','Glass noodles','Carrot','Mushrooms','Fish sauce','Garlic','Egg'],steps:['Soak noodles, chop fillings.','Mix filling with seasoning.','Wrap in rice paper.','Fry until golden crisp.','Serve with sweet chili sauce.']},
  {id:35,title:'Beef Tacos',desc:'Classic seasoned ground beef tacos with all the toppings.',img:'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&q=80',time:20,cuisine:'Mexican',cal:430,pro:26,car:40,fat:18,veg:false,adv:4,rating:4.6,ing:['Ground beef','Taco seasoning','Corn tortillas','Lettuce','Tomato','Cheese','Sour cream','Salsa','Jalapeño'],steps:['Brown beef with seasoning.','Warm tortillas.','Assemble with all toppings.','Squeeze lime over.','Serve immediately.']},
  {id:36,title:'Vegetable Curry',desc:'Hearty mixed vegetable curry in spiced coconut sauce.',img:'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80',time:35,cuisine:'Indian',cal:320,pro:10,car:42,fat:14,veg:true,adv:5,rating:4.5,ing:['Chickpeas','Potatoes','Spinach','Tomatoes','Coconut milk','Onion','Curry powder','Garlic','Ginger','Coriander'],steps:['Sauté onion, garlic, ginger.','Add curry powder.','Add vegetables and tomatoes.','Pour coconut milk.','Simmer until tender.']},
  {id:37,title:'Spaghetti Bolognese',desc:'Slow-cooked Italian meat ragu on al dente spaghetti.',img:'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=600&q=80',time:60,cuisine:'Italian',cal:540,pro:30,car:72,fat:16,veg:false,adv:3,rating:4.8,ing:['Spaghetti','Ground beef','Ground pork','Tomatoes','Onion','Carrot','Celery','Red wine','Milk','Parmesan'],steps:['Sauté mirepoix.','Brown meat.','Add wine, let evaporate.','Add tomatoes and milk.','Simmer 1 hour.']},
  {id:38,title:'Duck Confit',desc:'French slow-cooked duck leg with crispy skin and herbs.',img:'https://images.unsplash.com/photo-1567982047351-76b6f93e38ee?w=600&q=80',time:180,cuisine:'French',cal:620,pro:44,car:4,fat:40,veg:false,adv:9,rating:4.9,ing:['Duck legs','Duck fat','Garlic','Thyme','Bay leaf','Salt','Black pepper'],steps:['Cure duck in salt and herbs overnight.','Rinse and dry.','Submerge in duck fat.','Cook at 140°C for 3 hours.','Crisp skin in hot pan.']},
  {id:39,title:'Acai Bowl',desc:'Thick acai base topped with granola, fruits and honey.',img:'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&q=80',time:10,cuisine:'American',cal:380,pro:8,car:68,fat:10,veg:true,adv:4,rating:4.6,ing:['Acai powder','Banana','Mixed berries','Granola','Honey','Almond milk','Chia seeds','Coconut flakes','Mango'],steps:['Blend acai, banana, berries with almond milk.','Pour into bowl.','Top with granola and fruits.','Drizzle with honey.','Sprinkle chia seeds.']},
  {id:40,title:'Beef Bulgogi',desc:'Sweet-savory Korean BBQ beef with sesame and pear marinade.',img:'https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=600&q=80',time:30,cuisine:'Korean',cal:410,pro:32,car:24,fat:20,veg:false,adv:7,rating:4.8,ing:['Beef sirloin','Pear','Soy sauce','Sesame oil','Garlic','Ginger','Sugar','Green onion','Sesame seeds'],steps:['Slice beef thin.','Blend pear marinade.','Marinate 30 min.','Grill or pan-fry.','Serve over rice with sesame.']},
  {id:41,title:'Caprese Salad',desc:'Ripe tomatoes, fresh mozzarella and basil with balsamic glaze.',img:'https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?w=600&q=80',time:10,cuisine:'Italian',cal:260,pro:12,car:10,fat:18,veg:true,adv:2,rating:4.7,ing:['Heirloom tomatoes','Fresh mozzarella','Fresh basil','Olive oil','Balsamic glaze','Salt','Black pepper'],steps:['Slice tomatoes and mozzarella.','Layer alternating on plate.','Tuck in basil leaves.','Drizzle olive oil and balsamic.','Season and serve.']},
  {id:42,title:'Wonton Soup',desc:'Delicate pork wontons in a fragrant ginger-scallion broth.',img:'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80',time:40,cuisine:'Chinese',cal:280,pro:18,car:30,fat:8,veg:false,adv:6,rating:4.7,ing:['Wonton wrappers','Pork mince','Shrimp','Ginger','Soy sauce','Sesame oil','Green onion','Chicken stock','Bok choy'],steps:['Mix pork and shrimp filling.','Fold wontons.','Simmer broth with ginger.','Cook wontons 4 min.','Serve with bok choy.']},
  {id:43,title:'Lamb Kofta',desc:'Spiced ground lamb skewers with mint yogurt dip.',img:'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80',time:30,cuisine:'Middle Eastern',cal:390,pro:28,car:8,fat:26,veg:false,adv:7,rating:4.7,ing:['Ground lamb','Onion','Garlic','Cumin','Coriander','Cinnamon','Parsley','Yogurt','Mint','Lemon'],steps:['Mix lamb with spices and herbs.','Shape onto skewers.','Grill 8-10 min turning.','Make mint yogurt dip.','Serve with flatbread.']},
  {id:44,title:'Eggs Benedict',desc:'Poached eggs on English muffin with silky hollandaise.',img:'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=600&q=80',time:25,cuisine:'American',cal:420,pro:20,car:28,fat:26,veg:false,adv:5,rating:4.8,ing:['Eggs','English muffins','Canadian bacon','Butter','Egg yolks','Lemon juice','White wine vinegar','Chives'],steps:['Make hollandaise with yolks and butter.','Toast muffins.','Crisp Canadian bacon.','Poach eggs 3 min.','Assemble and top with hollandaise.']},
  {id:45,title:'Gazpacho',desc:'Chilled Spanish tomato soup — refreshing and vibrant.',img:'https://images.unsplash.com/photo-1576021182211-9ea8dced3690?w=600&q=80',time:15,cuisine:'Mediterranean',cal:120,pro:4,car:18,fat:4,veg:true,adv:6,rating:4.5,ing:['Tomatoes','Cucumber','Red pepper','Red onion','Garlic','Olive oil','Sherry vinegar','Bread','Salt'],steps:['Roughly chop all vegetables.','Blend with bread and olive oil.','Add vinegar and season.','Chill 2 hours.','Serve cold with garnish.']},
  {id:46,title:'Katsu Curry',desc:'Japanese-style breaded chicken with rich curry sauce and rice.',img:'https://images.unsplash.com/photo-1546069901-d5bfd2cbfb1f?w=600&q=80',time:40,cuisine:'Japanese',cal:580,pro:32,car:68,fat:18,veg:false,adv:5,rating:4.8,ing:['Chicken breast','Panko breadcrumbs','Eggs','Flour','Japanese curry roux','Onion','Carrot','Potato','Rice'],steps:['Pound chicken thin.','Bread with flour, egg, panko.','Deep fry until golden.','Make curry sauce.','Serve sliced over rice.']},
  {id:47,title:'Açorda Alentejana',desc:'Portuguese bread soup with poached eggs and cilantro.',img:'https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&q=80',time:20,cuisine:'Mediterranean',cal:290,pro:12,car:36,fat:10,veg:true,adv:7,rating:4.4,ing:['Rustic bread','Eggs','Garlic','Cilantro','Olive oil','Vegetable stock','Salt'],steps:['Blend garlic and cilantro with oil.','Bring stock to boil.','Add bread and herb paste.','Poach eggs directly in soup.','Serve immediately.']},
  {id:48,title:'Char Siu Pork',desc:'Cantonese BBQ pork with caramelised honey glaze.',img:'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=600&q=80',time:60,cuisine:'Chinese',cal:440,pro:34,car:30,fat:18,veg:false,adv:7,rating:4.8,ing:['Pork shoulder','Hoisin sauce','Soy sauce','Honey','Shaoxing wine','Five spice','Garlic','Red food coloring (optional)'],steps:['Mix marinade.','Marinate pork overnight.','Roast at 200°C 25 min.','Glaze with honey every 10 min.','Rest and slice.']},
  {id:49,title:'Crème Brûlée',desc:'Classic French custard with caramelised sugar crust.',img:'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=600&q=80',time:50,cuisine:'French',cal:380,pro:6,car:30,fat:24,veg:true,adv:6,rating:4.9,ing:['Cream','Egg yolks','Sugar','Vanilla bean'],steps:['Heat cream with vanilla.','Whisk yolks and sugar.','Combine and strain.','Bake in bain-marie 35 min.','Chill then brûlée sugar top.']},
  {id:50,title:'Gado-Gado',desc:'Indonesian salad with peanut sauce, tofu and vegetables.',img:'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=600&q=80',time:25,cuisine:'Asian',cal:380,pro:16,car:38,fat:18,veg:true,adv:8,rating:4.6,ing:['Tofu','Bean sprouts','Boiled egg','Cabbage','Potatoes','Peanut butter','Coconut milk','Lime','Chili','Lemongrass'],steps:['Fry tofu until crispy.','Blanch vegetables.','Make peanut sauce.','Arrange on platter.','Pour sauce over and serve.']},
  {id:51,title:'Lobster Roll',desc:'New England-style with cold lobster in buttery brioche.',img:'https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80',time:25,cuisine:'American',cal:490,pro:28,car:38,fat:22,veg:false,adv:8,rating:4.9,ing:['Lobster meat','Brioche hot dog bun','Mayonnaise','Lemon','Celery','Chives','Butter','Salt'],steps:['Cook and chill lobster.','Mix with mayo, lemon, celery.','Butter and toast bun.','Fill with lobster salad.','Garnish with chives.']},
  {id:52,title:'Birria Tacos',desc:'Mexican braised beef tacos dipped in rich consommé.',img:'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=600&q=80',time:180,cuisine:'Mexican',cal:520,pro:36,car:42,fat:24,veg:false,adv:9,rating:4.9,ing:['Beef chuck','Dried chilies','Tomatoes','Onion','Garlic','Cumin','Cinnamon','Corn tortillas','Oaxacan cheese','Cilantro'],steps:['Toast and rehydrate dried chilies.','Blend chili sauce.','Braise beef 3 hours.','Dip tortillas in broth, fry.','Fill with beef and cheese.']},
  {id:53,title:'Souvlaki',desc:'Greek grilled pork skewers with tzatziki and warm pita.',img:'https://images.unsplash.com/photo-1599487489088-bfc25640b5bf?w=600&q=80',time:30,cuisine:'Mediterranean',cal:410,pro:32,car:28,fat:18,veg:false,adv:5,rating:4.7,ing:['Pork shoulder','Lemon','Garlic','Oregano','Olive oil','Pita bread','Cucumber','Yogurt','Mint'],steps:['Cube pork, marinate in lemon and herbs.','Skewer and grill 10 min.','Make tzatziki.','Warm pita.','Serve together.']},
];

// ══════════════════════════════════════════════
// STATE
// ══════════════════════════════════════════════
let qa={t:30,a:5,cu:[],di:[],me:''};
let favs=JSON.parse(localStorage.getItem('fc_favs')||'[]');
let pantry=JSON.parse(localStorage.getItem('fc_pantry')||'[]');
let plan=JSON.parse(localStorage.getItem('fc_plan')||'{}');
let chatOpen=false,draggedR=null;
const DAYS=['MON','TUE','WED','THU','FRI','SAT','SUN'];
const ROWS=['BREAKFAST','LUNCH','DINNER'];
const DEF_INGS=['Eggs','Milk','Butter','Flour','Sugar','Salt','Pepper','Olive Oil','Garlic','Onions','Tomatoes','Potatoes','Chicken','Rice','Pasta','Cheese','Bread','Lemon','Bell Peppers','Spinach','Carrots','Beef','Chickpeas','Soy Sauce','Sesame Oil','Ginger','Cream','Coconut Milk','Chili'];

// ══════════════════════════════════════════════
// WEATHER — Free OpenWeatherMap API (No API Key Required for Demo)
// ══════════════════════════════════════════════

async function getWx() {
  const wxBtn = document.getElementById('wx-nav');
  if (!wxBtn) return;
  
  wxBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
  
  try {
    // Try to get user's location
    const position = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject);
    });
    
    const { latitude, longitude } = position.coords;
    
    // Use free weather API (no API key needed for this demo endpoint)
    // Note: This is a demo endpoint — replace with your own API key for production
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    
    const data = await response.json();
    
    if (data.current_weather) {
      const temp = Math.round(data.current_weather.temperature);
      const weatherCode = data.current_weather.weathercode;
      
      // Map weather codes to conditions
      const conditions = {
        0: '☀️ Clear sky',
        1: '🌤️ Mainly clear',
        2: '⛅ Partly cloudy',
        3: '☁️ Overcast',
        45: '🌫️ Foggy',
        48: '🌫️ Foggy',
        51: '🌧️ Light drizzle',
        53: '🌧️ Moderate drizzle',
        55: '🌧️ Dense drizzle',
        61: '🌧️ Light rain',
        63: '🌧️ Moderate rain',
        65: '🌧️ Heavy rain',
        71: '❄️ Light snow',
        73: '❄️ Moderate snow',
        75: '❄️ Heavy snow',
        80: '🌧️ Rain showers',
        81: '🌧️ Heavy rain showers',
        82: '⛈️ Violent rain showers',
        95: '⛈️ Thunderstorm',
        96: '⛈️ Thunderstorm with hail',
        99: '⛈️ Thunderstorm with heavy hail'
      };
      
      const condition = conditions[weatherCode] || '🌡️ Weather';
      
      // Reverse geocode city name (using free API)
      let city = '';
      try {
        const geoRes = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&timezone=auto&current_weather=true`
        );
        const geoData = await geoRes.json();
        // Get timezone to approximate city
        if (geoData.timezone) {
          city = geoData.timezone.split('/').pop().replace('_', ' ');
        }
      } catch {
        city = 'Your location';
      }
      
      wxBtn.innerHTML = `${condition} ${temp}°C · ${city}`;
      
      // Show weather recommendation in results
      const banner = document.getElementById('wx-banner');
      const rec = document.getElementById('wx-rec');
      
      // Recipe recommendations based on weather
      let suggestion = '';
      const isRain = weatherCode >= 51 && weatherCode <= 65 || weatherCode >= 80;
      const isSnow = weatherCode >= 71 && weatherCode <= 77;
      const isHot = temp > 28;
      const isCold = temp < 5;
      
      if (isRain) {
        suggestion = `☔ It's rainy — perfect for a comforting soup like Tom Yum or a hearty stew!`;
      } else if (isSnow || isCold) {
        suggestion = `❄️ Cold outside! Warm up with something cozy like Butter Chicken or Beef Bourguignon.`;
      } else if (isHot) {
        suggestion = `☀️ It's hot! Try a refreshing Gazpacho, Greek Salad, or Acai Bowl to cool down.`;
      } else if (weatherCode <= 1) {
        suggestion = `🌞 Beautiful sunshine! Great for a picnic — make Souvlaki or a fresh Caprese Salad!`;
      } else {
        suggestion = `🌿 ${temp}°C — perfect weather for cooking something delicious! Try a Thai Basil Stir-fry.`;
      }
      
      if (banner && rec) {
        banner.style.display = 'flex';
        rec.textContent = suggestion;
      }
      
      showToast(`🌤️ ${temp}°C · ${condition}`);
    } else {
      wxBtn.innerHTML = '🌤️ Weather unavailable';
    }
  } catch (err) {
    console.warn('Weather error:', err);
    wxBtn.innerHTML = '📍 Enable location';
    
    // Show fallback suggestion
    const banner = document.getElementById('wx-banner');
    if (banner) {
      banner.style.display = 'flex';
      document.getElementById('wx-rec').textContent = '🌍 Enable location for weather-based recipe suggestions, or click here to try again!';
    }
  }
}

// ── Auto-Weather on load ──
setTimeout(() => {
  if (navigator.geolocation) {
    // Try once, if fails user can click to retry
    getWx().catch(() => {});
  }
}, 3000);

// ══════════════════════════════════════════════
// QUIZ
// ══════════════════════════════════════════════
function setT(v){qa.t=+v;document.getElementById('tval').innerHTML=`${v>=120?'2+':v} <small>${v>=120?'hours':'mins'}</small>`}
function setA(v){qa.a=+v;const L=['','😴 Boring','😊 Safe','🙂 Mild','😎 Moderate','🤩 Balanced','🌶️ Spicy','🔥 Bold','🌍 Exotic','🤯 Wild','💥 Insane'];document.getElementById('aval').innerHTML=`${v} <small>— ${L[v]}</small>`}
function togC(el){el.classList.toggle('on');const c=el.dataset.c;qa.cu=qa.cu.includes(c)?qa.cu.filter(x=>x!==c):[...qa.cu,c]}
function togD(el){el.classList.toggle('on');const d=el.dataset.d;qa.di=qa.di.includes(d)?qa.di.filter(x=>x!==d):[...qa.di,d]}
function togM(el){document.querySelectorAll('.mb').forEach(b=>b.classList.remove('on'));el.classList.add('on');qa.me=el.dataset.m}

function doQuiz(){
  const btn=document.getElementById('quiz-btn');
  btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Finding your perfect meal…';
  btn.disabled=true;
  goPg('results');
  document.getElementById('results-grid').innerHTML='<div class="loading"><span class="loading-icon">🧭</span><p>Curating your personal menu…</p></div>';
  document.getElementById('filter-bar').innerHTML='';
  setTimeout(()=>{
    let res=[...RDB].filter(r=>r.time<=qa.t+5);
    if(qa.di.includes('vegetarian')||qa.di.includes('vegan'))res=res.filter(r=>r.veg);
    res.sort((a,b)=>Math.abs(a.adv-qa.a)-Math.abs(b.adv-qa.a));
    if(qa.cu.length){const cm=res.filter(r=>qa.cu.includes(r.cuisine));const ot=res.filter(r=>!qa.cu.includes(r.cuisine));res=[...cm,...ot]}
    renderResults(res.slice(0,16));
    btn.innerHTML='<i class="fas fa-compass"></i> FIND MY PERFECT MEAL';btn.disabled=false;
  },1600);
}

function pmatch(r){
  const ck=pantry.filter(p=>p.c).map(p=>p.n.toLowerCase());
  if(!ck.length)return 0;
  return Math.round(r.ing.filter(i=>ck.some(p=>i.toLowerCase().includes(p))).length/r.ing.length*100);
}
function whyT(r){
  if(r.time<=qa.t)return `⏱️ Ready in ${r.time} mins — fits your limit`;
  if(Math.abs(r.adv-qa.a)<=1)return `🎢 Perfect adventure match (${r.adv}/10)`;
  if(qa.cu.includes(r.cuisine))return `🍽️ ${r.cuisine} cuisine — your craving!`;
  const p=pmatch(r);if(p>60)return `🥦 ${p}% of ingredients in your pantry!`;
  return '✨ Great pick for your profile';
}

function renderResults(list){
  document.getElementById('results-sub').textContent=`${list.length} recipes perfectly matched to you`;
  const cuisines=[...new Set(list.map(r=>r.cuisine))];
  document.getElementById('filter-bar').innerHTML=`<div class="ftag on" onclick="filterResults(null,this)">All (${list.length})</div>`+cuisines.map(c=>`<div class="ftag" onclick="filterResults('${c}',this)">${c} (${list.filter(r=>r.cuisine===c).length})</div>`).join('');
  window._allResults=list;
  renderGrid(list);
}
function filterResults(cuisine,el){
  document.querySelectorAll('.ftag').forEach(t=>t.classList.remove('on'));el.classList.add('on');
  renderGrid(cuisine?window._allResults.filter(r=>r.cuisine===cuisine):window._allResults);
}
function renderGrid(list,containerId='results-grid'){
  const isFav=id=>favs.some(f=>f.id===id);
  document.getElementById(containerId).innerHTML=list.map((r,i)=>`
    <div class="rcard" style="animation-delay:${i*.05}s" onclick="openMod(${r.id})">
      <div class="rc-imgwrap">
        <img class="rc-img" src="${r.img}" alt="${r.title}" loading="lazy">
        <div class="rc-badges">
          <span class="badge badge-time"><i class="fas fa-clock"></i> ${r.time}m</span>
          ${r.veg?'<span class="badge badge-veg">Vegetarian</span>':''}
          ${r.adv>=9?'<span class="badge badge-hot">🌶️ Hot</span>':''}
          ${pmatch(r)>60?`<span class="badge badge-pantry">🥦 ${pmatch(r)}%</span>`:''}
        </div>
        <button class="rc-fav ${isFav(r.id)?'active':''}" onclick="event.stopPropagation();togFav(${r.id},this)">${isFav(r.id)?'❤️':'🤍'}</button>
        <div class="rc-rating">★ ${r.rating}</div>
      </div>
      <div class="rc-body">
        <div class="rc-cuisine">${r.cuisine}</div>
        <div class="rc-title">${r.title}</div>
        <div class="rc-desc">${r.desc}</div>
        <div class="rc-meta">
          <span><i class="fas fa-fire"></i>${r.cal} cal</span>
          <span><i class="fas fa-dumbbell"></i>${r.pro}g protein</span>
          <span><i class="fas fa-users"></i>Serves 2-4</span>
        </div>
        ${containerId==='results-grid'?`<div class="why-box">💡 ${whyT(r)}</div>`:''}
        <div class="rc-actions">
          <button class="rc-btn ${isFav(r.id)?'saved':''}" onclick="event.stopPropagation();togFav(${r.id},this)">${isFav(r.id)?'❤️ Saved':'🤍 Save'}</button>
          <button class="rc-btn" onclick="event.stopPropagation();openMod(${r.id})">📋 Details</button>
        </div>
      </div>
    </div>`).join('');
}

// ══════════════════════════════════════════════
// FAVORITES
// ══════════════════════════════════════════════
function togFav(id,btn){
  const r=RDB.find(x=>x.id===id);if(!r)return;
  const i=favs.findIndex(f=>f.id===id);
  if(i>-1){
    favs.splice(i,1);
    document.querySelectorAll(`[onclick*="togFav(${id}"]`).forEach(b=>{b.textContent='🤍 Save';b.classList.remove('saved','active')});
    showToast('Removed from saved');
  } else {
    favs.push(r);
    document.querySelectorAll(`[onclick*="togFav(${id}"]`).forEach(b=>{b.textContent='❤️ Saved';b.classList.add('saved')});
    document.querySelectorAll(`.rc-fav`).forEach(b=>{if(b.onclick?.toString().includes(id))b.classList.add('active')});
    showToast('❤️ Saved to collection!');
  }
  localStorage.setItem('fc_favs',JSON.stringify(favs));
  buildDragPool();
}
function renderFavs(){
  const c=document.getElementById('fav-grid');
  if(!favs.length){c.innerHTML='<div class="empty"><div class="empty-icon">❤</div><p>Your collection is empty — discover some recipes first!</p></div>';return}
  renderGrid(favs,'fav-grid');
}

// ══════════════════════════════════════════════
// HOME
// ══════════════════════════════════════════════
function renderHome(){
  const featured=RDB.filter(r=>r.rating>=4.8).slice(0,6);
  renderGrid(featured,'home-featured');
}

// ══════════════════════════════════════════════
// PANTRY
// ══════════════════════════════════════════════
function initPantry(){
  if(!pantry.length){pantry=DEF_INGS.map(n=>({n,c:false}));localStorage.setItem('fc_pantry',JSON.stringify(pantry))}
  renderPantry();
}
function renderPantry(){
  document.getElementById('ing-grid').innerHTML=pantry.map((p,i)=>`
    <div class="ii ${p.c?'ck':''}" onclick="togPan(${i})">
      <div class="ich">${p.c?'✓':''}</div><span>${p.n}</span>
    </div>`).join('');
  const ck=pantry.filter(p=>p.c).length;
  document.getElementById('pant-stats').innerHTML=`
    <div class="stat-box"><div class="sval">${pantry.length}</div><div class="slbl">Total Items</div></div>
    <div class="stat-box"><div class="sval" style="color:var(--sage)">${ck}</div><div class="slbl">In Stock</div></div>
    <div class="stat-box"><div class="sval" style="color:var(--ember)">${pantry.length-ck}</div><div class="slbl">To Buy</div></div>
    <div class="stat-box"><div class="sval">${Math.round(ck/pantry.length*100)||0}%</div><div class="slbl">Stocked</div></div>`;
  const sug=RDB.map(r=>({r,m:getPM(r)})).filter(x=>x.m>55).sort((a,b)=>b.m-a.m).slice(0,5);
  document.getElementById('can-make').innerHTML=sug.length?sug.map(x=>`
    <div class="cm-item" onclick="openMod(${x.r.id})">
      <img src="${x.r.img}" alt="${x.r.title}">
      <div class="cm-info"><strong>${x.r.title}</strong><span>🥦 ${x.m}% ingredients ready</span></div>
      <div class="cm-pct">${x.m}%</div>
    </div>`).join(''):'<p style="font-size:12px;color:var(--ink2);font-style:italic">Check off pantry items to see suggestions!</p>';
}
function getPM(r){
  const ck=pantry.filter(p=>p.c).map(p=>p.n.toLowerCase());
  if(!ck.length)return 0;
  return Math.round(r.ing.filter(i=>ck.some(p=>i.toLowerCase().includes(p))).length/r.ing.length*100);
}
function togPan(i){pantry[i].c=!pantry[i].c;localStorage.setItem('fc_pantry',JSON.stringify(pantry));renderPantry()}
function addIng(){
  const v=document.getElementById('custom-ing').value.trim();if(!v)return;
  pantry.push({n:v,c:true});localStorage.setItem('fc_pantry',JSON.stringify(pantry));
  document.getElementById('custom-ing').value='';renderPantry();showToast('✅ Added to pantry: '+v);
}

// ══════════════════════════════════════════════
// MEAL PLANNER — IMAGE BASED
// ══════════════════════════════════════════════
function buildWeekGrid(){
  const g=document.getElementById('week-grid');
  let h='<div class="wk-head"></div>';
  DAYS.forEach(d=>h+=`<div class="wk-head">${d}</div>`);
  ROWS.forEach(row=>{
    h+=`<div class="wk-label">${row}</div>`;
    DAYS.forEach(day=>{
      const key=`${day}_${row}`;const items=plan[key]||[];
      h+=`<div class="mslot" id="slot-${key}" ondragover="slotOver(event,'${key}')" ondragleave="slotLeave(event,'${key}')" ondrop="slotDrop(event,'${key}')">
        ${items.map(r=>`<div class="mitem" onclick="openMod(${r.id})">
          <img src="${r.img}" alt="${r.title}" onerror="this.style.background='var(--parch2)'">
          <div class="mitem-overlay"><div class="mitem-name">${r.title}</div></div>
          <button class="mitem-x" onclick="event.stopPropagation();rmMeal('${key}',${r.id})">✕</button>
        </div>`).join('')}
        ${!items.length?`<div class="drop-hint"><i class="fas fa-plus" style="display:block;margin-bottom:4px;color:var(--gold)"></i>Drop here</div>`:''}
      </div>`;
    });
  });
  g.innerHTML=h;
}

function buildDragPool(){
  const pool=document.getElementById('drag-pool');
  const empty=document.getElementById('empty-pool');
  if(!favs.length){pool.style.display='none';empty.style.display='block';return}
  pool.style.display='grid';empty.style.display='none';
  pool.innerHTML=favs.map(r=>`
    <div class="drag-card" draggable="true" ondragstart="startDrag(event,${r.id})">
      <img src="${r.img}" alt="${r.title}" loading="lazy">
      <div class="drag-badge">⋮⋮</div>
      <div class="drag-card-body"><strong>${r.title}</strong><span>${r.cuisine} · ${r.time}m · ★${r.rating}</span></div>
    </div>`).join('');
}

function startDrag(e,id){draggedR=RDB.find(r=>r.id===id);e.dataTransfer.effectAllowed='copy'}
function slotOver(e,k){e.preventDefault();document.getElementById(`slot-${k}`).classList.add('dragover')}
function slotLeave(e,k){document.getElementById(`slot-${k}`).classList.remove('dragover')}
function slotDrop(e,k){
  e.preventDefault();document.getElementById(`slot-${k}`).classList.remove('dragover');
  if(!draggedR)return;
  if(!plan[k])plan[k]=[];
  if(plan[k].some(r=>r.id===draggedR.id)){showToast('Already in this slot!');return}
  plan[k].push({id:draggedR.id,title:draggedR.title,img:draggedR.img});
  localStorage.setItem('fc_plan',JSON.stringify(plan));
  buildWeekGrid();showToast('📅 Added to meal planner!');draggedR=null;
}
function rmMeal(k,id){
  if(!plan[k])return;plan[k]=plan[k].filter(r=>r.id!==id);
  localStorage.setItem('fc_plan',JSON.stringify(plan));buildWeekGrid();
}
function clearWeek(){
  if(!confirm('Clear the entire week plan?'))return;
  plan={};localStorage.setItem('fc_plan',JSON.stringify(plan));buildWeekGrid();showToast('🗑️ Week cleared');
}

function genShop(){
  const all=[];
  Object.values(plan).forEach(items=>items.forEach(item=>{const r=RDB.find(x=>x.id===item.id);if(r&&!all.includes(r))all.push(r)}));
  if(!all.length){showToast('Add meals to your planner first!');return}
  const ingAll={};all.forEach(r=>r.ing.forEach(i=>{ingAll[i]=(ingAll[i]||0)+1}));
  const ck=pantry.filter(p=>p.c).map(p=>p.n.toLowerCase());
  const need=Object.keys(ingAll).filter(i=>!ck.some(p=>i.toLowerCase().includes(p)));
  const have=Object.keys(ingAll).filter(i=>ck.some(p=>i.toLowerCase().includes(p)));
  document.getElementById('shop-body').innerHTML=`
    <p style="font-size:13px;color:var(--ink2);margin-bottom:20px">Based on <strong style="color:var(--ink)">${all.map(r=>r.title).join(', ')}</strong></p>
    <div style="margin-bottom:20px">
      <div style="font-size:10px;letter-spacing:2.5px;text-transform:uppercase;color:var(--ember);margin-bottom:12px;font-weight:700">🛒 Need to Buy (${need.length})</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px">${need.map(i=>`<div style="padding:8px 12px;background:rgba(196,74,42,.07);border:1.5px solid rgba(196,74,42,.2);border-radius:9px;font-size:12px;font-weight:500;color:var(--ink)">• ${i}</div>`).join('')||'<p style="color:var(--ink2);font-style:italic">All stocked! ✅</p>'}</div>
    </div>
    <div>
      <div style="font-size:10px;letter-spacing:2.5px;text-transform:uppercase;color:var(--sage);margin-bottom:12px;font-weight:700">✅ Already Have (${have.length})</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px">${have.map(i=>`<div style="padding:8px 12px;background:rgba(74,124,89,.07);border:1.5px solid rgba(74,124,89,.2);border-radius:9px;font-size:12px;color:var(--sage)">✓ ${i}</div>`).join('')}</div>
    </div>`;
  document.getElementById('shop-overlay').classList.add('on');
}
function closeShop(e){if(!e||!document.querySelector('.shop-dialog').contains(e.target))document.getElementById('shop-overlay').classList.remove('on')}

// ══════════════════════════════════════════════
// MODAL
// ══════════════════════════════════════════════
function openMod(id){
  const r=RDB.find(x=>x.id===id);if(!r)return;
  document.getElementById('mod-img').src=r.img;
  document.getElementById('mod-title').textContent=r.title;
  document.getElementById('mod-meta').innerHTML=`<span><i class="fas fa-clock"></i> ${r.time} mins</span><span><i class="fas fa-utensils"></i> ${r.cuisine}</span><span>★ ${r.rating}</span><span>${r.veg?'🥬 Vegetarian':'🍖 Contains meat'}</span>`;
  const isFav=favs.some(f=>f.id===id);
  document.getElementById('mod-body').innerHTML=`
    <div class="nut-grid" style="margin-bottom:24px">
      <div class="nut-box"><div class="nv">${r.cal}</div><div class="nl">Calories</div></div>
      <div class="nut-box"><div class="nv">${r.pro}g</div><div class="nl">Protein</div></div>
      <div class="nut-box"><div class="nv">${r.car}g</div><div class="nl">Carbs</div></div>
      <div class="nut-box"><div class="nv">${r.fat}g</div><div class="nl">Fat</div></div>
    </div>
    <div class="m-section"><h4>Ingredients</h4><div class="ing-list">${r.ing.map(i=>`<div class="ing-tag">${i}</div>`).join('')}</div></div>
    <div class="m-section"><h4>Method</h4><div class="steps-list">${r.steps.map((s,i)=>`<div class="step-item"><div class="step-num">${i+1}</div><p>${s}</p></div>`).join('')}</div></div>
    <div class="modal-actions">
      <button class="m-btn ${isFav?'saved':''}" onclick="togFav(${r.id},this);this.textContent=favs.some(f=>f.id===${r.id})?'❤️ Saved':'🤍 Save'">${isFav?'❤️ Saved':'🤍 Save Recipe'}</button>
      <button class="m-btn primary" onclick="closeMod();goPg('planner')">📅 Add to Planner</button>
    </div>`;
  document.getElementById('modal-overlay').classList.add('on');
}
function closeMod(e){if(!e||!document.querySelector('.modal').contains(e.target))document.getElementById('modal-overlay').classList.remove('on')}

// ══════════════════════════════════════════════
// SEARCH
// ══════════════════════════════════════════════
function openSearch(){
  document.getElementById('search-overlay').classList.add('on');
  setTimeout(()=>document.getElementById('search-input').focus(),100);
}
function closeSearch(e){if(!e||!document.querySelector('.search-box').contains(e.target)){document.getElementById('search-overlay').classList.remove('on');document.getElementById('search-input').value='';document.getElementById('search-results').innerHTML='<div class="sr-empty">Type to search from 53 recipes…</div>'}}
function doSearch(q){
  if(!q.trim()){document.getElementById('search-results').innerHTML='<div class="sr-empty">Type to search from 53 recipes…</div>';return}
  const res=RDB.filter(r=>r.title.toLowerCase().includes(q.toLowerCase())||r.cuisine.toLowerCase().includes(q.toLowerCase())||r.desc.toLowerCase().includes(q.toLowerCase())||r.ing.some(i=>i.toLowerCase().includes(q.toLowerCase())));
  if(!res.length){document.getElementById('search-results').innerHTML='<div class="sr-empty">No recipes found — try another search.</div>';return}
  document.getElementById('search-results').innerHTML=res.slice(0,8).map(r=>`
    <div class="sr-item" onclick="closeSearch();openMod(${r.id})">
      <img src="${r.img}" alt="${r.title}">
      <div class="sr-info"><strong>${r.title}</strong><span>${r.cuisine} · ${r.time} mins · ★${r.rating}</span></div>
    </div>`).join('');
}

// ══════════════════════════════════════════════
// CHATBOT — MOCK AI (No API Key Required, Works Offline)
// ══════════════════════════════════════════════
function togChat(){
  chatOpen=!chatOpen;
  document.getElementById('chatbot').classList.toggle('on',chatOpen);
  if(chatOpen&&!document.getElementById('chat-msgs').children.length){
    botMsg("Hello! 👋 I'm FlavorBot, your personal culinary assistant!\n\nI can help you with:\n🍳 Recipe recommendations & ideas\n🥦 Pantry & ingredient questions\n⏱️ Quick meal suggestions\n🌶️ Substitutions & cooking tips\n📅 Meal planning advice\n\nWhat shall we cook today?");
  }
}

async function sendChat() {
  const inp = document.getElementById('chat-in');
  const msg = inp.value.trim();
  if (!msg) return;
  
  inp.value = '';
  addUserMsg(msg);
  addTyping();
  
  // Simulate AI thinking with realistic delay
  setTimeout(() => {
    rmTyping();
    
    const lower = msg.toLowerCase();
    let reply = '';
    
    // Smart keyword-based responses
    if (lower.includes('recipe') || lower.includes('cook') || lower.includes('make') || lower.includes('suggest')) {
      const randomRecipe = RDB[Math.floor(Math.random() * RDB.length)];
      reply = `🍳 I found a great recipe for you! Try **${randomRecipe.title}** — ${randomRecipe.desc}\n\n📋 Ingredients: ${randomRecipe.ing.slice(0,4).join(', ')}...\n⏱️ Only ${randomRecipe.time} minutes!\n\nWant me to show you the full steps?`;
    } 
    else if (lower.includes('pantry') || lower.includes('ingredient') || lower.includes('have') || lower.includes('stock')) {
      const have = pantry.filter(p => p.c).map(p => p.n);
      if (have.length === 0) {
        reply = "🥦 Your pantry looks empty! Add some ingredients in the Pantry tab and I'll suggest recipes you can make.";
      } else {
        const suggestions = RDB.filter(r => 
          r.ing.some(i => have.some(h => i.toLowerCase().includes(h.toLowerCase())))
        ).slice(0,3);
        if (suggestions.length === 0) {
          reply = `🧐 With **${have.join(', ')}** — I don't see a perfect match. Try adding a few more staples like onions, garlic, or spices!`;
        } else {
          reply = `🥦 With your pantry items, you could make:\n\n${suggestions.map((r, i) => `${i+1}. **${r.title}** (${r.time} mins) — ${r.cuisine}`).join('\n')}\n\nWhich one looks good?`;
        }
      }
    }
    else if (lower.includes('vegan') || lower.includes('vegetarian') || lower.includes('plant') || lower.includes('diet')) {
      const vegRecipes = RDB.filter(r => r.veg).slice(0,4);
      reply = `🌱 Great choice! Here are some delicious plant-based options:\n\n${vegRecipes.map((r, i) => `${i+1}. **${r.title}** — ${r.cuisine} cuisine (${r.time} mins)`).join('\n')}\n\nI can give you the full recipe for any of these!`;
    }
    else if (lower.includes('quick') || lower.includes('fast') || lower.includes('short') || lower.includes('busy')) {
      const quickRecipes = RDB.filter(r => r.time <= 20).slice(0,4);
      reply = `⚡ Quick meals ready in 20 mins or less:\n\n${quickRecipes.map((r, i) => `${i+1}. **${r.title}** (${r.time} mins) — ★${r.rating}`).join('\n')}\n\nPerfect for busy days!`;
    }
    else if (lower.includes('help') || lower.includes('what') || lower.includes('how') || lower.includes('can you')) {
      reply = `🤗 I'm here to help! You can ask me about:\n\n• 🍳 Recipe recommendations\n• 🥦 Pantry suggestions\n• 🌱 Dietary options\n• ⚡ Quick meals\n• 🌍 Specific cuisines\n• 🔄 Substitutions\n\nWhat would you like to know?`;
    }
    else if (lower.includes('thank')) {
      reply = `😊 You're welcome! Happy cooking! Let me know if you need anything else.`;
    }
    else if (lower.includes('pizza') || lower.includes('pasta') || lower.includes('burger') || lower.includes('soup')) {
      // Find matching recipes
      const matches = RDB.filter(r => 
        r.title.toLowerCase().includes(lower) || 
        r.ing.some(i => i.toLowerCase().includes(lower))
      ).slice(0,3);
      
      if (matches.length > 0) {
        reply = `🍽️ I found these recipes related to your interest:\n\n${matches.map((r, i) => `${i+1}. **${r.title}** — ${r.cuisine} (${r.time} mins)`).join('\n')}\n\nWould you like more details on any of these?`;
      } else {
        const random = RDB[Math.floor(Math.random() * RDB.length)];
        reply = `Hmm, I don't have a specific match for that. How about trying **${random.title}** instead? It's a ${random.cuisine} classic!`;
      }
    }
    else if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey') || lower.includes('yo')) {
      reply = `👋 Hey there! Ready to cook something amazing? I can suggest recipes, help with meal planning, or give you cooking tips. What are you in the mood for?`;
    }
    else {
      // Fallback: suggest a random recipe with personal touch
      const random = RDB[Math.floor(Math.random() * RDB.length)];
      const emojis = ['✨', '🌟', '🔥', '👨‍🍳', '🍳', '🧑‍🍳'];
      const emoji = emojis[Math.floor(Math.random() * emojis.length)];
      reply = `${emoji} How about trying **${random.title}**?\n\nIt's a ${random.cuisine} dish ready in ${random.time} minutes!\n\n${random.desc}\n\nWant more details? Just ask!`;
    }
    
    botMsg(reply);
  }, 1000 + Math.random() * 800);
}

function addUserMsg(t){const now=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});const d=document.createElement('div');d.className='cmsg user';d.innerHTML=`<div class="cbubble">${t}</div><div class="ctime">${now}</div>`;document.getElementById('chat-msgs').appendChild(d);scr()}
function botMsg(t){const now=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});const d=document.createElement('div');d.className='cmsg bot';d.innerHTML=`<div class="cbubble">${t.replace(/\n/g,'<br>')}</div><div class="ctime">FlavorBot · ${now}</div>`;document.getElementById('chat-msgs').appendChild(d);scr()}
function addTyping(){const d=document.createElement('div');d.className='cmsg bot';d.id='typ-ind';d.innerHTML='<div class="cbubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>';document.getElementById('chat-msgs').appendChild(d);scr()}
function rmTyping(){const t=document.getElementById('typ-ind');if(t)t.remove()}
function scr(){const m=document.getElementById('chat-msgs');m.scrollTop=m.scrollHeight}

// ══════════════════════════════════════════════
// NAVIGATION
// ══════════════════════════════════════════════
function goPg(name){
  document.querySelectorAll('.pg').forEach(p=>p.classList.remove('on'));
  document.querySelectorAll('.npill').forEach(p=>p.classList.remove('on'));
  document.getElementById(`pg-${name}`).classList.add('on');
  const idx={home:0,quiz:1,favorites:2,pantry:3,planner:4}[name];
  if(idx!==undefined)document.querySelectorAll('.npill')[idx]?.classList.add('on');
  if(name==='favorites')renderFavs();
  if(name==='pantry')renderPantry();
  if(name==='planner'){buildWeekGrid();buildDragPool()}
  if(name==='home')renderHome();
}

function showToast(msg){
  const t=document.getElementById('toast');
  t.innerHTML=`<i class="fas fa-check-circle"></i> ${msg}`;
  t.classList.add('on');
  clearTimeout(t._to);t._to=setTimeout(()=>t.classList.remove('on'),2600);
}

// ══════════════════════════════════════════════
// LOGIN / AUTH — Connected to PHP + MySQL
// ══════════════════════════════════════════════

// PHP backend URL — auth.php must be in same folder
const AUTH_URL = 'auth.php';

// ── Tab Switcher ──────────────────────────────
function switchTab(tab){
  document.getElementById('tab-signin').classList.toggle('on', tab==='signin');
  document.getElementById('tab-signup').classList.toggle('on', tab==='signup');
  document.getElementById('form-signin').style.display = tab==='signin' ? '' : 'none';
  document.getElementById('form-signup').style.display = tab==='signup' ? '' : 'none';
  hideLoginError();
}

// ── Error Helpers ─────────────────────────────
function showLoginError(msg){
  const el = document.getElementById('login-error');
  document.getElementById('login-error-msg').textContent = msg;
  el.classList.add('show');
}
function hideLoginError(){
  document.getElementById('login-error').classList.remove('show');
}

// ── Set button loading state ──────────────────
function setBtnLoading(btnSelector, loading, originalText){
  const btn = document.querySelector(btnSelector);
  if(!btn) return;
  if(loading){
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> &nbsp;Please wait…';
  } else {
    btn.disabled = false;
    btn.innerHTML = originalText;
  }
}

// ── SIGN IN ────────────────────────────────────
async function doSignIn(){
  hideLoginError();
  const email = document.getElementById('si-email').value.trim();
  const pass  = document.getElementById('si-pass').value;
  if(!email){showLoginError('Please enter your email address.');return}
  if(!pass){showLoginError('Please enter your password.');return}
  setBtnLoading('#form-signin .login-btn', true, '<i class="fas fa-compass"></i> &nbsp;Sign In');
  try {
    const response = await fetch(AUTH_URL + '?action=login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, password: pass })
    });
    const data = await response.json();
    if(data.success){
      loginSuccess(data.user.first_name);
    } else {
      showLoginError(data.message || 'Incorrect email or password.');
    }
  } catch(err) {
    showLoginError('Cannot connect to server. Make sure XAMPP is running.');
    console.error('Login error:', err);
  }
  setBtnLoading('#form-signin .login-btn', false, '<i class="fas fa-compass"></i> &nbsp;Sign In');
}

// ── SIGN UP ────────────────────────────────────
async function doSignUp(){
  hideLoginError();
  const fname = document.getElementById('su-fname').value.trim();
  const lname = document.getElementById('su-lname').value.trim();
  const email = document.getElementById('su-email').value.trim();
  const pass  = document.getElementById('su-pass').value;
  if(!fname){showLoginError('Please enter your first name.');return}
  if(!email || !email.includes('@')){showLoginError('Please enter a valid email address.');return}
  if(pass.length < 8){showLoginError('Password must be at least 8 characters.');return}
  setBtnLoading('#form-signup .login-btn', true, '<i class="fas fa-user-plus"></i> &nbsp;Create Account');
  try {
    const response = await fetch(AUTH_URL + '?action=register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        first_name: fname,
        last_name:  lname,
        email:      email,
        password:   pass
      })
    });
    const data = await response.json();
    if(data.success){
      loginSuccess(data.user.first_name);
    } else {
      showLoginError(data.message || 'Registration failed. Please try again.');
    }
  } catch(err) {
    showLoginError('Cannot connect to server. Make sure XAMPP is running.');
    console.error('Register error:', err);
  }
  setBtnLoading('#form-signup .login-btn', false, '<i class="fas fa-user-plus"></i> &nbsp;Create Account');
}

// ── LOGOUT ─────────────────────────────────────
async function doLogout(){
  try {
    await fetch(AUTH_URL + '?action=logout', { method: 'POST' });
  } catch(err) {
    console.error('Logout error:', err);
  }
  location.reload();
}

// ── CHECK SESSION ─────────────────────────────
async function checkSession(){
  try {
    const response = await fetch(AUTH_URL + '?action=me');
    const data = await response.json();
    if(data.success && data.user){
      const screen = document.getElementById('login-screen');
      screen.style.display = 'none';
      showToast('👋 Welcome back, ' + data.user.first_name + '!');
    }
  } catch(err) {
    console.log('PHP not available — running in offline mode');
  }
}

// ── SOCIAL LOGIN ──────────────────────────────
function doSocial(provider){
  showLoginError(provider + ' login coming soon! Please use email & password.');
}

// ── FORGOT PASSWORD ───────────────────────────
function showForgot(){
  showLoginError('Password reset: contact admin or re-register with a new email.');
}

// ── GUEST ACCESS ──────────────────────────────
function enterAsGuest(){
  loginSuccess('Guest');
}

// ── SUCCESS ANIMATION ─────────────────────────
function loginSuccess(name){
  const succ = document.getElementById('login-success');
  succ.querySelector('.success-sub').textContent = `Welcome, ${name}! Preparing your culinary journey…`;
  succ.classList.add('show');
  setTimeout(()=>{
    const screen = document.getElementById('login-screen');
    screen.classList.add('hidden');
    setTimeout(()=>{ screen.style.display = 'none'; }, 650);
  }, 1800);
}

// ══════════════════════════════════════════════
// INIT
// ══════════════════════════════════════════════
initPantry();setA(5);renderHome();checkSession();

// Keyboard shortcut for search
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&document.activeElement.tagName!=='INPUT'&&document.activeElement.tagName!=='TEXTAREA'){
    e.preventDefault();openSearch()
  }
  if(e.key==='Escape'){closeSearch();closeMod();closeShop()}
});

// ── Weather: Click to refresh ──
document.addEventListener('DOMContentLoaded', () => {
  const wxPill = document.querySelector('.wx-pill');
  if (wxPill) {
    wxPill.addEventListener('click', getWx);
  }
});