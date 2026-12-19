/* Foodify phase 0 mock data — same shape as future API. Prices integer EGP. Bilingual names/descriptions {ar,en}. */
window.FOODIFY_DATA = {
  "categories": [
    {
      "id": "main-dishes",
      "name": {
        "ar": "أطباق رئيسية",
        "en": "Main Dishes"
      }
    },
    {
      "id": "appetizers",
      "name": {
        "ar": "مقبلات",
        "en": "Appetizers"
      }
    },
    {
      "id": "sides",
      "name": {
        "ar": "أطباق جانبية",
        "en": "Sides"
      }
    },
    {
      "id": "drinks",
      "name": {
        "ar": "مشروبات",
        "en": "Drinks"
      }
    },
    {
      "id": "desserts",
      "name": {
        "ar": "حلويات",
        "en": "Desserts"
      }
    }
  ],
  "items": [
    {
      "id": "grilled-chicken",
      "name": {
        "ar": "فراخ مشوية",
        "en": "Grilled Chicken"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "فراخ",
        "en": "Chicken"
      },
      "priceEGP": 230,
      "isAvailable": true,
      "description": {
        "ar": "فراخ مشوية طرية ومتبلة بالأعشاب وطعمها غني.",
        "en": "Tender herb-marinated grilled chicken with rich flavor."
      },
      "badges": [
        "best-seller"
      ],
      "image": "assets/main-dishes/grilled-chicken.jpg"
    },
    {
      "id": "fried-chicken",
      "name": {
        "ar": "فراخ مقلية",
        "en": "Fried Chicken"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "فراخ",
        "en": "Chicken"
      },
      "priceEGP": 200,
      "isAvailable": true,
      "description": {
        "ar": "فراخ مقلية دهبية ومقرمشة من بره وطرية من جوه.",
        "en": "Golden crispy fried chicken, juicy inside."
      },
      "badges": [
        "best-seller"
      ],
      "image": "assets/main-dishes/fried-chicken.jpg"
    },
    {
      "id": "chicken-curry",
      "name": {
        "ar": "فراخ بالكاري",
        "en": "Chicken Curry"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "فراخ",
        "en": "Chicken"
      },
      "priceEGP": 180,
      "isAvailable": true,
      "description": {
        "ar": "قطع فراخ طرية في صوص كاري غني ومتبل.",
        "en": "Tender chicken pieces in a rich, spiced curry sauce."
      },
      "badges": [
        "spicy"
      ],
      "image": "assets/main-dishes/chicken-curry.jpg"
    },
    {
      "id": "beef-steak",
      "name": {
        "ar": "ستيك لحم",
        "en": "Beef Steak"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "لحم",
        "en": "Beef"
      },
      "priceEGP": 400,
      "isAvailable": true,
      "description": {
        "ar": "ستيك لحم مشوي حسب الطلب، طري وعصاري.",
        "en": "Tender beef steak grilled just the way you like it."
      },
      "badges": [
        "best-seller"
      ],
      "image": "assets/main-dishes/beef-steak.jpg"
    },
    {
      "id": "beef-burger",
      "name": {
        "ar": "برجر لحم",
        "en": "Beef Burger"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "لحم",
        "en": "Beef"
      },
      "priceEGP": 150,
      "isAvailable": true,
      "description": {
        "ar": "برجر لحم طري داخل خبز محمص طازج.",
        "en": "Juicy beef burger in a fresh toasted bun."
      },
      "badges": [],
      "image": "assets/main-dishes/beef-burger.jpg"
    },
    {
      "id": "beef-lamb",
      "name": {
        "ar": "ضأن مشوي",
        "en": "Beef Lamb"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "لحم",
        "en": "Beef"
      },
      "priceEGP": 350,
      "isAvailable": true,
      "description": {
        "ar": "لحم ضأن طري مطهو على مهله ونكهته غنية.",
        "en": "Slow-cooked tender lamb with rich flavor."
      },
      "badges": [],
      "image": "assets/main-dishes/beef-lamb.jpg"
    },
    {
      "id": "grilled-fish",
      "name": {
        "ar": "سمك مشوي",
        "en": "Grilled Fish"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "سمك",
        "en": "Fish"
      },
      "priceEGP": 300,
      "isAvailable": true,
      "description": {
        "ar": "فيليه سمك مشوي متبل بالأعشاب والليمون.",
        "en": "Grilled fish fillet seasoned with herbs and lemon."
      },
      "badges": [],
      "image": "assets/main-dishes/grilled-fish.jpg"
    },
    {
      "id": "fried-fish",
      "name": {
        "ar": "سمك مقلي",
        "en": "Fried Fish"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "سمك",
        "en": "Fish"
      },
      "priceEGP": 250,
      "isAvailable": true,
      "description": {
        "ar": "فيليه سمك مقلي مقرمش ودهبي.",
        "en": "Crispy golden fried fish fillet."
      },
      "badges": [],
      "image": "assets/main-dishes/fried-fish.jpg"
    },
    {
      "id": "sayadeya-fish",
      "name": {
        "ar": "سمك صيادية",
        "en": "Sayadeya Fish"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "سمك",
        "en": "Fish"
      },
      "priceEGP": 300,
      "isAvailable": true,
      "description": {
        "ar": "سمك صيادية على الطريقة التقليدية مع أرز أبيض وبصل مقلي.",
        "en": "Traditional sayadeya fish with white rice and fried onions."
      },
      "badges": [
        "best-seller"
      ],
      "image": "assets/main-dishes/sayadeya-fish.jpg"
    },
    {
      "id": "green-salad",
      "name": {
        "ar": "سلطة خضراء",
        "en": "Green Salad"
      },
      "category": "appetizers",
      "subcategory": {
        "ar": "سلطات",
        "en": "Salads"
      },
      "priceEGP": 50,
      "isAvailable": true,
      "description": {
        "ar": "خضار طازجة مقرمشة مع دريسنج خفيف.",
        "en": "Crisp fresh vegetables with a light dressing."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/appetizers/green-salad.jpg"
    },
    {
      "id": "grilled-salad",
      "name": {
        "ar": "سلطة مشوية",
        "en": "Grilled Salad"
      },
      "category": "appetizers",
      "subcategory": {
        "ar": "سلطات",
        "en": "Salads"
      },
      "priceEGP": 100,
      "isAvailable": true,
      "description": {
        "ar": "خضار مشوية بنكهة مدخنة مع دريسنج لذيذ.",
        "en": "Smoky grilled vegetables with a tasty dressing."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/appetizers/grilled-salad.jpg"
    },
    {
      "id": "caesar-salad",
      "name": {
        "ar": "سلطة سيزر",
        "en": "Caesar Salad"
      },
      "category": "appetizers",
      "subcategory": {
        "ar": "سلطات",
        "en": "Salads"
      },
      "priceEGP": 110,
      "isAvailable": true,
      "description": {
        "ar": "خس مقرمش وكروتون وصوص سيزر كريمي.",
        "en": "Crisp lettuce, croutons and creamy Caesar sauce."
      },
      "badges": [],
      "image": "assets/appetizers/caesar-salad.jpg"
    },
    {
      "id": "chicken-soup",
      "name": {
        "ar": "شوربة فراخ",
        "en": "Chicken Soup"
      },
      "category": "appetizers",
      "subcategory": {
        "ar": "شوربة",
        "en": "Soups"
      },
      "priceEGP": 120,
      "isAvailable": true,
      "description": {
        "ar": "شوربة دافية غنية بقطع فراخ طرية.",
        "en": "Warm, rich soup with tender chicken pieces."
      },
      "badges": [],
      "image": "assets/appetizers/chicken-soup.jpg"
    },
    {
      "id": "mushroom-soup",
      "name": {
        "ar": "شوربة مشروم",
        "en": "Mushroom Soup"
      },
      "category": "appetizers",
      "subcategory": {
        "ar": "شوربة",
        "en": "Soups"
      },
      "priceEGP": 130,
      "isAvailable": true,
      "description": {
        "ar": "شوربة كريمية غنية بالمشروم.",
        "en": "Rich and creamy mushroom soup."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/appetizers/mushroom-soup.jpg"
    },
    {
      "id": "lentil-soup",
      "name": {
        "ar": "شوربة عدس",
        "en": "Lentil Soup"
      },
      "category": "appetizers",
      "subcategory": {
        "ar": "شوربة",
        "en": "Soups"
      },
      "priceEGP": 140,
      "isAvailable": true,
      "description": {
        "ar": "شوربة عدس تقليدية متبلة ودافية.",
        "en": "Traditional spiced lentil soup, warm and hearty."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/appetizers/lentil-soup.jpg"
    },
    {
      "id": "tea",
      "name": {
        "ar": "شاي",
        "en": "Tea"
      },
      "category": "drinks",
      "subcategory": {
        "ar": "مشروبات سخنة",
        "en": "Hot Drinks"
      },
      "priceEGP": 30,
      "isAvailable": true,
      "description": {
        "ar": "شاي أسود ساخن وطازج.",
        "en": "Hot, fresh black tea."
      },
      "badges": [],
      "image": "assets/drinks/tea.jpg"
    },
    {
      "id": "coffee",
      "name": {
        "ar": "قهوة",
        "en": "Coffee"
      },
      "category": "drinks",
      "subcategory": {
        "ar": "مشروبات سخنة",
        "en": "Hot Drinks"
      },
      "priceEGP": 50,
      "isAvailable": true,
      "description": {
        "ar": "قهوة غنية وطازجة.",
        "en": "Rich, freshly brewed coffee."
      },
      "badges": [],
      "image": "assets/drinks/coffee.jpg"
    },
    {
      "id": "hot-chocolate",
      "name": {
        "ar": "هوت شوكليت",
        "en": "Hot Chocolate"
      },
      "category": "drinks",
      "subcategory": {
        "ar": "مشروبات سخنة",
        "en": "Hot Drinks"
      },
      "priceEGP": 70,
      "isAvailable": true,
      "description": {
        "ar": "مشروب شوكولاتة سخن وكريمي.",
        "en": "Hot and creamy chocolate drink."
      },
      "badges": [],
      "image": "assets/drinks/hot-chocolate.jpg"
    },
    {
      "id": "orange-juice",
      "name": {
        "ar": "عصير برتقال",
        "en": "Orange Juice"
      },
      "category": "drinks",
      "subcategory": {
        "ar": "مشروبات باردة",
        "en": "Cold Drinks"
      },
      "priceEGP": 60,
      "isAvailable": true,
      "description": {
        "ar": "عصير برتقال فريش حلو ومنعش.",
        "en": "Fresh, sweet and refreshing orange juice."
      },
      "badges": [],
      "image": "assets/drinks/orange-juice.jpg"
    },
    {
      "id": "lemon-juice",
      "name": {
        "ar": "عصير ليمون",
        "en": "Lemon Juice"
      },
      "category": "drinks",
      "subcategory": {
        "ar": "مشروبات باردة",
        "en": "Cold Drinks"
      },
      "priceEGP": 60,
      "isAvailable": true,
      "description": {
        "ar": "عصير ليمون فريش منعش.",
        "en": "Fresh and refreshing lemon juice."
      },
      "badges": [],
      "image": "assets/drinks/lemon-juice.jpg"
    },
    {
      "id": "soft-drinks",
      "name": {
        "ar": "مشروبات غازية",
        "en": "Soft Drinks"
      },
      "category": "drinks",
      "subcategory": {
        "ar": "مشروبات باردة",
        "en": "Cold Drinks"
      },
      "priceEGP": 40,
      "isAvailable": true,
      "description": {
        "ar": "مشروب غازي ساقع ومنعش.",
        "en": "Cold and refreshing soft drink."
      },
      "badges": [],
      "image": "assets/drinks/soft-drinks.jpg"
    },
    {
      "id": "chocolate-cake",
      "name": {
        "ar": "كيكة شوكولاتة",
        "en": "Chocolate Cake"
      },
      "category": "desserts",
      "subcategory": {
        "ar": "كيك",
        "en": "Cakes"
      },
      "priceEGP": 80,
      "isAvailable": true,
      "description": {
        "ar": "كيكة شوكولاتة غنية وطرية مليانة كاكاو.",
        "en": "Rich, moist chocolate cake loaded with cocoa flavor."
      },
      "badges": [
        "best-seller",
        "vegetarian"
      ],
      "image": "assets/desserts/chocolate-cake.jpg"
    },
    {
      "id": "strawberry-cake",
      "name": {
        "ar": "كيكة فراولة",
        "en": "Strawberry Cake"
      },
      "category": "desserts",
      "subcategory": {
        "ar": "كيك",
        "en": "Cakes"
      },
      "priceEGP": 100,
      "isAvailable": true,
      "description": {
        "ar": "كيكة خفيفة وحلوة بطبقات فراولة طازجة.",
        "en": "Light, sweet cake layered with fresh strawberries."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/desserts/strawberry-cake.jpg"
    },
    {
      "id": "vanilla-cake",
      "name": {
        "ar": "كيكة فانيليا",
        "en": "Vanilla Cake"
      },
      "category": "desserts",
      "subcategory": {
        "ar": "كيك",
        "en": "Cakes"
      },
      "priceEGP": 80,
      "isAvailable": true,
      "description": {
        "ar": "كيكة إسفنجية طرية بنكهة فانيليا حلوة.",
        "en": "Soft and fluffy sponge cake with sweet vanilla flavor."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/desserts/vanilla-cake.jpg"
    },
    {
      "id": "crispy-potato-fries",
      "name": {
        "ar": "بطاطس مقلية",
        "en": "Crispy Potato Fries"
      },
      "category": "sides",
      "subcategory": {
        "ar": "أطباق جانبية",
        "en": "Sides"
      },
      "priceEGP": 45,
      "isAvailable": true,
      "description": {
        "ar": "بطاطس دهبية متبلة برشة ملح وفلفل وتتقدم سخنة.",
        "en": "Golden fries seasoned with salt and pepper, served hot."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/sides/crispy-potato-fries.jpg"
    },
    {
      "id": "tahini-garlic-sauce",
      "name": {
        "ar": "طحينة بالثوم",
        "en": "Tahini Garlic Sauce"
      },
      "category": "sides",
      "subcategory": {
        "ar": "أطباق جانبية",
        "en": "Sides"
      },
      "priceEGP": 30,
      "isAvailable": true,
      "description": {
        "ar": "طحينة ناعمة بالثوم والليمون.",
        "en": "Smooth tahini blended with fresh garlic and lemon."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/sides/tahini-garlic-sauce.jpg"
    },
    {
      "id": "baladi-bread",
      "name": {
        "ar": "عيش بلدي (2 رغيف)",
        "en": "Baladi Bread (2 pcs)"
      },
      "category": "sides",
      "subcategory": {
        "ar": "أطباق جانبية",
        "en": "Sides"
      },
      "priceEGP": 15,
      "isAvailable": true,
      "description": {
        "ar": "عيش بلدي مصري طري ومحمص خفيف.",
        "en": "Traditional Egyptian flatbread, soft and lightly toasted."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/sides/baladi-bread.jpg"
    },
    {
      "id": "egyptian-spiced-rice",
      "name": {
        "ar": "رز مصري متبل",
        "en": "Egyptian Spiced Rice"
      },
      "category": "sides",
      "subcategory": {
        "ar": "أطباق جانبية",
        "en": "Sides"
      },
      "priceEGP": 45,
      "isAvailable": true,
      "description": {
        "ar": "رز مفلفل بالكركم والقرفة ولمسة زبدة.",
        "en": "Fluffy rice cooked with turmeric, cinnamon, and a touch of butter."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/sides/egyptian-spiced-rice.jpg"
    },
    {
      "id": "mixed-pickles",
      "name": {
        "ar": "مخلل مشكل",
        "en": "Mixed Pickles"
      },
      "category": "sides",
      "subcategory": {
        "ar": "أطباق جانبية",
        "en": "Sides"
      },
      "priceEGP": 25,
      "isAvailable": true,
      "description": {
        "ar": "تشكيلة خضار مخلل حامضة وحارة خفيف.",
        "en": "Assorted pickled vegetables with a tangy, mildly spicy kick."
      },
      "badges": [
        "vegetarian",
        "spicy"
      ],
      "image": "assets/sides/mixed-pickles.jpg"
    },
    {
      "id": "classic-hummus",
      "name": {
        "ar": "حمص كلاسيك",
        "en": "Classic Hummus"
      },
      "category": "sides",
      "subcategory": {
        "ar": "أطباق جانبية",
        "en": "Sides"
      },
      "priceEGP": 60,
      "isAvailable": true,
      "description": {
        "ar": "حمص كريمي بزيت الزيتون والبابريكا.",
        "en": "Creamy chickpea dip garnished with olive oil and paprika."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/sides/classic-hummus.jpg"
    },
    {
      "id": "chicken-shawarma-plate",
      "name": {
        "ar": "طبق شاورما فراخ",
        "en": "Chicken Shawarma Plate"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "فراخ",
        "en": "Chicken"
      },
      "priceEGP": 220,
      "isAvailable": true,
      "description": {
        "ar": "شاورما فراخ متبلة مع ثومية ومخلل وبطاطس.",
        "en": "Seasoned chicken shawarma with garlic sauce, pickles and fries."
      },
      "badges": [
        "best-seller"
      ],
      "image": "assets/main-dishes/chicken-shawarma-plate.jpg"
    },
    {
      "id": "beef-kofta",
      "name": {
        "ar": "كفتة لحم",
        "en": "Beef Kofta"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "لحم",
        "en": "Beef"
      },
      "priceEGP": 320,
      "isAvailable": true,
      "description": {
        "ar": "كفتة لحم متبلة مشوية على الفحم مع طحينة وعيش بلدي.",
        "en": "Seasoned beef kofta charcoal-grilled, with tahini and baladi bread."
      },
      "badges": [],
      "image": "assets/main-dishes/beef-kofta.jpg"
    },
    {
      "id": "molokhia-with-chicken",
      "name": {
        "ar": "ملوخية بالفراخ",
        "en": "Molokhia with Chicken"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "أكلات مصرية",
        "en": "Egyptian Dishes"
      },
      "priceEGP": 260,
      "isAvailable": true,
      "description": {
        "ar": "ملوخية تقليدية مع فراخ طرية ورز أبيض.",
        "en": "Traditional molokhia with tender chicken and white rice."
      },
      "badges": [],
      "image": "assets/main-dishes/molokhia-with-chicken.jpg"
    },
    {
      "id": "koshary",
      "name": {
        "ar": "كشري",
        "en": "Koshary"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "أكلات مصرية",
        "en": "Egyptian Dishes"
      },
      "priceEGP": 90,
      "isAvailable": true,
      "description": {
        "ar": "رز وعدس ومكرونة مع بصل مقرمش وصوص طماطم.",
        "en": "Rice, lentils and pasta with crispy onions and tomato sauce."
      },
      "badges": [
        "vegetarian",
        "best-seller"
      ],
      "image": "assets/main-dishes/koshary.jpg"
    },
    {
      "id": "hawawshi",
      "name": {
        "ar": "حواوشي",
        "en": "Hawawshi"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "أكلات مصرية",
        "en": "Egyptian Dishes"
      },
      "priceEGP": 180,
      "isAvailable": true,
      "description": {
        "ar": "لحمة مفرومة متبلة مستوية جوه عيش بلدي مقرمش.",
        "en": "Spiced minced beef baked inside crispy baladi bread."
      },
      "badges": [
        "spicy"
      ],
      "image": "assets/main-dishes/hawawshi.jpg"
    },
    {
      "id": "macarona-bechamel",
      "name": {
        "ar": "مكرونة بشاميل",
        "en": "Macarona Bechamel"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "أكلات مصرية",
        "en": "Egyptian Dishes"
      },
      "priceEGP": 190,
      "isAvailable": true,
      "description": {
        "ar": "مكرونة في الفرن بطبقات لحمة مفرومة وبشاميل كريمي.",
        "en": "Baked pasta layered with minced beef and creamy bechamel."
      },
      "badges": [],
      "image": "assets/main-dishes/macarona-bechamel.jpg"
    },
    {
      "id": "om-ali",
      "name": {
        "ar": "أم علي",
        "en": "Om Ali"
      },
      "category": "desserts",
      "subcategory": {
        "ar": "حلويات مصرية",
        "en": "Egyptian Desserts"
      },
      "priceEGP": 110,
      "isAvailable": true,
      "description": {
        "ar": "أم علي سخنة باللبن والمكسرات والزبيب.",
        "en": "Hot Om Ali with milk, nuts and raisins."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/desserts/om-ali.jpg"
    },
    {
      "id": "mango-juice",
      "name": {
        "ar": "عصير مانجا",
        "en": "Mango Juice"
      },
      "category": "drinks",
      "subcategory": {
        "ar": "مشروبات باردة",
        "en": "Cold Drinks"
      },
      "priceEGP": 80,
      "isAvailable": true,
      "description": {
        "ar": "عصير مانجا فريش تقيل وحلو.",
        "en": "Fresh, thick and sweet mango juice."
      },
      "badges": [],
      "image": "assets/drinks/mango-juice.jpg"
    },
    {
      "id": "ful-medames",
      "name": {
        "ar": "فول مدمس",
        "en": "Ful Medames"
      },
      "category": "appetizers",
      "subcategory": {
        "ar": "فول",
        "en": "Beans"
      },
      "priceEGP": 60,
      "isAvailable": true,
      "description": {
        "ar": "فول مدمس على مهله بزيت الزيتون والليمون والكمون، مع عيش بلدي.",
        "en": "Slow-cooked fava beans with olive oil, lemon and cumin, served with baladi bread."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/appetizers/ful-medames.jpg"
    },
    {
      "id": "egyptian-taameya",
      "name": {
        "ar": "طعمية مصرية",
        "en": "Egyptian Taameya"
      },
      "category": "appetizers",
      "subcategory": {
        "ar": "مقليات",
        "en": "Fried"
      },
      "priceEGP": 70,
      "isAvailable": true,
      "description": {
        "ar": "طعمية مصرية مقرمشة من بره وطرية من جوه، مع طحينة وعيش بلدي.",
        "en": "Crispy Egyptian falafel, soft inside, with tahini and baladi bread."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/appetizers/egyptian-taameya.jpg"
    },
    {
      "id": "baba-ghanoush",
      "name": {
        "ar": "بابا غنوج",
        "en": "Baba Ghanoush"
      },
      "category": "sides",
      "subcategory": {
        "ar": "صوصات",
        "en": "Dips"
      },
      "priceEGP": 65,
      "isAvailable": true,
      "description": {
        "ar": "باذنجان مدخن مهروس مع طحينة وليمون وثوم.",
        "en": "Smoky mashed eggplant with tahini, lemon and garlic."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/sides/baba-ghanoush.jpg"
    },
    {
      "id": "stuffed-grape-leaves",
      "name": {
        "ar": "محشي ورق عنب",
        "en": "Stuffed Grape Leaves"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "محشي",
        "en": "Mahshi"
      },
      "priceEGP": 80,
      "isAvailable": true,
      "description": {
        "ar": "ورق عنب محشي أرز متبل بالأعشاب والليمون.",
        "en": "Grape leaves stuffed with herb-and-lemon seasoned rice."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/main-dishes/stuffed-grape-leaves.jpg"
    },
    {
      "id": "stuffed-zucchini",
      "name": {
        "ar": "محشي كوسا",
        "en": "Stuffed Zucchini"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "محشي",
        "en": "Mahshi"
      },
      "priceEGP": 85,
      "isAvailable": true,
      "description": {
        "ar": "كوسا محشية أرز ولحم مفروم في صلصة طماطم.",
        "en": "Zucchini stuffed with rice and minced beef in tomato sauce."
      },
      "badges": [],
      "image": "assets/main-dishes/stuffed-zucchini.jpg"
    },
    {
      "id": "beef-fatta",
      "name": {
        "ar": "فتة لحم",
        "en": "Beef Fatta"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "لحم",
        "en": "Beef"
      },
      "priceEGP": 120,
      "isAvailable": true,
      "description": {
        "ar": "فتة بالعيش المحمص والأرز وصلصة الثوم والخل وقطع اللحم.",
        "en": "Fatta with toasted bread, rice, garlic-vinegar sauce and beef pieces."
      },
      "badges": [],
      "image": "assets/main-dishes/beef-fatta.jpg"
    },
    {
      "id": "kunafa",
      "name": {
        "ar": "كنافة ناعمة",
        "en": "Soft Kunafa"
      },
      "category": "desserts",
      "subcategory": {
        "ar": "حلويات شرقية",
        "en": "Oriental Sweets"
      },
      "priceEGP": 100,
      "isAvailable": true,
      "description": {
        "ar": "كنافة ناعمة بالسمن البلدي والقشطة وشربات خفيف.",
        "en": "Soft kunafa with baladi ghee, cream and light syrup."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/desserts/kunafa.jpg"
    },
    {
      "id": "basbousa",
      "name": {
        "ar": "بسبوسة",
        "en": "Basbousa"
      },
      "category": "desserts",
      "subcategory": {
        "ar": "حلويات شرقية",
        "en": "Oriental Sweets"
      },
      "priceEGP": 80,
      "isAvailable": true,
      "description": {
        "ar": "بسبوسة دهبية بالسميد وجوز الهند وشربات خفيف.",
        "en": "Golden semolina basbousa with coconut and light syrup."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/desserts/basbousa.jpg"
    },
    {
      "id": "qeshta-bil-laban",
      "name": {
        "ar": "قشطة بلبن",
        "en": "Qeshta bil Laban"
      },
      "category": "desserts",
      "subcategory": {
        "ar": "حلويات شرقية",
        "en": "Oriental Sweets"
      },
      "priceEGP": 70,
      "isAvailable": true,
      "description": {
        "ar": "قشطة باردة باللبن والعسل والمكسرات.",
        "en": "Chilled cream with milk, honey and nuts."
      },
      "badges": [
        "vegetarian"
      ],
      "image": "assets/desserts/qeshta-bil-laban.jpg"
    },
    {
      "id": "beef-shawarma-plate",
      "name": {
        "ar": "شاورما لحم",
        "en": "Beef Shawarma Plate"
      },
      "category": "main-dishes",
      "subcategory": {
        "ar": "لحم",
        "en": "Beef"
      },
      "priceEGP": 250,
      "isAvailable": true,
      "description": {
        "ar": "شاورما لحم متبلة على السيخ مع طحينة وبصل وبقدونس وعيش بلدي.",
        "en": "Spit-roasted seasoned beef shawarma with tahini, onion, parsley and baladi bread."
      },
      "badges": [
        "best-seller"
      ],
      "image": "assets/main-dishes/beef-shawarma-plate.jpg"
    }
  ],
  "offers": [
    {
      "id": "chicken-lover-combo",
      "name": {
        "ar": "كومبو عشاق الفراخ",
        "en": "Chicken Lover Combo"
      },
      "description": {
        "ar": "فراخ مشوية + شوربة فراخ + عصير برتقال",
        "en": "Grilled Chicken + Chicken Soup + Orange Juice"
      },
      "priceEGP": 350,
      "compareAtEGP": 430,
      "isAvailable": true,
      "image": "assets/offers/chicken-lover-combo.jpg",
      "badges": [
        "offer"
      ]
    },
    {
      "id": "beef-master-meal",
      "name": {
        "ar": "وجبة اللحم الكبيرة",
        "en": "Beef Master Meal"
      },
      "description": {
        "ar": "ستيك لحم + سلطة خضراء + مشروب غازي",
        "en": "Beef Steak + Green Salad + Soft Drink"
      },
      "priceEGP": 450,
      "compareAtEGP": 500,
      "isAvailable": true,
      "image": "assets/offers/beef-master-meal.jpg",
      "badges": [
        "offer"
      ]
    },
    {
      "id": "sweet-light-combo",
      "name": {
        "ar": "كومبو حلو وخفيف",
        "en": "Sweet & Light Combo"
      },
      "description": {
        "ar": "سلطة سيزر + كيكة شوكولاتة + قهوة",
        "en": "Caesar Salad + Chocolate Cake + Coffee"
      },
      "priceEGP": 220,
      "compareAtEGP": 280,
      "isAvailable": true,
      "image": "assets/offers/sweet-light-combo.jpg",
      "badges": [
        "offer"
      ]
    }
  ],
  "zones": [
    {
      "id": "cairo",
      "name": {
        "ar": "القاهرة",
        "en": "Cairo"
      },
      "areas": [
        {
          "id": "cairo-central",
          "name": {
            "ar": "وسط البلد / جاردن سيتي / الزمالك",
            "en": "Downtown / Garden City / Zamalek"
          },
          "feeEGP": 30,
          "eta": {
            "ar": "30-45 دقيقة",
            "en": "30-45 min"
          }
        },
        {
          "id": "cairo-mid",
          "name": {
            "ar": "مدينة نصر / مصر الجديدة / المعادي / شبرا",
            "en": "Nasr City / Heliopolis / Maadi / Shubra"
          },
          "feeEGP": 45,
          "eta": {
            "ar": "45-60 دقيقة",
            "en": "45-60 min"
          }
        },
        {
          "id": "cairo-outskirts",
          "name": {
            "ar": "التجمع / الرحاب / مدينتي / العبور",
            "en": "New Cairo / Rehab / Madinaty / Obour"
          },
          "feeEGP": 60,
          "eta": {
            "ar": "60-90 دقيقة",
            "en": "60-90 min"
          }
        }
      ]
    },
    {
      "id": "giza",
      "name": {
        "ar": "الجيزة",
        "en": "Giza"
      },
      "areas": [
        {
          "id": "giza-central",
          "name": {
            "ar": "الدقي / المهندسين / إمبابة",
            "en": "Dokki / Mohandessin / Imbaba"
          },
          "feeEGP": 35,
          "eta": {
            "ar": "35-50 دقيقة",
            "en": "35-50 min"
          }
        },
        {
          "id": "giza-mid",
          "name": {
            "ar": "الجيزة / الهرم / فيصل",
            "en": "Giza / Haram / Faisal"
          },
          "feeEGP": 45,
          "eta": {
            "ar": "45-65 دقيقة",
            "en": "45-65 min"
          }
        },
        {
          "id": "giza-outskirts",
          "name": {
            "ar": "6 أكتوبر / الشيخ زايد",
            "en": "6th of October / Sheikh Zayed"
          },
          "feeEGP": 65,
          "eta": {
            "ar": "60-90 دقيقة",
            "en": "60-90 min"
          }
        }
      ]
    }
  ],
  "promoCodes": {
    "FOODIFY10": 10
  },
  "whatsappNumber": "201286995052",
  "minOrderEGP": 150,
  "freeDeliveryOverEGP": 800
};
