
import { View, Text, ScrollView, Image, StyleSheet, FlatList } from "react-native";
import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from "react-native-responsive-screen";
import Categories from "../components/categories";
import FoodItems from "../components/recipes";
import ArticleCard from "../components/recipes"; // Ensure this matches your filename
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const [activeCategory, setActiveCategory] = useState("Chicken");
  const navigation = useNavigation();
  // Hardcoded categories for news
  const [categories, setCategories] = useState([
    {
      idCategory: "1",
      strCategory: "Beef",
      strCategoryThumb: "https://www.themealdb.com/images/category/beef.png",
      
      },
    {
      idCategory: "2",
      strCategory: "Chicken",
      strCategoryThumb: "https://www.themealdb.com/images/category/chicken.png",
     
    },
    {
      idCategory: "3",
      strCategory: "Dessert",
      strCategoryThumb: "https://www.themealdb.com/images/category/dessert.png",
      
    },
    {
      idCategory: "4",
      strCategory: "Lamb",
      strCategoryThumb: "https://www.themealdb.com/images/category/lamb.png",
      
    },
    {
      idCategory: "5",
      strCategory: "Miscellaneous",
      strCategoryThumb: "https://www.themealdb.com/images/category/miscellaneous.png",
      
      },
      {
        idCategory: "6",
        strCategory: "Pasta",
        strCategoryThumb: "https://www.themealdb.com/images/category/pasta.png",
      },
      {
        idCategory: "7",
        strCategory: "Pork",
        strCategoryThumb: "https://www.themealdb.com/images/category/pork.png",
      },
      {
        idCategory: "8",
        strCategory: "Seafood",
        strCategoryThumb: "https://www.themealdb.com/images/category/seafood.png",
      },
      {
        idCategory: "9",
        strCategory: "Side",
        strCategoryThumb: "https://www.themealdb.com/images/category/side.png",
      },
      {
        idCategory: "10",
        strCategory: "Starter",
        strCategoryThumb: "https://www.themealdb.com/images/category/starter.png",
      },
      {
        idCategory: "11",
        strCategory: "Vegan",
        strCategoryThumb: "https://www.themealdb.com/images/category/vegan.png",
      },
      {
        idCategory: "12",
        strCategory: "Vegetarian",
        strCategoryThumb: "https://www.themealdb.com/images/category/vegetarian.png",
      },
      {
        idCategory: "13",
        strCategory: "Breakfast",
        strCategoryThumb: "https://www.themealdb.com/images/category/breakfast.png",
      },
      {
        idCategory: "14",
        strCategory: "Goat",
        strCategoryThumb: "https://images.unsplash.com/photo-1619711667542-c049700dd9e0?q=80&w=1888&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      },
      
  ]);

  // Keep all foods in state (unfiltered list)
  const [allFood, setAllFood] = useState([
    {
      category:'Beef',
      idFood:'1',
      idCategory: "1",
      recipeName: "Beef and Mustard Pie",
      recipeInstructions: "Preheat the oven to 150C/300F/Gas 2.\r\nToss the beef and flour together in a bowl with some salt and black pepper.\r\nHeat a large casserole until hot, add half of the rapeseed oil and enough of the beef to just cover the bottom of the casserole.\r\nFry until browned on each side, then remove and set aside. Repeat with the remaining oil and beef.\r\nReturn the beef to the pan, add the wine and cook until the volume of liquid has reduced by half, then add the stock, onion, carrots, thyme and mustard, and season well with salt and pepper.\r\nCover with a lid and place in the oven for two hours.\r\nRemove from the oven, check the seasoning and set aside to cool. Remove the thyme.\r\nWhen the beef is cool and you're ready to assemble the pie, preheat the oven to 200C/400F/Gas 6.\r\nTransfer the beef to a pie dish, brush the rim with the beaten egg yolks and lay the pastry over the top. Brush the top of the pastry with more beaten egg.\r\nTrim the pastry so there is just enough excess to crimp the edges, then place in the oven and bake for 30 minutes, or until the pastry is golden-brown and cooked through.\r\nFor the green beans, bring a saucepan of salted water to the boil, add the beans and cook for 4-5 minutes, or until just tender.\r\nDrain and toss with the butter, then season with black pepper.\r\nTo serve, place a large spoonful of pie onto each plate with some green beans alongside.",
      recipeImage: "https://images.unsplash.com/photo-1587248720327-8eb72564be1e?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recipeId: "beef_01",
      alternateDrink: null,
      recipeCategory: "Beef",
      recipeOrigin: "British",
      cookingDescription: "Preheat the oven to 150C/300F/Gas 2. Toss the beef and flour together in a bowl with some salt and black pepper...",
      recipeTags: "Meat,Pie",
      ingredients: [
        {
          ingredientName: "Beef",
          measure: "1kg"
        },
        {
          ingredientName: "Plain Flour",
          measure: "2 tbs"
        },
        {
          ingredientName: "Rapeseed Oil",
          measure: "2 tbs"
        },
        {
          ingredientName: "Red Wine",
          measure: "200ml"
        },
        {
          ingredientName: "Beef Stock",
          measure: "400ml"
        },
        {
          ingredientName: "Onion",
          measure: "1 finely sliced"
        },
        {
          ingredientName: "Carrots",
          measure: "2 chopped"
        },
        {
          ingredientName: "Thyme",
          measure: "3 sprigs"
        },
        {
          ingredientName: "Mustard",
          measure: "2 tbs"
        },
        {
          ingredientName: "Egg Yolks",
          measure: "2 free-range"
        },
        {
          ingredientName: "Puff Pastry",
          measure: "400g"
        },
        {
          ingredientName: "Green Beans",
          measure: "300g"
        },
        {
          ingredientName: "Butter",
          measure: "25g"
        },
        {
          ingredientName: "Salt",
          measure: "pinch"
        },
        {
          ingredientName: "Pepper",
          measure: "pinch"
        }
      ],
       

    },
    {
      category:'Beef',
      idFood:'2',
      idCategory: "1",
      recipeInstructions: "Add'l ingredients: mayonnaise, siracha\r\n\r\n1\r\n\r\nPlace rice in a fine-mesh sieve and rinse until water runs clear. Add to a small pot with 1 cup water (2 cups for 4 servings) and a pinch of salt. Bring to a boil, then cover and reduce heat to low. Cook until rice is tender, 15 minutes. Keep covered off heat for at least 10 minutes or until ready to serve.\r\n\r\n2\r\n\r\nMeanwhile, wash and dry all produce. Peel and finely chop garlic. Zest and quarter lime (for 4 servings, zest 1 lime and quarter both). Trim and halve cucumber lengthwise; thinly slice crosswise into half-moons. Halve, peel, and medium dice onion. Trim, peel, and grate carrot.\r\n\r\n3\r\n\r\nIn a medium bowl, combine cucumber, juice from half the lime, ¼ tsp sugar (½ tsp for 4 servings), and a pinch of salt. In a small bowl, combine mayonnaise, a pinch of garlic, a squeeze of lime juice, and as much sriracha as you’d like. Season with salt and pepper.\r\n\r\n4\r\n\r\nHeat a drizzle of oil in a large pan over medium-high heat. Add onion and cook, stirring, until softened, 4-5 minutes. Add beef, remaining garlic, and 2 tsp sugar (4 tsp for 4 servings). Cook, breaking up meat into pieces, until beef is browned and cooked through, 4-5 minutes. Stir in soy sauce. Turn off heat; taste and season with salt and pepper.\r\n\r\n5\r\n\r\nFluff rice with a fork; stir in lime zest and 1 TBSP butter. Divide rice between bowls. Arrange beef, grated carrot, and pickled cucumber on top. Top with a squeeze of lime juice. Drizzle with sriracha mayo.",
      recipeName: "Beef Banh Mi Bowls with Sriracha Mayo, Carrot & Pickled Cucumber",
      recipeImage: "https://images.unsplash.com/photo-1676300185292-e23bb3db50fa?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recipeId: "beef_02",
      alternateDrink: null,
      recipeCategory: "Beef",
      recipeOrigin: "Vietnamese",
      cookingDescription: "In a medium bowl, toss cucumber with vinegar, salt, and sugar; set aside to pickle...",
      recipeTags: "Rice,Bowl",
      ingredients: [
        {
          ingredientName: "Ground Beef",
          measure: "500g"
        },
        {
          ingredientName: "Rice",
          measure: "200g"
        },
        {
          ingredientName: "Cucumber",
          measure: "1 sliced"
        },
        {
          ingredientName: "Carrot",
          measure: "1 grated"
        },
        {
          ingredientName: "Sriracha",
          measure: "2 tbs"
        },
        {
          ingredientName: "Mayonnaise",
          measure: "3 tbs"
        },
        {
          ingredientName: "Soy Sauce",
          measure: "2 tbs"
        },
        {
          ingredientName: "Lime",
          measure: "1 juiced"
        },
        {
          ingredientName: "Brown Sugar",
          measure: "1 tbs"
        },
        {
          ingredientName: "Vinegar",
          measure: "2 tbs"
        }
      ],
    },
    {
      idCategory: "1",
      idFood:'3',
      category:'Beef',
      recipeName: "Beef Brisket Pot Roast",
      recipeInstructions:"To cook Beef Brisket Pot Roast, preheat the oven to 160°C (320°F) and season a 1.5kg beef brisket with 2 tsp salt, 1 tsp pepper, 1 tsp garlic powder, and 1 tsp onion powder. Heat 2 tbsp olive oil in a large oven-safe pot over medium-high heat, sear the brisket on all sides, then set it aside. In the same pot, sauté 2 chopped onions, 4 chopped carrots, and 3 minced garlic cloves until softened. Pour in 250ml red wine, deglaze the pot by scraping up the browned bits, and simmer for 2-3 minutes. Add 500ml beef stock and 3 sprigs of thyme, then return the brisket to the pot. Cover and cook in the oven for 3-4 hours until the meat is tender. Let the brisket rest for 10-15 minutes before slicing, and serve with the vegetables and sauce from the pot.",
      recipeImage: "https://images.unsplash.com/photo-1622003184404-bc0c66144534?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recipeId: "beef_03",
      alternateDrink: null,
      recipeCategory: "Beef",
      recipeOrigin: "American",
      cookingDescription: "Preheat oven to 160°C/325°F. Rub brisket with salt, pepper, garlic powder, and onion powder...",
      recipeTags: "Roast,Pot",
      ingredients: [
        {
          ingredientName: "Beef Brisket",
          measure: "1.5kg"
        },
        {
          ingredientName: "Salt",
          measure: "2 tsp"
        },
        {
          ingredientName: "Pepper",
          measure: "1 tsp"
        },
        {
          ingredientName: "Garlic Powder",
          measure: "1 tsp"
        },
        {
          ingredientName: "Onion Powder",
          measure: "1 tsp"
        },
        {
          ingredientName: "Olive Oil",
          measure: "2 tbs"
        },
        {
          ingredientName: "Onions",
          measure: "2 chopped"
        },
        {
          ingredientName: "Carrots",
          measure: "4 chopped"
        },
        {
          ingredientName: "Garlic",
          measure: "3 cloves minced"
        },
        {
          ingredientName: "Beef Stock",
          measure: "500ml"
        },
        {
          ingredientName: "Red Wine",
          measure: "250ml"
        },
        {
          ingredientName: "Thyme",
          measure: "3 sprigs"
        }
      ],

    },
    {
      idCategory: "1",
      idFood:'4',
      category:'Beef',
      recipeName: "Beef Bourguignon",
              recipeInstructions: "Heat a large casserole pan and add 1 tbsp goose fat. Season the beef and fry until golden brown, about 3-5 mins, then turn over and fry the other side until the meat is browned all over, adding more fat if necessary. Do this in 2-3 batches, transferring the meat to a colander set over a bowl when browned.\r\nIn the same pan, fry the bacon, shallots or pearl onions, mushrooms, garlic and bouquet garni until lightly browned. Mix in the tomato purée and cook for a few mins, stirring into the mixture. This enriches the bourguignon and makes a great base for the stew. Then return the beef and any drained juices to the pan and stir through.\r\nPour over the wine and about 100ml water so the meat bobs up from the liquid, but isn’t completely covered. Bring to the boil and use a spoon to scrape the caramelised cooking juices from the bottom of the pan – this will give the stew more flavour.\r\nHeat oven to 150C/fan 130C/gas 2. Make a cartouche: tear off a square of foil slightly larger than the casserole, arrange it in the pan so it covers the top of the stew and trim away any excess foil. Then cook for 3 hrs. If the sauce looks watery, remove the beef and veg with a slotted spoon, and set aside. Cook the sauce over a high heat for a few mins until the sauce has thickened a little, then return the beef and vegetables to the pan.\r\nTo make the celeriac mash, peel the celeriac and cut into cubes. Heat the olive oil in a large frying pan. Tip in the celeriac and fry for 5 mins until it turns golden. Season well with salt and pepper. Stir in the rosemary, thyme, bay and cardamom pods, then pour over 200ml water, enough to nearly cover the celeriac. Turn the heat to low, partially cover the pan and leave to simmer for 25-30 mins.\r\nAfter 25-30 mins, the celeriac should be soft and most of the water will have evaporated. Drain away any remaining water, then remove the herb sprigs, bay and cardamom pods. Lightly crush with a potato masher, then finish with a glug of olive oil and season to taste. Spoon the beef bourguignon into serving bowls and place a large spoonful of the celeriac mash on top. Garnish with one of the bay leaves, if you like.",
      recipeImage: "https://images.unsplash.com/photo-1548869206-93b036288d7e?q=80&w=1895&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recipeId: "beef_04",
      alternateDrink: null,
      recipeCategory: "Beef",
      recipeOrigin: "French",
      cookingDescription: "Preheat the oven to 150°C. Heat oil in a large casserole, brown the beef, and set aside. In the same pot, sauté onions...",
      recipeTags: "Stew,Meat",
      ingredients: [
        {
          ingredientName: "Beef Chuck",
          measure: "1kg"
        },
        {
          ingredientName: "Onions",
          measure: "2 sliced"
        },
        {
          ingredientName: "Carrots",
          measure: "3 chopped"
        },
        {
          ingredientName: "Garlic",
          measure: "4 cloves minced"
        },
        {
          ingredientName: "Bacon",
          measure: "150g chopped"
        },
        {
          ingredientName: "Red Wine",
          measure: "500ml"
        },
        {
          ingredientName: "Beef Stock",
          measure: "500ml"
        },
        {
          ingredientName: "Thyme",
          measure: "2 sprigs"
        },
        {
          ingredientName: "Mushrooms",
          measure: "200g sliced"
        },
        {
          ingredientName: "Butter",
          measure: "50g"
        },
        {
          ingredientName: "Salt",
          measure: "pinch"
        },
        {
          ingredientName: "Pepper",
          measure: "pinch"
        }
      ],

    },
    {
      idFood:'5',
      idCategory: "1",
      category:'Beef',
      recipeInstructions:"To make Beef Stroganoff, season 500g of thinly sliced beef with salt and pepper, then lightly coat the beef with 2 tablespoons of flour. Heat 2 tablespoons of olive oil and 2 tablespoons of butter in a large pan over medium-high heat. Sear the beef strips in batches until browned, then remove and set aside. In the same pan, sauté 1 finely chopped onion and 2 minced garlic cloves until soft and fragrant. Add 250g of sliced mushrooms and cook until softened. Stir in 1 tablespoon of flour, cook for 1 minute, then pour in 1 cup of beef stock and 1 cup of sour cream. Simmer the mixture for a few minutes, then return the beef to the pan and cook for another 5 minutes, allowing the sauce to thicken and coat the beef. Serve hot over noodles or rice, garnished with fresh parsley.",
      recipeName: "Beef Stroganoff",
      recipeImage: "https://images.unsplash.com/photo-1726677730666-fdc08a8da464?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recipeId: "beef_05",
      alternateDrink: null,
      recipeCategory: "Beef",
      recipeOrigin: "Russian",
      cookingDescription: "Heat butter in a pan, cook the beef strips until browned. Add onions, garlic, and mushrooms, sautéing until soft...",
      recipeTags: "Creamy,Meat",
      ingredients: [
        {
          ingredientName: "Beef Sirloin",
          measure: "500g"
        },
        {
          ingredientName: "Onions",
          measure: "1 chopped"
        },
        {
          ingredientName: "Garlic",
          measure: "2 cloves minced"
        },
        {
          ingredientName: "Mushrooms",
          measure: "200g sliced"
        },
        {
          ingredientName: "Sour Cream",
          measure: "150g"
        },
        {
          ingredientName: "Dijon Mustard",
          measure: "1 tbs"
        },
        {
          ingredientName: "Beef Stock",
          measure: "200ml"
        },
        {
          ingredientName: "Butter",
          measure: "2 tbs"
        },
        {
          ingredientName: "Salt",
          measure: "pinch"
        },
        {
          ingredientName: "Pepper",
          measure: "pinch"
        }
      ],       
        
    },
    {
      idFood:'6',
      idCategory: "1",
      recipeInstructions:"To make Beef Tacos, heat 1 tablespoon of oil in a skillet over medium heat, then add 500g of ground beef and cook until browned, breaking it up with a spoon. Drain excess fat and stir in 1 packet of taco seasoning or a homemade mix of 1 tsp chili powder, 1/2 tsp cumin, 1/2 tsp paprika, 1/2 tsp garlic powder, and 1/2 tsp onion powder, along with 1/4 cup of water. Simmer for 5-7 minutes until the beef is fully cooked and the flavors meld. Warm taco shells or tortillas, then fill them with the seasoned beef. Top with your choice of shredded lettuce, diced tomatoes, grated cheese, sour cream, salsa, and guacamole. Serve and enjoy!",
      category:'Beef',
      recipeName: "Beef Tacos",
      recipeImage: "https://images.unsplash.com/photo-1619221882161-95135fca04e4?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recipeId: "beef_06",
      alternateDrink: null,
      recipeCategory: "Beef",
      recipeOrigin: "Mexican",
      cookingDescription: "In a skillet, cook the beef until browned. Add onions, garlic, cumin, and chili powder, cooking for 5 minutes...",
      recipeTags: "Mexican,Taco",
      ingredients: [
        {
          ingredientName: "Ground Beef",
          measure: "500g"
        },
        {
          ingredientName: "Onions",
          measure: "1 chopped"
        },
        {
          ingredientName: "Garlic",
          measure: "2 cloves minced"
        },
        {
          ingredientName: "Cumin",
          measure: "1 tsp"
        },
        {
          ingredientName: "Chili Powder",
          measure: "1 tsp"
        },
        {
          ingredientName: "Tomatoes",
          measure: "2 chopped"
        },
        {
          ingredientName: "Lettuce",
          measure: "100g shredded"
        },
        {
          ingredientName: "Cheese",
          measure: "100g grated"
        },
        {
          ingredientName: "Sour Cream",
          measure: "100g"
        },
        {
          ingredientName: "Tortillas",
          measure: "6 small"
        }
      ],
      
        
    },
    {
      idCategory: "2",
      idFood:'7',
      recipeInstructions:"To make Chicken Curry, heat 2 tablespoons of oil in a large pan over medium heat, then sauté 1 chopped onion until soft. Add 2 minced garlic cloves, 1 tablespoon of grated ginger, and cook for 1-2 minutes. Stir in 2 tablespoons of curry powder, 1 teaspoon of cumin, and 1 teaspoon of turmeric, cooking for another minute until fragrant. Add 500g of diced chicken and brown the pieces on all sides. Pour in 400ml of coconut milk and 1 cup of chicken stock, bringing the mixture to a simmer. Cover and cook for 20-25 minutes until the chicken is tender. Season with salt and pepper to taste, then garnish with fresh cilantro. Serve the curry over rice or with naan bread.",
      category:'Chicken',
      recipeName: "Chicken Curry",
      recipeImage: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recipeId: "chicken_01",
      recipeCategory: "Chicken",
      recipeOrigin: "Indian",
      cookingDescription: "Cook chicken with spices, tomatoes, and onions until tender.",
      recipeTags: "Spicy,Curry",
      ingredients: [
        {
          ingredientName: "Chicken",
          measure: "500g"
        },
        {
          ingredientName: "Onions",
          measure: "2 chopped"
        },
        {
          ingredientName: "Tomatoes",
          measure: "3 chopped"
        },
        {
          ingredientName: "Cumin",
          measure: "1 tsp"
        },
        {
          ingredientName: "Turmeric",
          measure: "1 tsp"
        }
      ],
    },
    {
      idCategory: "2",
      idFood:'8',
      recipeInstructions:"To make Chicken Alfredo, season 2 boneless, skinless chicken breasts with salt and pepper, then cook in a large skillet with 2 tablespoons of olive oil over medium heat until golden and cooked through, about 6-7 minutes per side. Remove the chicken, slice it, and set aside. In the same pan, melt 2 tablespoons of butter, add 3 minced garlic cloves, and sauté for 1 minute. Stir in 1 cup of heavy cream and bring to a simmer, then add 1 cup of grated Parmesan cheese, stirring until the sauce is smooth and thickened. Cook 300g of fettuccine pasta according to package instructions, drain, and toss it with the Alfredo sauce. Add the sliced chicken on top and garnish with parsley before serving.",
      category:'Chicken',
      recipeName: "Chicken Alfredo",

      recipeImage: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recipeId: "chicken_02",
      recipeCategory: "Chicken",
      recipeOrigin: "Italian",
      cookingDescription: "Cook chicken with Alfredo sauce and serve with pasta.",
      recipeTags: "Pasta,Creamy",
      ingredients: [
        {
          ingredientName: "Chicken",
          measure: "400g"
        },
        {
          ingredientName: "Cream",
          measure: "200ml"
        },
        {
          ingredientName: "Parmesan",
          measure: "100g grated"
        }
      ],
    },
    {
      idCategory: "2",
      idFood:'9',
      category:'Chicken',
      recipeInstructions:"To make Chicken Parmesan, start by seasoning 2 boneless, skinless chicken breasts with salt and pepper, then coat each in flour, dip in beaten eggs, and cover with breadcrumbs mixed with grated Parmesan cheese. Heat 2 tablespoons of olive oil in a skillet over medium heat and cook the breaded chicken breasts for 4-5 minutes per side until golden brown and crispy. Transfer the chicken to a baking dish, top each breast with marinara sauce and shredded mozzarella cheese. Bake in a preheated oven at 190°C (375°F) for 15-20 minutes until the cheese is melted and bubbly. Garnish with fresh basil and serve over pasta or with a side salad.",
      recipeName: "Chicken Parmesan",
      recipeImage: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recipeId: "chicken_03",
      recipeCategory: "Chicken",
      recipeOrigin: "Italian",
      cookingDescription: "Bread and fry chicken cutlets, then top with marinara sauce and cheese.",
      recipeTags: "Breaded,Cheesy",
      ingredients: [
        {
          ingredientName: "Chicken Cutlets",
          measure: "4 pieces"
        },
        {
          ingredientName: "Marinara Sauce",
          measure: "1 cup"
        },
        {
          ingredientName: "Mozzarella Cheese",
          measure: "1 cup shredded"
        }
      ],
    },
    {
      idCategory: "2",
      idFood:'10',
      category:'Chicken',
      recipeInstructions:"To make Chicken Teriyaki, heat 1 tablespoon of oil in a skillet over medium heat, then cook 2 boneless, skinless chicken breasts, sliced into strips, until browned and cooked through, about 5-6 minutes. In a small bowl, whisk together 1/4 cup soy sauce, 2 tablespoons of honey, 1 tablespoon of rice vinegar, 1 tablespoon of sesame oil, 1 tablespoon of cornstarch, and 2 minced garlic cloves. Pour the sauce over the cooked chicken and simmer for 3-4 minutes until the sauce thickens and coats the chicken. Serve the chicken teriyaki with steamed rice and garnish with sesame seeds and chopped green onions.",
      recipeName: "Chicken Teriyaki",
      recipeImage: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recipeId: "chicken_04",
      recipeCategory: "Chicken",
      recipeOrigin: "Japanese",
      cookingDescription: "Marinate chicken in teriyaki sauce and grill until cooked.",
      recipeTags: "Grilled,Asian",
      ingredients: [
        {
          ingredientName: "Chicken",
          measure: "500g"
        },
        {
          ingredientName: "Teriyaki Sauce",
          measure: "1/2 cup"
        }
      ],
    },
    {
      idCategory: "2",
      idFood:'11',
      recipeInstructions:"To make Chicken Fajitas, heat 1 tablespoon of oil in a large skillet over medium heat, then cook 2 boneless, skinless chicken breasts, sliced into thin strips, seasoned with 1 teaspoon of chili powder, 1 teaspoon of cumin, 1/2 teaspoon of paprika, salt, and pepper. Cook the chicken for 5-6 minutes until browned and cooked through. Remove the chicken from the skillet and set aside. In the same pan, sauté 1 sliced onion and 2 sliced bell peppers for about 4-5 minutes until softened. Return the chicken to the skillet and toss to combine with the vegetables. Serve the fajitas with warm tortillas and your choice of toppings like guacamole, sour cream, salsa, and cheese.",
      category:'Chicken',
      recipeName: "Chicken Fajitas",
      recipeImage: "https://images.unsplash.com/photo-1689773976415-293dd893f77e?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recipeId: "chicken_05",
      recipeCategory: "Chicken",
      recipeOrigin: "Mexican",
      cookingDescription: "Cook chicken with bell peppers and onions, serve in tortillas.",
      recipeTags: "Mexican,Spicy",
      ingredients: [
        {
          ingredientName: "Chicken",
          measure: "500g"
        },
        {
          ingredientName: "Bell Peppers",
          measure: "2 sliced"
        },
        {
          ingredientName: "Onions",
          measure: "1 sliced"
        }
      ],
    },
    {
      idCategory: "2",
      idFood:'12',
      recipeInstructions:"To make a Chicken Caesar Salad, start by grilling or pan-searing 2 boneless, skinless chicken breasts seasoned with salt and pepper until cooked through, about 6-7 minutes per side, then let them rest before slicing. In a large bowl, combine 6 cups of chopped romaine lettuce, the sliced chicken, and 1/2 cup of grated Parmesan cheese. For the dressing, whisk together 1/4 cup of mayonnaise, 2 tablespoons of lemon juice, 1 teaspoon of Dijon mustard, 1 minced garlic clove, and salt and pepper to taste. Drizzle the dressing over the salad and toss gently to combine. Top with croutons and extra Parmesan before serving.",
      category:'Chicken',
      recipeName: "Chicken Caesar Salad",
      recipeImage: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recipeId: "chicken_06",
      recipeCategory: "Chicken",
      recipeOrigin: "American",
      cookingDescription: "Grill chicken and toss with romaine lettuce, croutons, and Caesar dressing.",
      recipeTags: "Salad,Healthy",
      ingredients: [
        {
          ingredientName: "Chicken Breast",
          measure: "2 grilled"
        },
        {
          ingredientName: "Romaine Lettuce",
          measure: "1 head chopped"
        },
        {
          ingredientName: "Croutons",
          measure: "1 cup"
        },
        {
          ingredientName: "Caesar Dressing",
          measure: "1/4 cup"
        }
      ],
    },
    {
      idCategory: "2",
      idFood:'13',
      recipeInstructions:"To make Buffalo Chicken Wings, preheat your oven to 200°C (400°F) or heat oil in a deep fryer. If using the oven, line a baking sheet with aluminum foil and place a wire rack on top. Toss 1 kg of chicken wings with salt, pepper, and 1 teaspoon of baking powder for extra crispiness, then arrange them in a single layer on the rack. Bake for about 40-45 minutes, turning halfway, until golden and crispy. Meanwhile, in a saucepan, melt 1/2 cup of unsalted butter and whisk in 1/2 cup of hot sauce (like Frank's RedHot) and 1 tablespoon of vinegar. Once the wings are done, toss them in the Buffalo sauce until well coated. Serve hot with celery sticks and blue cheese or ranch dressing for dipping.",
      category:'Chicken',
      recipeName: "Buffalo Chicken Wings",
      recipeImage: "https://images.unsplash.com/photo-1608039755401-742074f0548d?q=80&w=1935&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recipeId: "chicken_07",
      recipeCategory: "Chicken",
      recipeOrigin: "American",
      cookingDescription: "Deep-fry chicken wings and toss in buffalo sauce.",
      recipeTags: "Spicy,Fried",
      ingredients: [
        {
          ingredientName: "Chicken Wings",
          measure: "12 pieces"
        },
        {
          ingredientName: "Buffalo Sauce",
          measure: "1/2 cup"
        }
      ],
    },
    {
      idCategory: "2",
      idFood:'14',
      recipeInstructions:"To make Chicken and Rice, heat 2 tablespoons of oil in a large skillet over medium heat, then season 4 bone-in, skin-on chicken thighs with salt and pepper and brown them on both sides for about 5-7 minutes. Remove the chicken and set aside. In the same skillet, add 1 chopped onion and 2 minced garlic cloves, sautéing until the onion is translucent. Stir in 1 cup of long-grain rice, allowing it to toast for 1-2 minutes. Add 2 cups of chicken broth, 1 teaspoon of paprika, and the browned chicken thighs back to the skillet. Bring to a simmer, cover, and reduce the heat to low, cooking for 20-25 minutes or until the rice is tender and the chicken is cooked through. Fluff the rice with a fork, garnish with chopped parsley, and serve hot.",
      category:'Chicken',
      recipeName: "Chicken and Rice",
      recipeImage: "https://images.unsplash.com/photo-1617651523904-8768096faf40?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      recipeId: "chicken_08",
      recipeCategory: "Chicken",
      recipeOrigin: "American",
      cookingDescription: "Cook chicken with rice and seasonings in a single pot.",
      recipeTags: "Comfort Food,One-Pot",
      ingredients: [
        {
          ingredientName: "Chicken",
          measure: "500g"
        },
        {
          ingredientName: "Rice",
          measure: "1 cup"
        },
        {
          ingredientName: "Chicken Broth",
          measure: "2 cups"
        }
      ],
    },
    // Start Enter from here by own

    // Dessert items
    {
  idCategory: "3",
  idFood: '15',
  category: 'Dessert',
  recipeName: "Chocolate Soufflé",
  recipeImage: "https://images.unsplash.com/photo-1579950706032-470de79ba8c7?q=80&w=1887&auto=format&fit=crop",
  recipeId: "dessert_01",
  recipeCategory: "Dessert",
  recipeOrigin: "French",
  cookingDescription: "A light, airy, and decadent French classic with a rich molten center.",
  recipeTags: "Gourmet,Chocolate,Baking",
  recipeInstructions: "Preheat oven to 375°F. Coat ramekins with butter and sugar. Melt 100g dark chocolate with 3 tbsp butter. In a separate bowl, whisk 3 egg yolks into the chocolate mixture. In another bowl, beat 3 egg whites with 1/4 cup sugar until stiff peaks form. Gently fold the whites into the chocolate. Pour into ramekins and bake for 12-15 minutes until risen. Serve immediately.",
  ingredients: [
    { ingredientName: "Dark Chocolate", measure: "100g" },
    { ingredientName: "Eggs", measure: "3 large" },
    { ingredientName: "Sugar", measure: "1/4 cup" },
    { ingredientName: "Butter", measure: "3 tbsp" }
  ],
},
{
  idCategory: "3",
  idFood: '16',
  category: 'Dessert',
  recipeName: "Classic New York Cheesecake",
  recipeImage: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=2070&auto=format&fit=crop",
  recipeId: "dessert_02",
  recipeCategory: "Dessert",
  recipeOrigin: "American",
  cookingDescription: "A rich, creamy, and dense cheesecake with a graham cracker crust and a hint of lemon.",
  recipeTags: "Creamy,Classic,Decadent",
  recipeInstructions: "Mix 1.5 cups graham cracker crumbs with 5 tbsp melted butter and press into a pan. Beat 900g cream cheese with 1 cup sugar, 1 cup sour cream, and 3 eggs until smooth. Stir in 1 tsp vanilla and 1 tsp lemon zest. Pour over the crust and bake at 325°F for 1 hour. Chill in the refrigerator for at least 6 hours before serving.",
  ingredients: [
    { ingredientName: "Cream Cheese", measure: "900g" },
    { ingredientName: "Graham Cracker Crumbs", measure: "1.5 cups" },
    { ingredientName: "Eggs", measure: "3 large" },
    { ingredientName: "Sugar", measure: "1 cup" }
  ],
},
{
  idCategory: "3",
  idFood: '17',
  category: 'Dessert',
  recipeName: "Mango Sticky Rice",
  recipeImage: "https://images.unsplash.com/photo-1560684352-8497838a2229?q=80&w=1928&auto=format&fit=crop",
  recipeId: "dessert_03",
  recipeCategory: "Dessert",
  recipeOrigin: "Thai",
  cookingDescription: "A traditional Thai dessert featuring sweet glutinous rice, fresh mango, and salty-sweet coconut sauce.",
  recipeTags: "Vegan,Fruit,Asian",
  recipeInstructions: "Soak 1 cup glutinous rice for 4 hours, then steam for 20 minutes. In a pan, simmer 1 cup coconut milk with 1/2 cup sugar and a pinch of salt. Pour half of the coconut mixture over the warm rice and let it absorb for 30 minutes. Serve the rice with sliced ripe mangoes and drizzle the remaining coconut sauce over the top.",
  ingredients: [
    { ingredientName: "Glutinous Rice", measure: "1 cup" },
    { ingredientName: "Ripe Mango", measure: "2 sliced" },
    { ingredientName: "Coconut Milk", measure: "1 cup" },
    { ingredientName: "Sugar", measure: "1/2 cup" }
  ],
},

    // Lamb id Category 4
    {
  idCategory: "4",
  idFood: '18',
  category: 'Lamb',
  recipeName: "Grilled Lamb Chops with Rosemary",
  recipeImage: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop",
  recipeId: "lamb_01",
  recipeCategory: "Lamb",
  recipeOrigin: "Mediterranean",
  cookingDescription: "Tender lamb chops marinated in garlic, lemon, and fresh rosemary, then grilled to perfection.",
  recipeTags: "Grilled,High-Protein,Mediterranean",
  recipeInstructions: "In a small bowl, mix 2 tbsp olive oil, 2 minced garlic cloves, 1 tbsp chopped fresh rosemary, and the juice of half a lemon. Rub the mixture over 4 lamb chops and let marinate for at least 30 minutes. Preheat your grill or skillet to medium-high heat. Grill the chops for about 3-4 minutes per side for medium-rare. Let the meat rest for 5 minutes before serving.",
  ingredients: [
    {
      ingredientName: "Lamb Chops",
      measure: "4 pieces"
    },
    {
      ingredientName: "Garlic",
      measure: "2 cloves minced"
    },
    {
      ingredientName: "Fresh Rosemary",
      measure: "1 tbsp chopped"
    },
    {
      ingredientName: "Olive Oil",
      measure: "2 tbsp"
    }
  ],
},
    // Miscellaneous id Category 5
    {
  idCategory: "5",
  idFood: '16',
  category: 'Miscellaneous',
  recipeName: "Classic Egg Salad",
  recipeImage: "https://images.unsplash.com/photo-1592415499556-74fcb9f18667?q=80&w=1925&auto=format&fit=crop",
  recipeId: "misc_01",
  recipeCategory: "Miscellaneous",
  recipeOrigin: "French",
  cookingDescription: "A creamy and protein-packed egg salad perfect for sandwiches.",
  recipeTags: "Quick,Salad,Egg",
  recipeInstructions: "Boil 6 large eggs for 9-12 minutes until hard-boiled. Cool in an ice bath, peel, and chop. In a medium bowl, combine the eggs with 1/4 cup mayonnaise, 1 tsp Dijon mustard, and 1 tbsp chopped chives. Season with salt and pepper to taste. Mix gently until well combined and serve on toasted bread.",
  ingredients: [
    { ingredientName: "Hard-boiled Eggs", measure: "6 large" },
    { ingredientName: "Mayonnaise", measure: "1/4 cup" },
    { ingredientName: "Dijon Mustard", measure: "1 tsp" },
    { ingredientName: "Chives", measure: "1 tbsp" }
  ],
},
{
  idCategory: "5",
  idFood: '17',
  category: 'Miscellaneous',
  recipeName: "Crispy Roasted Chickpeas",
  recipeImage: "https://images.unsplash.com/photo-1515543904379-3d757afe72e2?q=80&w=1888&auto=format&fit=crop",
  recipeId: "misc_02",
  recipeCategory: "Miscellaneous",
  recipeOrigin: "Middle Eastern",
  cookingDescription: "Crunchy, spicy, and high-protein snack that is completely addictive.",
  recipeTags: "Snack,Vegan,Healthy",
  recipeInstructions: "Preheat oven to 400°F (200°C). Rinse and drain chickpeas, then pat them thoroughly dry with a paper towel. Toss with olive oil, salt, 1 tsp cumin, and 1/2 tsp chili powder. Spread in a single layer on a baking sheet and roast for 20-30 minutes until golden and crunchy. Let cool completely to maximize crispiness.",
  ingredients: [
    { ingredientName: "Chickpeas", measure: "1 can (400g)" },
    { ingredientName: "Olive Oil", measure: "2 tbsp" },
    { ingredientName: "Cumin", measure: "1 tsp" },
    { ingredientName: "Chili Powder", measure: "1/2 tsp" }
  ],
},
{
  idCategory: "5",
  idFood: '18',
  category: 'Miscellaneous',
  recipeName: "Grilled Cheese & Tomato Soup",
  recipeImage: "https://images.unsplash.com/photo-1529589260072-4a165aa0504e?q=80&w=2070&auto=format&fit=crop",
  recipeId: "misc_03",
  recipeCategory: "Miscellaneous",
  recipeOrigin: "American",
  cookingDescription: "The ultimate comfort food pairing for a rainy afternoon.",
  recipeTags: "Comfort,Vegetarian",
  recipeInstructions: "Butter two slices of sourdough bread. Place one slice butter-side down in a skillet, add two slices of sharp cheddar cheese, and top with the second slice butter-side up. Grill until golden brown and cheese is melted. Serve alongside a warm bowl of creamy tomato basil soup.",
  ingredients: [
    { ingredientName: "Sourdough Bread", measure: "2 slices" },
    { ingredientName: "Cheddar Cheese", measure: "2 slices" },
    { ingredientName: "Butter", measure: "1 tbsp" },
    { ingredientName: "Tomato Soup", measure: "1 bowl" }
  ],
},
{
  idCategory: "5",
  idFood: '19',
  category: 'Miscellaneous',
  recipeName: "Homemade Guacamole",
  recipeImage: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1887&auto=format&fit=crop",
  recipeId: "misc_04",
  recipeCategory: "Miscellaneous",
  recipeOrigin: "Mexican",
  cookingDescription: "Fresh and creamy avocado dip with a zesty citrus kick.",
  recipeTags: "Dip,Vegan,Party",
  recipeInstructions: "In a medium bowl, mash 3 ripe avocados with a fork. Stir in 1/2 finely chopped red onion, 1 minced garlic clove, 1 diced tomato, and a handful of fresh cilantro. Add the juice of 1 lime and a pinch of salt. Mix well and serve immediately with tortilla chips.",
  ingredients: [
    { ingredientName: "Ripe Avocados", measure: "3" },
    { ingredientName: "Red Onion", measure: "1/2 chopped" },
    { ingredientName: "Lime", measure: "1 juiced" },
    { ingredientName: "Cilantro", measure: "1/4 cup" }
  ],
},
{
  idCategory: "5",
  idFood: '20',
  category: 'Miscellaneous',
  recipeName: "Pesto Pasta Salad",
  recipeImage: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=1994&auto=format&fit=crop",
  recipeId: "misc_05",
  recipeCategory: "Miscellaneous",
  recipeOrigin: "Italian",
  cookingDescription: "A cold pasta dish tossed in aromatic basil pesto and cherry tomatoes.",
  recipeTags: "Pasta,Vegetarian,Cold",
  recipeInstructions: "Cook fusilli pasta in salted boiling water until al dente. Drain and rinse with cold water. In a large bowl, toss the pasta with 1/2 cup basil pesto, 1 cup halved cherry tomatoes, and 1/2 cup mini mozzarella balls. Garnish with fresh basil leaves and toasted pine nuts before serving.",
  ingredients: [
    { ingredientName: "Fusilli Pasta", measure: "250g" },
    { ingredientName: "Basil Pesto", measure: "1/2 cup" },
    { ingredientName: "Cherry Tomatoes", measure: "1 cup" },
    { ingredientName: "Mozzarella Balls", measure: "1/2 cup" }
  ],
},
    // Pasta id Category 6
    {
  idCategory: "6",
  idFood: '21',
  category: 'Pasta',
  recipeName: "Spaghetti Aglio e Olio",
  recipeImage: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=2070&auto=format&fit=crop",
  recipeId: "pasta_01",
  recipeCategory: "Pasta",
  recipeOrigin: "Italian",
  cookingDescription: "A traditional Neapolitan pasta dish made with garlic, oil, and chili flakes.",
  recipeTags: "Simple,Vegan,Classic",
  recipeInstructions: "Cook 200g spaghetti in salted boiling water until al dente. While the pasta cooks, heat 1/4 cup extra virgin olive oil in a pan over medium heat. Add 4 thinly sliced garlic cloves and 1/2 tsp red chili flakes, sautéing until the garlic is golden but not burnt. Reserve some pasta water, then toss the spaghetti directly into the oil. Add a splash of pasta water and fresh parsley, tossing until emulsified. Serve immediately.",
  ingredients: [
    { ingredientName: "Spaghetti", measure: "200g" },
    { ingredientName: "Extra Virgin Olive Oil", measure: "1/4 cup" },
    { ingredientName: "Garlic", measure: "4 cloves" },
    { ingredientName: "Red Chili Flakes", measure: "1/2 tsp" }
  ],
},
{
  idCategory: "6",
  idFood: '22',
  category: 'Pasta',
  recipeName: "Creamy Fettuccine Carbonara",
  recipeImage: "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=2071&auto=format&fit=crop",
  recipeId: "pasta_02",
  recipeCategory: "Pasta",
  recipeOrigin: "Italian",
  cookingDescription: "A rich and silky pasta dish featuring guanciale, eggs, and Pecorino Romano.",
  recipeTags: "Creamy,Meat,Dinner",
  recipeInstructions: "Whisk 2 large eggs and 50g grated Pecorino Romano in a bowl. Sauté 100g diced guanciale or pancetta in a skillet until crispy. Cook 200g fettuccine until al dente. Remove the skillet from heat, add the pasta and a splash of pasta water. Quickly pour in the egg mixture, tossing vigorously so the residual heat creates a creamy sauce without scrambling the eggs. Season with plenty of black pepper.",
  ingredients: [
    { ingredientName: "Fettuccine", measure: "200g" },
    { ingredientName: "Eggs", measure: "2 large" },
    { ingredientName: "Pecorino Romano", measure: "50g" },
    { ingredientName: "Guanciale", measure: "100g" }
  ],
},
{
  idCategory: "6",
  idFood: '23',
  category: 'Pasta',
  recipeName: "Penne alla Norma",
  recipeImage: "https://images.unsplash.com/photo-1551892374-ecf8754cf8b0?q=80&w=1964&auto=format&fit=crop",
  recipeId: "pasta_03",
  recipeCategory: "Pasta",
  recipeOrigin: "Sicilian",
  cookingDescription: "A vegetarian Sicilian favorite with fried eggplant and salted ricotta.",
  recipeTags: "Vegetarian,Eggplant,Authentic",
  recipeInstructions: "Cube 1 medium eggplant, salt it to remove moisture, then fry in olive oil until golden. In a separate pan, simmer 400g tomato purée with 2 garlic cloves. Cook 200g penne until al dente. Toss the pasta with the tomato sauce and fried eggplant. Top with a generous amount of grated Ricotta Salata and fresh basil leaves.",
  ingredients: [
    { ingredientName: "Penne Pasta", measure: "200g" },
    { ingredientName: "Eggplant", measure: "1 medium" },
    { ingredientName: "Tomato Purée", measure: "400g" },
    { ingredientName: "Ricotta Salata", measure: "50g" }
  ],
},
{
  idCategory: "6",
  idFood: '24',
  category: 'Pasta',
  recipeName: "Seafood Linguine",
  recipeImage: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=2070&auto=format&fit=crop",
  recipeId: "pasta_04",
  recipeCategory: "Pasta",
  recipeOrigin: "Mediterranean",
  cookingDescription: "Linguine tossed with a medley of fresh seafood in a light white wine sauce.",
  recipeTags: "Seafood,Gourmet,Fresh",
  recipeInstructions: "Sauté 2 minced garlic cloves in olive oil. Add 150g shrimp, 100g mussels, and 100g calamari rings. Pour in 1/2 cup dry white wine and simmer until mussels open. Cook 200g linguine until al dente. Combine the pasta with the seafood mixture, add a squeeze of lemon juice, and finish with fresh parsley and a drizzle of olive oil.",
  ingredients: [
    { ingredientName: "Linguine", measure: "200g" },
    { ingredientName: "Mixed Seafood", measure: "350g" },
    { ingredientName: "White Wine", measure: "1/2 cup" },
    { ingredientName: "Lemon", measure: "1/2" }
  ],
},
{
  idCategory: "6",
  idFood: '25',
  category: 'Pasta',
  recipeName: "Classic Beef Lasagna",
  recipeImage: "https://images.unsplash.com/photo-1619895092538-128341789043?q=80&w=2070&auto=format&fit=crop",
  recipeId: "pasta_05",
  recipeCategory: "Pasta",
  recipeOrigin: "Italian-American",
  cookingDescription: "Layers of pasta, rich meat sauce, and creamy béchamel baked to perfection.",
  recipeTags: "Baked,Hearty,Family",
  recipeInstructions: "Prepare a bolognese sauce with 500g ground beef and tomato sauce. Make a béchamel with butter, flour, and milk. In a baking dish, layer lasagna sheets, meat sauce, and béchamel. Repeat for 3-4 layers. Top with a heavy layer of mozzarella and parmesan cheese. Bake at 375°F (190°C) for 45 minutes until bubbly and golden brown.",
  ingredients: [
    { ingredientName: "Lasagna Sheets", measure: "12 pieces" },
    { ingredientName: "Ground Beef", measure: "500g" },
    { ingredientName: "Mozzarella", measure: "200g" },
    { ingredientName: "Tomato Sauce", measure: "500ml" }
  ],
},
{
  idCategory: "6",
  idFood: '26',
  category: 'Pasta',
  recipeName: "Fusilli with Basil Pesto",
  recipeImage: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?q=80&w=1994&auto=format&fit=crop",
  recipeId: "pasta_06",
  recipeCategory: "Pasta",
  recipeOrigin: "Italian",
  cookingDescription: "Short spiral pasta coated in fresh, vibrant homemade basil pesto.",
  recipeTags: "Vegetarian,Quick,Nutty",
  recipeInstructions: "Blend 2 cups fresh basil, 1/2 cup parmesan, 1/3 cup pine nuts, 2 garlic cloves, and 1/2 cup olive oil until smooth. Cook 200g fusilli in salted water. Drain and toss with the pesto (do not heat the pesto directly to maintain color). Add halved cherry tomatoes and extra pine nuts for texture.",
  ingredients: [
    { ingredientName: "Fusilli Pasta", measure: "200g" },
    { ingredientName: "Fresh Basil", measure: "2 cups" },
    { ingredientName: "Pine Nuts", measure: "1/3 cup" },
    { ingredientName: "Parmesan", measure: "1/2 cup" }
  ],
},
{
  idCategory: "6",
  idFood: '27',
  category: 'Pasta',
  recipeName: "Macaroni and Cheese",
  recipeImage: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=2070&auto=format&fit=crop",
  recipeId: "pasta_07",
  recipeCategory: "Pasta",
  recipeOrigin: "American",
  cookingDescription: "The ultimate cheesy comfort food featuring a smooth, sharp cheddar sauce.",
  recipeTags: "Cheese,Comfort,Kids",
  recipeInstructions: "Cook 200g elbow macaroni. In a saucepan, melt 2 tbsp butter, whisk in 2 tbsp flour, then slowly add 1.5 cups milk until thickened. Stir in 2 cups shredded sharp cheddar until melted. Toss the pasta into the cheese sauce. Optionally, top with breadcrumbs and bake for 15 minutes for a crispy finish.",
  ingredients: [
    { ingredientName: "Elbow Macaroni", measure: "200g" },
    { ingredientName: "Sharp Cheddar", measure: "2 cups" },
    { ingredientName: "Milk", measure: "1.5 cups" },
    { ingredientName: "Butter", measure: "2 tbsp" }
  ],
},
    // Pork id Category 7
    {
  idCategory: "7",
  idFood: '28',
  category: 'Pork',
  recipeName: "Honey Garlic Pork Chops",
  recipeImage: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=2076&auto=format&fit=crop",
  recipeId: "pork_01",
  recipeCategory: "Pork",
  recipeOrigin: "American",
  cookingDescription: "Succulent pork chops seared to perfection and glazed with a sweet and savory honey garlic sauce.",
  recipeTags: "Easy,Dinner,Sweet",
  recipeInstructions: "Season 4 pork chops with salt, pepper, and garlic powder. Heat 1 tbsp olive oil in a large skillet over medium-high heat. Sear pork chops until golden brown (about 3-5 minutes per side). Remove and set aside. In the same pan, add 1/3 cup honey, 2 tbsp soy sauce, and 3 cloves minced garlic. Simmer until thickened. Return pork to the pan, baste with sauce, and serve immediately.",
  ingredients: [
    { ingredientName: "Pork Chops", measure: "4 bone-in" },
    { ingredientName: "Honey", measure: "1/3 cup" },
    { ingredientName: "Soy Sauce", measure: "2 tbsp" },
    { ingredientName: "Garlic", measure: "3 cloves minced" }
  ],
},
{
  idCategory: "7",
  idFood: '29',
  category: 'Pork',
  recipeName: "BBQ Pulled Pork",
  recipeImage: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=1935&auto=format&fit=crop",
  recipeId: "pork_02",
  recipeCategory: "Pork",
  recipeOrigin: "American",
  cookingDescription: "Slow-cooked pork shoulder shredded and tossed in a smoky barbecue sauce.",
  recipeTags: "Slow-Cooked,Meat,Classic",
  recipeInstructions: "Rub a 1.5kg pork shoulder with a mix of brown sugar, paprika, onion powder, and cumin. Place in a slow cooker with 1/2 cup apple cider vinegar and 1/2 cup water. Cook on low for 8 hours until the meat falls apart. Shred with two forks, removing excess fat. Stir in 1.5 cups of your favorite BBQ sauce and serve on brioche buns.",
  ingredients: [
    { ingredientName: "Pork Shoulder", measure: "1.5kg" },
    { ingredientName: "BBQ Sauce", measure: "1.5 cups" },
    { ingredientName: "Apple Cider Vinegar", measure: "1/2 cup" },
    { ingredientName: "Brown Sugar", measure: "2 tbsp" }
  ],
},
{
  idCategory: "7",
  idFood: '30',
  category: 'Pork',
  recipeName: "Pork Schnitzel",
  recipeImage: "https://images.unsplash.com/photo-1599923262651-ed4c67aa326a?q=80&w=1935&auto=format&fit=crop",
  recipeId: "pork_03",
  recipeCategory: "Pork",
  recipeOrigin: "German",
  cookingDescription: "Thinly pounded pork cutlets, breaded and fried until golden and crispy.",
  recipeTags: "Fried,Crispy,Traditional",
  recipeInstructions: "Pound 4 pork cutlets to 1/4 inch thickness. Dredge each in flour, then dip in beaten eggs, and finally coat with breadcrumbs. Heat 1/2 cup oil in a skillet. Fry cutlets for 3-4 minutes per side until golden brown. Serve with lemon wedges and a side of potato salad.",
  ingredients: [
    { ingredientName: "Pork Cutlets", measure: "4 pieces" },
    { ingredientName: "Breadcrumbs", measure: "1 cup" },
    { ingredientName: "Eggs", measure: "2 beaten" },
    { ingredientName: "Lemon", measure: "1 sliced" }
  ],
},
{
  idCategory: "7",
  idFood: '31',
  category: 'Pork',
  recipeName: "Sweet and Sour Pork",
  recipeImage: "https://images.unsplash.com/photo-1525755662778-989d0524087e?q=80&w=1975&auto=format&fit=crop",
  recipeId: "pork_04",
  recipeCategory: "Pork",
  recipeOrigin: "Chinese",
  cookingDescription: "Crispy pork chunks tossed with pineapple, bell peppers, and a vibrant tangy sauce.",
  recipeTags: "Asian,Stir-Fry,Tangy",
  recipeInstructions: "Coat 500g cubed pork in cornstarch and deep fry until crispy. In a separate wok, sauté 1 bell pepper and 1/2 cup pineapple chunks. Stir in a sauce made of 1/4 cup ketchup, 2 tbsp vinegar, and 2 tbsp sugar. Add the pork back into the wok and toss quickly to coat. Serve over steamed white rice.",
  ingredients: [
    { ingredientName: "Pork Tenderloin", measure: "500g cubed" },
    { ingredientName: "Pineapple", measure: "1/2 cup" },
    { ingredientName: "Bell Pepper", measure: "1 sliced" },
    { ingredientName: "Cornstarch", measure: "1/2 cup" }
  ],
},
{
  idCategory: "7",
  idFood: '32',
  category: 'Pork',
  recipeName: "Herb-Crusted Pork Tenderloin",
  recipeImage: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop",
  recipeId: "pork_05",
  recipeCategory: "Pork",
  recipeOrigin: "French",
  cookingDescription: "Lean pork tenderloin roasted with a fragrant crust of fresh rosemary, thyme, and garlic.",
  recipeTags: "Roasted,Healthy,Elegant",
  recipeInstructions: "Preheat oven to 400°F (200°C). Mix 2 tbsp olive oil with 1 tbsp each of chopped rosemary, thyme, and minced garlic. Rub the mixture over a 1lb pork tenderloin. Sear the meat in a hot pan for 2 minutes on all sides, then transfer to the oven. Roast for 15-20 minutes. Let rest for 10 minutes before slicing.",
  ingredients: [
    { ingredientName: "Pork Tenderloin", measure: "1lb" },
    { ingredientName: "Rosemary", measure: "1 tbsp" },
    { ingredientName: "Thyme", measure: "1 tbsp" },
    { ingredientName: "Garlic", measure: "2 cloves minced" }
  ],
},
{
  idCategory: "7",
  idFood: '33',
  category: 'Pork',
  recipeName: "Crispy Pork Belly (Lechon Kawali)",
  recipeImage: "https://images.unsplash.com/photo-1551106652-a5bcf4b29ab6?q=80&w=1965&auto=format&fit=crop",
  recipeId: "pork_06",
  recipeCategory: "Pork",
  recipeOrigin: "Filipino",
  cookingDescription: "Boiled and deep-fried pork belly slabs that are incredibly crunchy on the outside and tender inside.",
  recipeTags: "Crispy,Fried,Rich",
  recipeInstructions: "Boil 1kg pork belly in water with salt, peppercorns, and bay leaves for 45 minutes. Drain and let it dry completely in the fridge for 4 hours. Deep fry the whole slab in hot oil until the skin is blistered and golden. Chop into bite-sized pieces and serve with a soy-vinegar dipping sauce.",
  ingredients: [
    { ingredientName: "Pork Belly", measure: "1kg" },
    { ingredientName: "Bay Leaves", measure: "3 pieces" },
    { ingredientName: "Peppercorns", measure: "1 tbsp" },
    { ingredientName: "Salt", measure: "2 tbsp" }
  ],
},
{
  idCategory: "7",
  idFood: '34',
  category: 'Pork',
  recipeName: "Pork Ramen",
  recipeImage: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=1964&auto=format&fit=crop",
  recipeId: "pork_07",
  recipeCategory: "Pork",
  recipeOrigin: "Japanese",
  cookingDescription: "Savory noodle soup with tender pork slices, soft-boiled egg, and green onions.",
  recipeTags: "Soup,Noodles,Asian",
  recipeInstructions: "Simmer 1 liter of pork broth with ginger and garlic. Prepare ramen noodles according to package instructions. Thinly slice 200g of cooked pork tenderloin or chashu. Assemble the bowl by adding noodles, pouring in hot broth, and topping with pork slices, a soft-boiled egg, and chopped green onions.",
  ingredients: [
    { ingredientName: "Ramen Noodles", measure: "2 portions" },
    { ingredientName: "Pork Broth", measure: "1 liter" },
    { ingredientName: "Cooked Pork", measure: "200g sliced" },
    { ingredientName: "Soft-boiled Egg", measure: "2 halves" }
  ],
},
    // Seafood id Category 8
    {
  idCategory: "8",
  idFood: '35',
  category: 'Seafood',
  recipeName: "Lemon Garlic Butter Shrimp",
  recipeImage: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?q=80&w=1887&auto=format&fit=crop",
  recipeId: "seafood_01",
  recipeCategory: "Seafood",
  recipeOrigin: "Mediterranean",
  cookingDescription: "Tender shrimp sautéed in a rich lemon-garlic butter sauce, finished with fresh parsley.",
  recipeTags: "Quick,Low-Carb,Garlic",
  recipeInstructions: "Heat 2 tbsp butter and 1 tbsp olive oil in a large skillet over medium-high heat. Add 500g of peeled and deveined shrimp, seasoning with salt and pepper. Sauté for 2-3 minutes until pink. Stir in 4 minced garlic cloves and cook for 1 minute. Add 2 tbsp lemon juice and fresh parsley. Toss to coat and serve immediately over pasta or rice.",
  ingredients: [
    { ingredientName: "Shrimp", measure: "500g" },
    { ingredientName: "Butter", measure: "2 tbsp" },
    { ingredientName: "Garlic", measure: "4 cloves minced" },
    { ingredientName: "Lemon Juice", measure: "2 tbsp" }
  ],
},
{
  idCategory: "8",
  idFood: '36',
  category: 'Seafood',
  recipeName: "Grilled Salmon with Asparagus",
  recipeImage: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1887&auto=format&fit=crop",
  recipeId: "seafood_02",
  recipeCategory: "Seafood",
  recipeOrigin: "American",
  cookingDescription: "Perfectly grilled salmon fillets served with charred asparagus and a hint of lemon.",
  recipeTags: "Healthy,Grilled,Omega-3",
  recipeInstructions: "Preheat grill to medium-high. Brush 2 salmon fillets and a bunch of asparagus with olive oil, salt, and pepper. Place salmon on the grill skin-side down and cook for 6-8 minutes. Flip once and cook for another 2 minutes. Grill asparagus for 4-5 minutes until tender. Serve with lemon wedges.",
  ingredients: [
    { ingredientName: "Salmon Fillets", measure: "2 pieces" },
    { ingredientName: "Asparagus", measure: "1 bunch" },
    { ingredientName: "Olive Oil", measure: "2 tbsp" },
    { ingredientName: "Lemon", measure: "1 sliced" }
  ],
},
{
  idCategory: "8",
  idFood: '37',
  category: 'Seafood',
  recipeName: "Classic Fish and Chips",
  recipeImage: "https://images.unsplash.com/photo-1579208575657-c595a05383b7?q=80&w=2070&auto=format&fit=crop",
  recipeId: "seafood_03",
  recipeCategory: "Seafood",
  recipeOrigin: "British",
  cookingDescription: "Crispy beer-battered white fish served with golden thick-cut fries.",
  recipeTags: "Fried,Comfort,Traditional",
  recipeInstructions: "Whisk 1 cup flour with 1 cup cold beer and a pinch of salt until smooth. Dredge 4 cod fillets in plain flour, then dip into the beer batter. Deep fry in 350°F oil for 5-7 minutes until golden and crispy. Serve hot with potato chips (fries), malt vinegar, and tartar sauce.",
  ingredients: [
    { ingredientName: "Cod Fillets", measure: "4 pieces" },
    { ingredientName: "Cold Beer", measure: "1 cup" },
    { ingredientName: "All-purpose Flour", measure: "1.5 cups" },
    { ingredientName: "Potatoes", measure: "3 large sliced" }
  ],
},
{
  idCategory: "8",
  idFood: '38',
  category: 'Seafood',
  recipeName: "Pan-Seared Scallops",
  recipeImage: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=1887&auto=format&fit=crop",
  recipeId: "seafood_04",
  recipeCategory: "Seafood",
  recipeOrigin: "French",
  cookingDescription: "Elegant, buttery scallops with a perfect golden crust, served over a pea purée.",
  recipeTags: "Gourmet,High-Protein,Elegant",
  recipeInstructions: "Pat 10-12 scallops completely dry with paper towels. Season with salt and pepper. Heat 1 tbsp oil in a stainless steel skillet until smoking. Add scallops and sear undisturbed for 2 minutes. Flip and add 1 tbsp butter, basting for 1 more minute. Serve immediately while hot and tender.",
  ingredients: [
    { ingredientName: "Sea Scallops", measure: "10-12 large" },
    { ingredientName: "Butter", measure: "1 tbsp" },
    { ingredientName: "Olive Oil", measure: "1 tbsp" },
    { ingredientName: "Black Pepper", measure: "pinch" }
  ],
},
{
  idCategory: "8",
  idFood: '39',
  category: 'Seafood',
  recipeName: "Thai Green Curry Mussels",
  recipeImage: "https://images.unsplash.com/photo-1533682805518-48d1f5b8cd3a?q=80&w=1887&auto=format&fit=crop",
  recipeId: "seafood_05",
  recipeCategory: "Seafood",
  recipeOrigin: "Thai",
  cookingDescription: "Fresh mussels steamed in a fragrant and spicy green curry coconut broth.",
  recipeTags: "Spicy,Asian,Steamed",
  recipeInstructions: "Sauté 2 tbsp green curry paste in a large pot with 1 tbsp oil. Pour in 1 can of coconut milk and 1/2 cup chicken stock. Bring to a simmer. Add 1kg of cleaned mussels. Cover and steam for 5-7 minutes until all mussels have opened. Discard any that stay closed. Garnish with fresh cilantro and lime juice.",
  ingredients: [
    { ingredientName: "Mussels", measure: "1kg" },
    { ingredientName: "Green Curry Paste", measure: "2 tbsp" },
    { ingredientName: "Coconut Milk", measure: "1 can" },
    { ingredientName: "Cilantro", measure: "1 handful" }
  ],
},
{
  idCategory: "8",
  idFood: '40',
  category: 'Seafood',
  recipeName: "Cajun Seafood Boil",
  recipeImage: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?q=80&w=1887&auto=format&fit=crop",
  recipeId: "seafood_06",
  recipeCategory: "Seafood",
  recipeOrigin: "Southern American",
  cookingDescription: "A hearty feast of shrimp, crab legs, corn, and potatoes tossed in spicy Cajun butter.",
  recipeTags: "Spicy,Family-Style,Feast",
  recipeInstructions: "Boil 2 sliced corn cobs and 4 halved potatoes in a large pot with Cajun seasoning for 10 minutes. Add 500g crab legs and 500g shrimp. Cook for another 5 minutes until seafood is done. Drain and toss in a mixture of melted butter, minced garlic, and extra Cajun spice. Serve on newspaper for an authentic experience.",
  ingredients: [
    { ingredientName: "Shrimp & Crab", measure: "1kg combined" },
    { ingredientName: "Corn on the Cob", measure: "2 pieces" },
    { ingredientName: "Red Potatoes", measure: "4 small" },
    { ingredientName: "Cajun Seasoning", measure: "3 tbsp" }
  ],
},
{
  idCategory: "8",
  idFood: '41',
  category: 'Seafood',
  recipeName: "Tuna Poke Bowl",
  recipeImage: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1887&auto=format&fit=crop",
  recipeId: "seafood_07",
  recipeCategory: "Seafood",
  recipeOrigin: "Hawaiian",
  cookingDescription: "Fresh raw tuna marinated in soy and ginger, served over rice with avocado and edamame.",
  recipeTags: "Raw,Fresh,Healthy",
  recipeInstructions: "Cube 300g of sushi-grade tuna. Marinate in 2 tbsp soy sauce, 1 tsp sesame oil, and 1 tsp grated ginger for 15 minutes. Serve over a bowl of steamed sushi rice. Top with sliced avocado, edamame beans, shredded carrots, and a sprinkle of sesame seeds.",
  ingredients: [
    { ingredientName: "Sushi-grade Tuna", measure: "300g" },
    { ingredientName: "Soy Sauce", measure: "2 tbsp" },
    { ingredientName: "Sushi Rice", measure: "1 cup cooked" },
    { ingredientName: "Avocado", measure: "1/2 sliced" }
  ],
},
    // Side id Category 9
      {
  idCategory: "9",
  idFood: '42',
  category: 'Side',
  recipeName: "Garlic Mashed Potatoes",
  recipeImage: "https://images.unsplash.com/photo-1518013030407-3d08333c4237?q=80&w=2070&auto=format&fit=crop",
  recipeId: "side_01",
  recipeCategory: "Side",
  recipeOrigin: "American",
  cookingDescription: "Creamy, buttery mashed potatoes infused with roasted garlic and fresh chives.",
  recipeTags: "Comfort,Vegetarian,Classic",
  recipeInstructions: "Peel and cube 1kg of Yukon Gold potatoes. Boil in salted water for 15-20 minutes until tender. While boiling, sauté 4 minced garlic cloves in 50g of butter. Drain potatoes and mash with the garlic butter, 1/2 cup of warm milk, and salt. Stir in fresh chives and serve hot.",
  ingredients: [
    { ingredientName: "Yukon Gold Potatoes", measure: "1kg" },
    { ingredientName: "Butter", measure: "50g" },
    { ingredientName: "Milk", measure: "1/2 cup" },
    { ingredientName: "Garlic", measure: "4 cloves" }
  ],
},
{
  idCategory: "9",
  idFood: '43',
  category: 'Side',
  recipeName: "Honey Glazed Carrots",
  recipeImage: "https://images.unsplash.com/photo-1590779033100-9f60705a013d?q=80&w=1887&auto=format&fit=crop",
  recipeId: "side_02",
  recipeCategory: "Side",
  recipeOrigin: "British",
  cookingDescription: "Tender-crisp baby carrots tossed in a sweet honey and balsamic glaze.",
  recipeTags: "Vegetable,Healthy,Sweet",
  recipeInstructions: "Steam or boil 500g of baby carrots for 5-7 minutes. In a small pan, melt 1 tbsp butter and whisk in 2 tbsp honey and 1 tsp balsamic vinegar. Toss the carrots in the glaze over medium heat for 2 minutes until coated and glossy. Garnish with fresh parsley.",
  ingredients: [
    { ingredientName: "Baby Carrots", measure: "500g" },
    { ingredientName: "Honey", measure: "2 tbsp" },
    { ingredientName: "Butter", measure: "1 tbsp" },
    { ingredientName: "Balsamic Vinegar", measure: "1 tsp" }
  ],
},
{
  idCategory: "9",
  idFood: '44',
  category: 'Side',
  recipeName: "Crispy Potato Wedges",
  recipeImage: "https://images.unsplash.com/photo-1567423285116-444f6863148e?q=80&w=1932&auto=format&fit=crop",
  recipeId: "side_03",
  recipeCategory: "Side",
  recipeOrigin: "American",
  cookingDescription: "Oven-baked potato wedges seasoned with paprika, garlic powder, and parmesan.",
  recipeTags: "Snack,Baked,Crispy",
  recipeInstructions: "Preheat oven to 400°F (200°C). Slice 4 large potatoes into wedges. Toss with 2 tbsp olive oil, 1 tsp smoked paprika, 1 tsp garlic powder, and 1/4 cup grated parmesan. Spread on a baking sheet and bake for 30-35 minutes, flipping halfway through, until golden and crispy.",
  ingredients: [
    { ingredientName: "Large Potatoes", measure: "4" },
    { ingredientName: "Olive Oil", measure: "2 tbsp" },
    { ingredientName: "Smoked Paprika", measure: "1 tsp" },
    { ingredientName: "Parmesan Cheese", measure: "1/4 cup" }
  ],
},
{
  idCategory: "9",
  idFood: '45',
  category: 'Side',
  recipeName: "Creamed Spinach",
  recipeImage: "https://images.unsplash.com/photo-1540420773420-3366772f4999?q=80&w=1884&auto=format&fit=crop",
  recipeId: "side_04",
  recipeCategory: "Side",
  recipeOrigin: "French",
  cookingDescription: "Sautéed spinach in a rich, velvety white sauce with a hint of nutmeg.",
  recipeTags: "Creamy,Vegetable,Steakhouse",
  recipeInstructions: "Sauté 1 finely diced onion in 2 tbsp butter. Add 500g fresh spinach and cook until wilted. Stir in 1/2 cup heavy cream and a pinch of nutmeg. Simmer for 5 minutes until the sauce thickens. Season with salt and pepper to taste.",
  ingredients: [
    { ingredientName: "Fresh Spinach", measure: "500g" },
    { ingredientName: "Heavy Cream", measure: "1/2 cup" },
    { ingredientName: "Butter", measure: "2 tbsp" },
    { ingredientName: "Nutmeg", measure: "pinch" }
  ],
},
{
  idCategory: "9",
  idFood: '46',
  category: 'Side',
  recipeName: "Mexican Street Corn (Elote)",
  recipeImage: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?q=80&w=2069&auto=format&fit=crop",
  recipeId: "side_05",
  recipeCategory: "Side",
  recipeOrigin: "Mexican",
  cookingDescription: "Grilled corn on the cob slathered in crema, chili powder, and cotija cheese.",
  recipeTags: "Grilled,Spicy,Street-Food",
  recipeInstructions: "Grill 4 ears of corn until charred on all sides. In a bowl, mix 1/4 cup mayo, 1/4 cup sour cream, and lime juice. Brush the mixture over the hot corn. Roll the corn in 1/2 cup crumbled cotija cheese and sprinkle with chili powder and cilantro.",
  ingredients: [
    { ingredientName: "Corn on the Cob", measure: "4 ears" },
    { ingredientName: "Cotija Cheese", measure: "1/2 cup" },
    { ingredientName: "Mayonnaise", measure: "1/4 cup" },
    { ingredientName: "Chili Powder", measure: "1 tsp" }
  ],
},
{
  idCategory: "9",
  idFood: '47',
  category: 'Side',
  recipeName: "Garlic Butter Mushrooms",
  recipeImage: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1913&auto=format&fit=crop",
  recipeId: "side_06",
  recipeCategory: "Side",
  recipeOrigin: "International",
  cookingDescription: "Button mushrooms sautéed until golden brown in a rich garlic and herb butter.",
  recipeTags: "Quick,Vegetarian,Savory",
  recipeInstructions: "Clean 400g of button mushrooms. Heat 2 tbsp butter and 1 tbsp oil in a pan. Sauté mushrooms on high heat until they release moisture and turn brown. Add 3 minced garlic cloves and 1 tsp dried thyme. Cook for 2 more minutes and finish with a splash of soy sauce.",
  ingredients: [
    { ingredientName: "Button Mushrooms", measure: "400g" },
    { ingredientName: "Butter", measure: "2 tbsp" },
    { ingredientName: "Garlic", measure: "3 cloves" },
    { ingredientName: "Dried Thyme", measure: "1 tsp" }
  ],
},
{
  idCategory: "9",
  idFood: '48',
  category: 'Side',
  recipeName: "Lemon Herb Couscous",
  recipeImage: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=2070&auto=format&fit=crop",
  recipeId: "side_07",
  recipeCategory: "Side",
  recipeOrigin: "North African",
  cookingDescription: "Light and fluffy couscous flavored with fresh lemon zest and garden herbs.",
  recipeTags: "Grain,Quick,Healthy",
  recipeInstructions: "Bring 1.5 cups of vegetable broth to a boil. Remove from heat and stir in 1 cup of dry couscous. Cover and let sit for 5 minutes. Fluff with a fork and stir in 1 tbsp olive oil, the zest of one lemon, and 1/4 cup chopped fresh parsley.",
  ingredients: [
    { ingredientName: "Couscous", measure: "1 cup" },
    { ingredientName: "Vegetable Broth", measure: "1.5 cups" },
    { ingredientName: "Lemon Zest", measure: "1 tbsp" },
    { ingredientName: "Fresh Parsley", measure: "1/4 cup" }
  ],
},
    // Starter id Category 10
    {
  idCategory: "10",
  idFood: '49',
  category: 'Starter',
  recipeName: "Bruschetta with Tomato and Basil",
  recipeImage: "https://images.unsplash.com/photo-1572695152366-13285a7c46d2?q=80&w=2070&auto=format&fit=crop",
  recipeId: "starter_01",
  recipeCategory: "Starter",
  recipeOrigin: "Italian",
  cookingDescription: "Classic Italian appetizer featuring toasted bread topped with fresh tomatoes, garlic, and basil.",
  recipeTags: "Vegetarian,Fresh,Quick",
  recipeInstructions: "Dice 4 medium tomatoes and combine in a bowl with 2 minced garlic cloves, 1 tbsp balsamic vinegar, and 2 tbsp olive oil. Stir in a handful of chopped fresh basil and season with salt. Toast slices of baguette until golden, then rub each slice with a halved garlic clove. Spoon the tomato mixture onto the warm bread and serve immediately.",
  ingredients: [
    { ingredientName: "Baguette", measure: "1 sliced" },
    { ingredientName: "Tomatoes", measure: "4 medium" },
    { ingredientName: "Fresh Basil", measure: "1/4 cup" },
    { ingredientName: "Balsamic Vinegar", measure: "1 tbsp" }
  ],
},
{
  idCategory: "10",
  idFood: '50',
  category: 'Starter',
  recipeName: "Crispy Spring Rolls",
  recipeImage: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop",
  recipeId: "starter_02",
  recipeCategory: "Starter",
  recipeOrigin: "Chinese",
  cookingDescription: "Golden, crunchy wrappers filled with a savory mixture of cabbage, carrots, and mushrooms.",
  recipeTags: "Fried,Asian,Vegetarian",
  recipeInstructions: "Sauté 2 cups shredded cabbage, 1 grated carrot, and 1/2 cup chopped mushrooms with 1 tbsp soy sauce until tender. Let cool. Place a spoonful of filling onto a spring roll wrapper, fold in the sides, and roll tightly, sealing with a bit of water. Deep fry in hot oil until golden brown and crispy. Serve with sweet chili dipping sauce.",
  ingredients: [
    { ingredientName: "Spring Roll Wrappers", measure: "10 pieces" },
    { ingredientName: "Cabbage", measure: "2 cups shredded" },
    { ingredientName: "Carrot", measure: "1 grated" },
    { ingredientName: "Soy Sauce", measure: "1 tbsp" }
  ],
},
{
  idCategory: "10",
  idFood: '51',
  category: 'Starter',
  recipeName: "Loaded Potato Skins",
  recipeImage: "https://images.unsplash.com/photo-1590779033100-9f60705a013d?q=80&w=1887&auto=format&fit=crop",
  recipeId: "starter_03",
  recipeCategory: "Starter",
  recipeOrigin: "American",
  cookingDescription: "Baked potato halves topped with melted cheddar, crispy bacon bits, and fresh green onions.",
  recipeTags: "Baked,Cheese,Meat",
  recipeInstructions: "Bake 4 medium potatoes until tender. Cut in half and scoop out the center, leaving a thin layer of potato. Brush with oil and bake again for 10 minutes until crispy. Fill with 1 cup shredded cheddar and 1/4 cup cooked bacon bits. Return to oven until cheese is bubbly. Top with sour cream and chopped green onions.",
  ingredients: [
    { ingredientName: "Potatoes", measure: "4 medium" },
    { ingredientName: "Cheddar Cheese", measure: "1 cup" },
    { ingredientName: "Bacon Bits", measure: "1/4 cup" },
    { ingredientName: "Sour Cream", measure: "1/2 cup" }
  ],
},
{
  idCategory: "10",
  idFood: '52',
  category: 'Starter',
  recipeName: "Stuffed Mushrooms",
  recipeImage: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1913&auto=format&fit=crop",
  recipeId: "starter_04",
  recipeCategory: "Starter",
  recipeOrigin: "International",
  cookingDescription: "Large mushroom caps filled with a creamy, herbed breadcrumb and parmesan mixture.",
  recipeTags: "Bite-sized,Vegetarian,Baked",
  recipeInstructions: "Remove stems from 12 large button mushrooms. Chop stems and sauté with 1/2 onion and 1 clove garlic. Mix with 1/4 cup breadcrumbs, 1/4 cup parmesan, and 2 tbsp cream cheese. Stuff the mixture into the mushroom caps. Place on a baking sheet and bake at 375°F (190°C) for 20 minutes until golden.",
  ingredients: [
    { ingredientName: "Button Mushrooms", measure: "12 large" },
    { ingredientName: "Breadcrumbs", measure: "1/4 cup" },
    { ingredientName: "Parmesan", measure: "1/4 cup" },
    { ingredientName: "Cream Cheese", measure: "2 tbsp" }
  ],
},
{
  idCategory: "10",
  idFood: '53',
  category: 'Starter',
  recipeName: "Caprese Skewers",
  recipeImage: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1887&auto=format&fit=crop",
  recipeId: "starter_05",
  recipeCategory: "Starter",
  recipeOrigin: "Italian",
  cookingDescription: "Elegant and simple skewers of cherry tomatoes, mozzarella balls, and fresh basil leaves.",
  recipeTags: "Healthy,No-Cook,Vegetarian",
  recipeInstructions: "On a small skewer, thread one cherry tomato, one fresh basil leaf, and one mini mozzarella ball. Repeat for all skewers. Arrange on a platter and drizzle with extra virgin olive oil and a balsamic glaze reduction. Season with a pinch of salt and cracked black pepper.",
  ingredients: [
    { ingredientName: "Cherry Tomatoes", measure: "12" },
    { ingredientName: "Mini Mozzarella", measure: "12 balls" },
    { ingredientName: "Fresh Basil", measure: "12 leaves" },
    { ingredientName: "Balsamic Glaze", measure: "2 tbsp" }
  ],
},
{
  idCategory: "10",
  idFood: '54',
  category: 'Starter',
  recipeName: "Honey Sriracha Chicken Wings",
  recipeImage: "https://images.unsplash.com/photo-1608039755401-742074f0548d?q=80&w=1935&auto=format&fit=crop",
  recipeId: "starter_06",
  recipeCategory: "Starter",
  recipeOrigin: "Asian-Fusion",
  cookingDescription: "Crispy chicken wings tossed in a sweet, sticky, and spicy honey-sriracha glaze.",
  recipeTags: "Spicy,Meat,Party",
  recipeInstructions: "Bake or fry 1kg of chicken wings until crispy. In a saucepan, whisk together 1/3 cup honey, 1/4 cup sriracha, 1 tbsp soy sauce, and 1 tbsp lime juice. Simmer for 3 minutes until thickened. Toss the hot wings in the glaze until fully coated. Garnish with sesame seeds and sliced green onions.",
  ingredients: [
    { ingredientName: "Chicken Wings", measure: "1kg" },
    { ingredientName: "Honey", measure: "1/3 cup" },
    { ingredientName: "Sriracha", measure: "1/4 cup" },
    { ingredientName: "Lime Juice", measure: "1 tbsp" }
  ],
},
{
  idCategory: "10",
  idFood: '55',
  category: 'Starter',
  recipeName: "Classic Deviled Eggs",
  recipeImage: "https://images.unsplash.com/photo-1592415499556-74fcb9f18667?q=80&w=1925&auto=format&fit=crop",
  recipeId: "starter_07",
  recipeCategory: "Starter",
  recipeOrigin: "European",
  cookingDescription: "Hard-boiled egg halves filled with a smooth, creamy yolk mixture and topped with paprika.",
  recipeTags: "Quick,High-Protein,Classic",
  recipeInstructions: "Hard-boil 6 eggs, peel, and cut in half lengthwise. Scoop out yolks and mash with 1/4 cup mayonnaise, 1 tsp yellow mustard, and 1 tsp white vinegar. Spoon or pipe the mixture back into the egg whites. Sprinkle with a dash of paprika and top with a small piece of fresh parsley or chive.",
  ingredients: [
    { ingredientName: "Eggs", measure: "6 large" },
    { ingredientName: "Mayonnaise", measure: "1/4 cup" },
    { ingredientName: "Yellow Mustard", measure: "1 tsp" },
    { ingredientName: "Paprika", measure: "pinch" }
  ],
},
    // Vegan id Category 11
    {
  idCategory: "11",
  idFood: '56',
  category: 'Vegan',
  recipeName: "Chickpea Avocado Salad",
  recipeImage: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop",
  recipeId: "vegan_01",
  recipeCategory: "Vegan",
  recipeOrigin: "International",
  cookingDescription: "A refreshing and protein-rich salad with mashed chickpeas, creamy avocado, and fresh lime.",
  recipeTags: "Healthy,No-Cook,High-Protein",
  recipeInstructions: "In a medium bowl, mash 1 can of drained chickpeas with 1 ripe avocado using a fork. Stir in 1/4 cup diced red onion, 1/2 cup halved cherry tomatoes, and 2 tbsp chopped cilantro. Squeeze the juice of 1 lime over the mixture and season with salt and pepper. Serve as a salad, on toast, or in a wrap.",
  ingredients: [
    { ingredientName: "Chickpeas", measure: "1 can (400g)" },
    { ingredientName: "Ripe Avocado", measure: "1 large" },
    { ingredientName: "Red Onion", measure: "1/4 cup diced" },
    { ingredientName: "Lime Juice", measure: "1 tbsp" }
  ],
},
{
  idCategory: "11",
  idFood: '57',
  category: 'Vegan',
  recipeName: "Lentil Dal",
  recipeImage: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1887&auto=format&fit=crop",
  recipeId: "vegan_02",
  recipeCategory: "Vegan",
  recipeOrigin: "Indian",
  cookingDescription: "A comforting, spiced red lentil stew infused with turmeric, ginger, and garlic.",
  recipeTags: "Spicy,Comfort,One-Pot",
  recipeInstructions: "Sauté 1 diced onion, 2 cloves minced garlic, and 1 tbsp grated ginger in oil. Stir in 1 tsp turmeric, 1 tsp cumin, and 1 cup red lentils. Add 3 cups vegetable broth and 1 can of diced tomatoes. Simmer for 20-25 minutes until lentils are soft. Garnish with fresh cilantro and serve with rice or vegan flatbread.",
  ingredients: [
    { ingredientName: "Red Lentils", measure: "1 cup" },
    { ingredientName: "Vegetable Broth", measure: "3 cups" },
    { ingredientName: "Diced Tomatoes", measure: "1 can" },
    { ingredientName: "Turmeric", measure: "1 tsp" }
  ],
},
{
  idCategory: "11",
  idFood: '58',
  category: 'Vegan',
  recipeName: "Crispy Tofu Stir-Fry",
  recipeImage: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1887&auto=format&fit=crop",
  recipeId: "vegan_03",
  recipeCategory: "Vegan",
  recipeOrigin: "Asian",
  cookingDescription: "Golden crispy tofu cubes tossed with vibrant vegetables in a savory ginger-soy sauce.",
  recipeTags: "Asian,High-Protein,Crispy",
  recipeInstructions: "Press 400g extra-firm tofu to remove water, cube it, and coat in cornstarch. Fry in a pan until golden. Remove tofu, then sauté 1 head of broccoli and 1 sliced bell pepper. Add a sauce made of 3 tbsp soy sauce, 1 tbsp maple syrup, and 1 tsp grated ginger. Toss tofu back in to coat and serve over rice.",
  ingredients: [
    { ingredientName: "Extra-firm Tofu", measure: "400g" },
    { ingredientName: "Broccoli", measure: "1 head" },
    { ingredientName: "Soy Sauce", measure: "3 tbsp" },
    { ingredientName: "Cornstarch", measure: "2 tbsp" }
  ],
},
{
  idCategory: "11",
  idFood: '59',
  category: 'Vegan',
  recipeName: "Vegan Mushroom Risotto",
  recipeImage: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=2070&auto=format&fit=crop",
  recipeId: "vegan_04",
  recipeCategory: "Vegan",
  recipeOrigin: "Italian",
  cookingDescription: "A creamy, dairy-free risotto made with arborio rice and earthy sautéed mushrooms.",
  recipeTags: "Creamy,Gourmet,Gluten-Free",
  recipeInstructions: "Sauté 200g sliced mushrooms until brown, then set aside. In the same pan, sauté 1 shallot and 1 cup arborio rice. Slowly add 4 cups warm vegetable broth, 1/2 cup at a time, stirring constantly until absorbed. Once rice is tender and creamy, stir in the mushrooms, 2 tbsp nutritional yeast, and fresh thyme.",
  ingredients: [
    { ingredientName: "Arborio Rice", measure: "1 cup" },
    { ingredientName: "Mushrooms", measure: "200g" },
    { ingredientName: "Vegetable Broth", measure: "4 cups" },
    { ingredientName: "Nutritional Yeast", measure: "2 tbsp" }
  ],
},
{
  idCategory: "11",
  idFood: '60',
  category: 'Vegan',
  recipeName: "Sweet Potato and Black Bean Tacos",
  recipeImage: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=1980&auto=format&fit=crop",
  recipeId: "vegan_05",
  recipeCategory: "Vegan",
  recipeOrigin: "Mexican",
  cookingDescription: "Roasted sweet potato cubes and seasoned black beans in warm corn tortillas.",
  recipeTags: "Mexican,Healthy,Fiber-Rich",
  recipeInstructions: "Roast 2 cubed sweet potatoes with oil and cumin at 400°F for 25 minutes. Warm 1 can of black beans with a splash of water and 1 tsp chili powder. Assemble tacos using corn tortillas, sweet potatoes, beans, and sliced jalapeños. Top with a drizzle of lime juice and vegan crema if available.",
  ingredients: [
    { ingredientName: "Sweet Potatoes", measure: "2 medium" },
    { ingredientName: "Black Beans", measure: "1 can" },
    { ingredientName: "Corn Tortillas", measure: "8 small" },
    { ingredientName: "Chili Powder", measure: "1 tsp" }
  ],
},
{
  idCategory: "11",
  idFood: '61',
  category: 'Vegan',
  recipeName: "Creamy Butternut Squash Soup",
  recipeImage: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=2071&auto=format&fit=crop",
  recipeId: "vegan_06",
  recipeCategory: "Vegan",
  recipeOrigin: "International",
  cookingDescription: "A silky, smooth autumnal soup blended with coconut milk and roasted vegetables.",
  recipeTags: "Soup,Creamy,Healthy",
  recipeInstructions: "Roast 1 cubed butternut squash, 1 onion, and 2 cloves garlic at 400°F for 30 minutes. Transfer to a pot with 3 cups vegetable broth and 1/2 cup coconut milk. Use an immersion blender to process until perfectly smooth. Season with salt, pepper, and a pinch of nutmeg before serving.",
  ingredients: [
    { ingredientName: "Butternut Squash", measure: "1 large" },
    { ingredientName: "Coconut Milk", measure: "1/2 cup" },
    { ingredientName: "Vegetable Broth", measure: "3 cups" },
    { ingredientName: "Garlic", measure: "2 cloves" }
  ],
},
{
  idCategory: "11",
  idFood: '62',
  category: 'Vegan',
  recipeName: "Zucchini Noodles with Pesto",
  recipeImage: "https://images.unsplash.com/photo-1546793665-c74683f339c1?q=80&w=1887&auto=format&fit=crop",
  recipeId: "vegan_07",
  recipeCategory: "Vegan",
  recipeOrigin: "Italian",
  cookingDescription: "Light and fresh spiralized zucchini tossed in a vibrant homemade vegan basil pesto.",
  recipeTags: "Low-Carb,Quick,Raw",
  recipeInstructions: "Spiralize 2 large zucchinis. In a blender, combine 2 cups fresh basil, 1/4 cup pine nuts, 1 clove garlic, 1/4 cup nutritional yeast, and 1/3 cup olive oil to make the pesto. Sauté the zucchini noodles for 2 minutes just to soften, then toss with the pesto and halved cherry tomatoes.",
  ingredients: [
    { ingredientName: "Zucchini", measure: "2 large" },
    { ingredientName: "Fresh Basil", measure: "2 cups" },
    { ingredientName: "Pine Nuts", measure: "1/4 cup" },
    { ingredientName: "Nutritional Yeast", measure: "1/4 cup" }
  ],
},
    // Vegetarian id Category 12
    {
  idCategory: "12",
  idFood: '63',
  category: 'Vegetarian',
  recipeName: "Eggplant Parmesan",
  recipeImage: "https://images.unsplash.com/photo-1626202340502-99631173c71a?q=80&w=1974&auto=format&fit=crop",
  recipeId: "veg_01",
  recipeCategory: "Vegetarian",
  recipeOrigin: "Italian",
  cookingDescription: "Breaded and fried eggplant slices layered with marinara sauce and melted mozzarella.",
  recipeTags: "Baked,Cheesy,Classic",
  recipeInstructions: "Slice 2 large eggplants into rounds, salt them, and let sit for 30 minutes to drain moisture. Coat each slice in flour, then beaten eggs, and finally breadcrumbs. Fry until golden. Layer the fried eggplant in a baking dish with 2 cups of marinara sauce and 1.5 cups of shredded mozzarella. Bake at 375°F (190°C) for 25 minutes until the cheese is bubbly and golden.",
  ingredients: [
    { ingredientName: "Eggplant", measure: "2 large" },
    { ingredientName: "Marinara Sauce", measure: "2 cups" },
    { ingredientName: "Mozzarella Cheese", measure: "1.5 cups" },
    { ingredientName: "Breadcrumbs", measure: "1 cup" }
  ],
},
{
  idCategory: "12",
  idFood: '64',
  category: 'Vegetarian',
  recipeName: "Spinach and Ricotta Lasagna",
  recipeImage: "https://images.unsplash.com/photo-1619895092538-128341789043?q=80&w=2070&auto=format&fit=crop",
  recipeId: "veg_02",
  recipeCategory: "Vegetarian",
  recipeOrigin: "Italian",
  cookingDescription: "A meatless lasagna featuring layers of creamy ricotta, fresh spinach, and savory béchamel.",
  recipeTags: "Pasta,Baked,Family",
  recipeInstructions: "Sauté 500g fresh spinach until wilted and mix with 500g ricotta cheese and 1 egg. Prepare a béchamel sauce with butter, flour, and 3 cups of milk. Layer lasagna sheets, spinach-ricotta mixture, and béchamel in a baking dish. Top with parmesan and bake at 375°F for 40 minutes.",
  ingredients: [
    { ingredientName: "Lasagna Sheets", measure: "12 pieces" },
    { ingredientName: "Ricotta Cheese", measure: "500g" },
    { ingredientName: "Fresh Spinach", measure: "500g" },
    { ingredientName: "Milk", measure: "3 cups" }
  ],
},
{
  idCategory: "12",
  idFood: '65',
  category: 'Vegetarian',
  recipeName: "Paneer Butter Masala",
  recipeImage: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=1887&auto=format&fit=crop",
  recipeId: "veg_03",
  recipeCategory: "Vegetarian",
  recipeOrigin: "Indian",
  cookingDescription: "Soft paneer cubes simmered in a rich, creamy tomato and butter gravy.",
  recipeTags: "Spicy,Creamy,Indian",
  recipeInstructions: "Sauté 1 diced onion, 2 tsp ginger-garlic paste, and 2 pureed tomatoes in 2 tbsp butter. Add 1 tsp turmeric, 1 tsp garam masala, and 1/2 cup heavy cream. Add 250g cubed paneer and simmer for 5-7 minutes. Garnish with fresh cilantro and a dollop of butter. Serve with hot naan or jeera rice.",
  ingredients: [
    { ingredientName: "Paneer", measure: "250g" },
    { ingredientName: "Tomatoes", measure: "2 medium" },
    { ingredientName: "Heavy Cream", measure: "1/2 cup" },
    { ingredientName: "Butter", measure: "2 tbsp" }
  ],
},
{
  idCategory: "12",
  idFood: '66',
  category: 'Vegetarian',
  recipeName: "Quinoa and Black Bean Salad",
  recipeImage: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop",
  recipeId: "veg_04",
  recipeCategory: "Vegetarian",
  recipeOrigin: "International",
  cookingDescription: "A hearty, protein-packed salad with fluffy quinoa, black beans, and a zesty lime dressing.",
  recipeTags: "Healthy,High-Protein,Fresh",
  recipeInstructions: "Cook 1 cup quinoa in 2 cups water and let cool. Toss the quinoa with 1 can of black beans, 1 cup of corn, 1 diced red bell pepper, and 1/4 cup chopped cilantro. Whisk together 2 tbsp olive oil and the juice of 2 limes. Pour the dressing over the salad, toss well, and season with salt and cumin.",
  ingredients: [
    { ingredientName: "Quinoa", measure: "1 cup" },
    { ingredientName: "Black Beans", measure: "1 can" },
    { ingredientName: "Corn", measure: "1 cup" },
    { ingredientName: "Lime Juice", measure: "2 tbsp" }
  ],
},
{
  idCategory: "12",
  idFood: '67',
  category: 'Vegetarian',
  recipeName: "Mushroom and Swiss Burger",
  recipeImage: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1965&auto=format&fit=crop",
  recipeId: "veg_05",
  recipeCategory: "Vegetarian",
  recipeOrigin: "American",
  cookingDescription: "A savory plant-based burger topped with sautéed mushrooms and melted Swiss cheese.",
  recipeTags: "Burger,Savory,Lunch",
  recipeInstructions: "Sauté 1 cup sliced mushrooms in butter until golden. Grill a plant-based burger patty according to package instructions. In the last minute of cooking, top the patty with a slice of Swiss cheese and the sautéed mushrooms until the cheese melts. Serve on a toasted brioche bun with lettuce, tomato, and garlic aioli.",
  ingredients: [
    { ingredientName: "Veggie Burger Patty", measure: "1" },
    { ingredientName: "Mushrooms", measure: "1 cup" },
    { ingredientName: "Swiss Cheese", measure: "1 slice" },
    { ingredientName: "Brioche Bun", measure: "1" }
  ],
},
{
  idCategory: "12",
  idFood: '68',
  category: 'Vegetarian',
  recipeName: "Greek Spinach Pie (Spanakopita)",
  recipeImage: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=2071&auto=format&fit=crop",
  recipeId: "veg_06",
  recipeCategory: "Vegetarian",
  recipeOrigin: "Greek",
  cookingDescription: "Crispy layers of phyllo pastry filled with a savory mixture of spinach, feta, and herbs.",
  recipeTags: "Pastry,Authentic,Savory",
  recipeInstructions: "Mix 500g chopped spinach with 200g crumbled feta cheese, 2 eggs, and fresh dill. Layer 8 sheets of phyllo dough in a pan, brushing each with melted butter. Spread the spinach mixture evenly over the sheets and top with 8 more sheets of buttered phyllo. Score the top into squares and bake at 350°F (175°C) for 45 minutes until golden brown.",
  ingredients: [
    { ingredientName: "Phyllo Dough", measure: "1 pack" },
    { ingredientName: "Fresh Spinach", measure: "500g" },
    { ingredientName: "Feta Cheese", measure: "200g" },
    { ingredientName: "Butter", measure: "1/2 cup" }
  ],
},
{
  idCategory: "12",
  idFood: '69',
  category: 'Vegetarian',
  recipeName: "Ratatouille",
  recipeImage: "https://images.unsplash.com/photo-1572453800999-e8d2d1589b7c?q=80&w=1970&auto=format&fit=crop",
  recipeId: "veg_07",
  recipeCategory: "Vegetarian",
  recipeOrigin: "French",
  cookingDescription: "A traditional Provencal vegetable stew made of eggplant, zucchini, peppers, and tomatoes.",
  recipeTags: "Stew,Vegetable,French",
  recipeInstructions: "Sauté 1 diced onion and 2 minced garlic cloves in olive oil. Add 1 diced eggplant, 2 diced zucchinis, 2 bell peppers, and 4 chopped tomatoes. Season with herbes de Provence, salt, and pepper. Cover and simmer over low heat for 40 minutes until all vegetables are tender. Serve hot or cold with crusty bread.",
  ingredients: [
    { ingredientName: "Eggplant", measure: "1 medium" },
    { ingredientName: "Zucchini", measure: "2 medium" },
    { ingredientName: "Bell Peppers", measure: "2" },
    { ingredientName: "Tomatoes", measure: "4 large" }
  ],
},
    // Breakfast id Category 13
    {
  idCategory: "13",
  idFood: '70',
  category: 'Breakfast',
  recipeName: "Classic Fluffy Pancakes",
  recipeImage: "https://images.unsplash.com/photo-1567620905732-2d1ec7bb7445?q=80&w=1980&auto=format&fit=crop",
  recipeId: "breakfast_01",
  recipeCategory: "Breakfast",
  recipeOrigin: "American",
  cookingDescription: "Light and airy pancakes served with a pat of butter and a drizzle of maple syrup.",
  recipeTags: "Sweet,Classic,Comfort",
  recipeInstructions: "Whisk 1.5 cups flour, 2 tbsp sugar, and 1 tbsp baking powder in a bowl. In another bowl, mix 1.25 cups milk, 1 egg, and 3 tbsp melted butter. Combine the wet and dry ingredients until just mixed. Pour 1/4 cup of batter onto a hot, greased griddle. Cook until bubbles form on the surface, then flip and cook until golden brown.",
  ingredients: [
    { ingredientName: "All-purpose Flour", measure: "1.5 cups" },
    { ingredientName: "Milk", measure: "1.25 cups" },
    { ingredientName: "Egg", measure: "1 large" },
    { ingredientName: "Maple Syrup", measure: "for serving" }
  ],
},
{
  idCategory: "13",
  idFood: '71',
  category: 'Breakfast',
  recipeName: "Avocado Toast with Poached Egg",
  recipeImage: "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=1887&auto=format&fit=crop",
  recipeId: "breakfast_02",
  recipeCategory: "Breakfast",
  recipeOrigin: "Australian",
  cookingDescription: "Creamy smashed avocado on sourdough bread topped with a perfectly runny poached egg.",
  recipeTags: "Healthy,Protein,Modern",
  recipeInstructions: "Toast a thick slice of sourdough bread. Mash half an avocado with lime juice, salt, and red pepper flakes. Spread onto the toast. Poach an egg in simmering water for 3 minutes. Place the egg on top of the avocado, sprinkle with extra pepper, and serve immediately.",
  ingredients: [
    { ingredientName: "Sourdough Bread", measure: "1 thick slice" },
    { ingredientName: "Avocado", measure: "1/2 ripe" },
    { ingredientName: "Egg", measure: "1 large" },
    { ingredientName: "Lime Juice", measure: "1 tsp" }
  ],
},
{
  idCategory: "13",
  idFood: '72',
  category: 'Breakfast',
  recipeName: "Shakshuka",
  recipeImage: "https://images.unsplash.com/photo-1590412200988-a436bbd960bd?q=80&w=1935&auto=format&fit=crop",
  recipeId: "breakfast_03",
  recipeCategory: "Breakfast",
  recipeOrigin: "North African",
  cookingDescription: "Eggs poached in a vibrant, spiced tomato and bell pepper sauce.",
  recipeTags: "Savory,Spicy,One-Pan",
  recipeInstructions: "Sauté 1 diced onion, 1 red bell pepper, and 2 garlic cloves in olive oil. Stir in 1 tsp cumin, 1 tsp paprika, and 1 can of crushed tomatoes. Simmer for 10 minutes until thickened. Crack 4 eggs into the sauce, cover, and cook for 5-8 minutes until the whites are set. Garnish with fresh cilantro and feta cheese.",
  ingredients: [
    { ingredientName: "Eggs", measure: "4 large" },
    { ingredientName: "Crushed Tomatoes", measure: "1 can (400g)" },
    { ingredientName: "Red Bell Pepper", measure: "1 diced" },
    { ingredientName: "Cumin", measure: "1 tsp" }
  ],
},
{
  idCategory: "13",
  idFood: '73',
  category: 'Breakfast',
  recipeName: "French Toast",
  recipeImage: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?q=80&w=1949&auto=format&fit=crop",
  recipeId: "breakfast_04",
  recipeCategory: "Breakfast",
  recipeOrigin: "French",
  cookingDescription: "Brioche slices soaked in a cinnamon-vanilla custard and pan-fried until golden.",
  recipeTags: "Sweet,Brunch,Gourmet",
  recipeInstructions: "Whisk 2 eggs, 1/2 cup milk, 1 tsp vanilla extract, and 1/2 tsp cinnamon in a flat dish. Dip 4 slices of thick brioche bread into the mixture, soaking both sides. Melt butter in a pan and fry the bread for 3-4 minutes per side. Serve hot with fresh berries and powdered sugar.",
  ingredients: [
    { ingredientName: "Brioche Bread", measure: "4 thick slices" },
    { ingredientName: "Eggs", measure: "2 large" },
    { ingredientName: "Milk", measure: "1/2 cup" },
    { ingredientName: "Cinnamon", measure: "1/2 tsp" }
  ],
},
{
  idCategory: "13",
  idFood: '74',
  category: 'Breakfast',
  recipeName: "Eggs Benedict",
  recipeImage: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?q=80&w=1887&auto=format&fit=crop",
  recipeId: "breakfast_05",
  recipeCategory: "Breakfast",
  recipeOrigin: "American",
  cookingDescription: "English muffins topped with Canadian bacon, poached eggs, and creamy hollandaise sauce.",
  recipeTags: "Sophisticated,Savory,Brunch",
  recipeInstructions: "Toast two halves of an English muffin and top each with a slice of seared Canadian bacon. Place a poached egg on each half. For the sauce, whisk 2 egg yolks with 1 tbsp lemon juice over a double boiler, slowly adding 1/2 cup melted butter until thick. Pour the hollandaise over the eggs and garnish with chives.",
  ingredients: [
    { ingredientName: "English Muffin", measure: "1 split" },
    { ingredientName: "Canadian Bacon", measure: "2 slices" },
    { ingredientName: "Eggs", measure: "2 large" },
    { ingredientName: "Hollandaise Sauce", measure: "1/4 cup" }
  ],
},
{
  idCategory: "13",
  idFood: '75',
  category: 'Breakfast',
  recipeName: "Greek Yogurt Parfait",
  recipeImage: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=1887&auto=format&fit=crop",
  recipeId: "breakfast_06",
  recipeCategory: "Breakfast",
  recipeOrigin: "International",
  cookingDescription: "Layers of thick Greek yogurt, crunchy granola, and fresh seasonal berries.",
  recipeTags: "Healthy,Quick,No-Cook",
  recipeInstructions: "In a glass or bowl, layer 1/2 cup Greek yogurt at the bottom. Top with 2 tbsp granola and a handful of blueberries. Repeat the layers once more. Top with a drizzle of honey and a few mint leaves for a fresh finish.",
  ingredients: [
    { ingredientName: "Greek Yogurt", measure: "1 cup" },
    { ingredientName: "Granola", measure: "1/4 cup" },
    { ingredientName: "Blueberries", measure: "1/2 cup" },
    { ingredientName: "Honey", measure: "1 tbsp" }
  ],
},
{
  idCategory: "13",
  idFood: '76',
  category: 'Breakfast',
  recipeName: "Breakfast Burrito",
  recipeImage: "https://images.unsplash.com/photo-1626700051175-6818013e184f?q=80&w=1964&auto=format&fit=crop",
  recipeId: "breakfast_07",
  recipeCategory: "Breakfast",
  recipeOrigin: "Mexican-American",
  cookingDescription: "A hearty flour tortilla filled with scrambled eggs, black beans, cheese, and salsa.",
  recipeTags: "Filling,Savory,Portable",
  recipeInstructions: "Scramble 2 eggs with a pinch of salt. On a large flour tortilla, layer the eggs, 1/4 cup warm black beans, 1/4 cup shredded cheddar, and a spoonful of salsa. Fold in the sides and roll tightly. Briefly grill the burrito in a dry pan until the tortilla is crisp and the cheese is melted.",
  ingredients: [
    { ingredientName: "Flour Tortilla", measure: "1 large" },
    { ingredientName: "Eggs", measure: "2 large" },
    { ingredientName: "Black Beans", measure: "1/4 cup" },
    { ingredientName: "Cheddar Cheese", measure: "1/4 cup" }
  ],
},
    // Goat id Category 14
    {
  idCategory: "14",
  idFood: '77',
  category: 'Goat',
  recipeName: "Jamaican Curry Goat",
  recipeImage: "https://images.unsplash.com/photo-1541544741938-0af808b77e40?q=80&w=2069&auto=format&fit=crop",
  recipeId: "goat_01",
  recipeCategory: "Goat",
  recipeOrigin: "Jamaican",
  cookingDescription: "A slow-cooked, spicy Caribbean classic featuring tender goat meat infused with scotch bonnet peppers and aromatic curry spices.",
  recipeTags: "Spicy,Slow-Cooked,Caribbean",
  recipeInstructions: "Season 1kg of goat meat with curry powder, allspice, garlic, ginger, and scotch bonnet peppers; let marinate for at least 4 hours. Brown the meat in a large pot with oil, then add chopped onions, thyme, and enough water to cover. Simmer on low heat for 2-3 hours until the meat is fork-tender. Add cubed potatoes during the last 30 minutes to thicken the gravy. Serve with rice and peas.",
  ingredients: [
    { ingredientName: "Goat Meat", measure: "1kg cubed" },
    { ingredientName: "Jamaican Curry Powder", measure: "3 tbsp" },
    { ingredientName: "Scotch Bonnet Pepper", measure: "1 minced" },
    { ingredientName: "Potatoes", measure: "2 diced" }
  ],
},
{
  idCategory: "14",
  idFood: '78',
  category: 'Goat',
  recipeName: "Indian Mutton (Goat) Curry",
  recipeImage: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=2070&auto=format&fit=crop",
  recipeId: "goat_02",
  recipeCategory: "Goat",
  recipeOrigin: "Indian",
  cookingDescription: "A rich, flavorful gravy made with tender goat meat, slow-cooked in a base of onions, tomatoes, and traditional Indian masalas.",
  recipeTags: "Spicy,Traditional,Hearty",
  recipeInstructions: "Heat oil in a pressure cooker and sauté whole spices (cinnamon, cardamom, cloves). Add sliced onions and fry until golden brown, followed by ginger-garlic paste. Stir in 500g of goat meat and brown it. Add tomato purée, turmeric, chili powder, and garam masala. Add water, seal the cooker, and cook for 5-6 whistles or until tender. Garnish with fresh coriander.",
  ingredients: [
    { ingredientName: "Goat Meat", measure: "500g" },
    { ingredientName: "Onions", measure: "2 large" },
    { ingredientName: "Tomato Purée", measure: "1 cup" },
    { ingredientName: "Garam Masala", measure: "1 tsp" }
  ],
},
{
  idCategory: "14",
  idFood: '79',
  category: 'Goat',
  recipeName: "Goat Cheese and Spinach Tart",
  recipeImage: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=2071&auto=format&fit=crop",
  recipeId: "goat_03",
  recipeCategory: "Goat",
  recipeOrigin: "French",
  cookingDescription: "A savory, elegant tart combining creamy goat cheese with sautéed spinach and a buttery pastry crust.",
  recipeTags: "Vegetarian,Gourmet,Baking",
  recipeInstructions: "Preheat oven to 375°F (190°C). Sauté 300g of spinach with garlic until wilted, then drain thoroughly. Whisk 3 eggs with 1 cup of heavy cream and a pinch of nutmeg. Place the spinach in a pre-baked tart shell, crumble 150g of fresh goat cheese over it, and pour in the egg mixture. Bake for 30-35 minutes until the center is set and the top is golden.",
  ingredients: [
    { ingredientName: "Goat Cheese", measure: "150g" },
    { ingredientName: "Fresh Spinach", measure: "300g" },
    { ingredientName: "Heavy Cream", measure: "1 cup" },
    { ingredientName: "Tart Shell", measure: "1 (9-inch)" }
  ],
},
{
  idCategory: "14",
  idFood: '80',
  category: 'Goat',
  recipeName: "Grilled Goat Chops",
  recipeImage: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2069&auto=format&fit=crop",
  recipeId: "goat_04",
  recipeCategory: "Goat",
  recipeOrigin: "Mediterranean",
  cookingDescription: "Succulent goat chops marinated in lemon, olive oil, and fresh rosemary, grilled to smoky perfection.",
  recipeTags: "Grilled,Healthy,High-Protein",
  recipeInstructions: "Marinate 4-6 goat chops in a mixture of 1/4 cup olive oil, juice of 1 lemon, 2 cloves minced garlic, and 1 tbsp chopped fresh rosemary for 2 hours. Preheat the grill to medium-high heat. Grill the chops for 4-5 minutes per side for medium-rare. Let the meat rest for 5 minutes before serving with a side of tzatziki.",
  ingredients: [
    { ingredientName: "Goat Chops", measure: "6 pieces" },
    { ingredientName: "Olive Oil", measure: "1/4 cup" },
    { ingredientName: "Fresh Rosemary", measure: "1 tbsp" },
    { ingredientName: "Lemon", measure: "1" }
  ],
},
{
  idCategory: "14",
  idFood: '81',
  category: 'Goat',
  recipeName: "Moroccan Goat Tagine",
  recipeImage: "https://images.unsplash.com/photo-1541544741938-0af808b77e40?q=80&w=2069&auto=format&fit=crop",
  recipeId: "goat_05",
  recipeCategory: "Goat",
  recipeOrigin: "Moroccan",
  cookingDescription: "A fragrant, slow-cooked stew with goat meat, dried apricots, and almonds, seasoned with Ras el Hanout.",
  recipeTags: "Savory,Sweet,Exotic",
  recipeInstructions: "In a tagine or heavy pot, sauté onions and garlic in olive oil. Add 1kg of goat meat and brown. Stir in Ras el Hanout, cinnamon, and ginger. Add 1/2 cup of dried apricots and enough beef stock to cover. Simmer on low for 2.5 hours. Before serving, garnish with toasted slivered almonds and fresh parsley.",
  ingredients: [
    { ingredientName: "Goat Meat", measure: "1kg" },
    { ingredientName: "Dried Apricots", measure: "1/2 cup" },
    { ingredientName: "Ras el Hanout", measure: "1 tbsp" },
    { ingredientName: "Slivered Almonds", measure: "1/4 cup" }
  ],
},
{
  idCategory: "14",
  idFood: '82',
  category: 'Goat',
  recipeName: "Goat Cheese and Beet Salad",
  recipeImage: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop",
  recipeId: "goat_06",
  recipeCategory: "Goat",
  recipeOrigin: "International",
  cookingDescription: "A vibrant, earthy salad with roasted beets, creamy goat cheese, and toasted walnuts on a bed of arugula.",
  recipeTags: "Vegetarian,Salad,Healthy",
  recipeInstructions: "Roast 3 medium beets at 400°F (200°C) until tender, then peel and slice. Arrange a bed of fresh arugula on a platter and top with the roasted beets. Crumble 100g of goat cheese over the top and add 1/4 cup of toasted walnuts. Drizzle with a balsamic vinaigrette made from olive oil, balsamic vinegar, and honey.",
  ingredients: [
    { ingredientName: "Roasted Beets", measure: "3 medium" },
    { ingredientName: "Goat Cheese", measure: "100g" },
    { ingredientName: "Walnuts", measure: "1/4 cup" },
    { ingredientName: "Arugula", measure: "2 cups" }
  ],
},
{
  idCategory: "14",
  idFood: '83',
  category: 'Goat',
  recipeName: "Mexican Birria (Goat Stew)",
  recipeImage: "https://images.unsplash.com/photo-1626700051175-6818013e184f?q=80&w=1964&auto=format&fit=crop",
  recipeId: "goat_07",
  recipeCategory: "Goat",
  recipeOrigin: "Mexican",
  cookingDescription: "A traditional Mexican stew made with goat meat slow-cooked in a broth of dried chilies and spices, often used for tacos.",
  recipeTags: "Rich,Savory,Authentic",
  recipeInstructions: "Toast dried guajillo and ancho chilies, then soak in hot water and blend with garlic, vinegar, and cloves to make a paste. Rub the paste over 1kg of goat meat and marinate overnight. Slow-cook the meat in a pot with beef broth and a cinnamon stick for 4 hours until it shreds easily. Serve the meat in its juices with warm corn tortillas, onions, and cilantro.",
  ingredients: [
    { ingredientName: "Goat Meat", measure: "1kg" },
    { ingredientName: "Dried Guajillo Chilies", measure: "4" },
    { ingredientName: "Beef Broth", measure: "4 cups" },
    { ingredientName: "Corn Tortillas", measure: "for serving" }
  ],
}
  ]);

  const handleChangeCategory = (category) => {
    setActiveCategory(category);
  };

  // Filter foods by active category during rendering
  const filteredfoods = allFood.filter(
    (food) => food.category === activeCategory
  );

  return (
  <View style={styles.container}>
    <StatusBar style="dark" />
    <FlatList
      data={filteredfoods}
      keyExtractor={(item) => item.idFood}
      numColumns={2}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContainer}
      columnWrapperStyle={{ justifyContent: 'space-between', paddingHorizontal: wp(4) }}
      ListHeaderComponent={
        <>
          {/* Header Section */}
          <View style={styles.headerContainer} testID="headerContainer">
            <Image
              source={{ uri: 'https://cdn.pixabay.com/photo/2017/02/23/13/05/avatar-2092113_1280.png' }}
              style={styles.avatar}
            />
            <Text style={styles.greetingText}>Hello, User!</Text>
          </View>

          {/* Title Section */}
          <View style={styles.titleContainer}>
            <Text style={styles.title}>Make your own food,</Text>
            <Text style={styles.subtitle}>
              stay at <Text style={styles.highlight}>home</Text>
            </Text>
          </View>

          {/* Category Section */}
          <View testID="categoryList" style={{ marginBottom: hp(2) }}>
            <Categories
              categories={categories}
              activeCategory={activeCategory}
              handleChangeCategory={handleChangeCategory}
            />
          </View>
        </>
      }
      renderItem={({ item, index }) => (
        <ArticleCard 
          item={item} 
          index={index} 
          navigation={navigation} 
        />
      )}
    />
  </View>
);

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF", // white
  },
  scrollContainer: {
    paddingBottom: 50,
    paddingTop: hp(14), // pt-14 equivalent
  },
  headerContainer: {
    marginHorizontal: wp(4), // mx-4 equivalent
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: hp(2),
    marginTop: hp(-8.5),
  },
  avatar: {
    height: hp(5),
    width: hp(5.5),
  },
  greetingText: {
    fontSize: hp(1.7),
    color: "#52525B", // neutral-600
    fontWeight: "600", // font-semibold
    backgroundColor: "#F3F4F6", // gray-100
    paddingHorizontal: wp(2), // px-2
    paddingVertical: hp(0.5), // py-1
    borderRadius: 9999, // full rounded
    textAlign: "center",
  },
  titleContainer: {
    marginHorizontal: wp(4), // mx-4
    marginBottom: hp(2), // mb-2
  },
  title: {
    fontSize: hp(3.8),
    fontWeight: "600", // font-semibold
    color: "#52525B", // neutral-600
  },
  subtitle: {
    fontSize: hp(3.8),
    fontWeight: "600", // font-semibold
    color: "#52525B", // neutral-600
  },
  highlight: {
    color: "#F59E0B", // amber-400
  },
});
