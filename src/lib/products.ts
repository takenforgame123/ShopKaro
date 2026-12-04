export const categories = ['Electronics', 'Fashion', 'Home', 'Beauty', 'Sports', 'Groceries'] as const;
export type Category = typeof categories[number];
export interface Product { id: number; name: string; category: Category; price: number; oldPrice: number; discount: number; rating: number; image: string; stock: number; description: string; }
const image78 = { url: 'https://picsum.photos/seed/shopscale-78/600/600' };
const image79 = { url: 'https://picsum.photos/seed/shopscale-79/600/600' };
const image80 = { url: 'https://picsum.photos/seed/shopscale-80/600/600' };
const image81 = { url: 'https://picsum.photos/seed/shopscale-81/600/600' };
const image82 = { url: 'https://picsum.photos/seed/shopscale-82/600/600' };
const image99 = { url: 'https://picsum.photos/seed/shopscale-99/600/600' };
const image83 = { url: 'https://picsum.photos/seed/shopscale-83/600/600' };
const image84 = { url: 'https://picsum.photos/seed/shopscale-84/600/600' };
const image85 = { url: 'https://picsum.photos/seed/shopscale-85/600/600' };
const image86 = { url: 'https://picsum.photos/seed/shopscale-86/600/600' };
const image87 = { url: 'https://picsum.photos/seed/shopscale-87/600/600' };
const image88 = { url: 'https://picsum.photos/seed/shopscale-88/600/600' };
const image11 = { url: 'https://picsum.photos/seed/shopscale-11/600/600' };
const image12 = { url: 'https://picsum.photos/seed/shopscale-12/600/600' };
const image13 = { url: 'https://picsum.photos/seed/shopscale-13/600/600' };
const image14 = { url: 'https://picsum.photos/seed/shopscale-14/600/600' };
const image15 = { url: 'https://picsum.photos/seed/shopscale-15/600/600' };
const image43 = { url: 'https://picsum.photos/seed/shopscale-43/600/600' };
const image1 = { url: 'https://picsum.photos/seed/shopscale-1/600/600' };
const image2 = { url: 'https://picsum.photos/seed/shopscale-2/600/600' };
const image3 = { url: 'https://picsum.photos/seed/shopscale-3/600/600' };
const image4 = { url: 'https://picsum.photos/seed/shopscale-4/600/600' };
const image5 = { url: 'https://picsum.photos/seed/shopscale-5/600/600' };
const image6 = { url: 'https://picsum.photos/seed/shopscale-6/600/600' };
const image137 = { url: 'https://picsum.photos/seed/shopscale-137/600/600' };
const image138 = { url: 'https://picsum.photos/seed/shopscale-138/600/600' };
const image139 = { url: 'https://picsum.photos/seed/shopscale-139/600/600' };
const image140 = { url: 'https://picsum.photos/seed/shopscale-140/600/600' };
const image141 = { url: 'https://picsum.photos/seed/shopscale-141/600/600' };
const image142 = { url: 'https://picsum.photos/seed/shopscale-142/600/600' };
const image16 = { url: 'https://picsum.photos/seed/shopscale-16/600/600' };
const image17 = { url: 'https://picsum.photos/seed/shopscale-17/600/600' };
const image18 = { url: 'https://picsum.photos/seed/shopscale-18/600/600' };
const image19 = { url: 'https://picsum.photos/seed/shopscale-19/600/600' };
const image20 = { url: 'https://picsum.photos/seed/shopscale-20/600/600' };
const image21 = { url: 'https://picsum.photos/seed/shopscale-21/600/600' };
export const products: Product[] = [
{"id": 78, "name": "Apple MacBook Pro 14 Inch Space Grey", "category": "Electronics", "price": 240000, "oldPrice": 251810, "discount": 5, "rating": 4, "stock": 24, "description": "The MacBook Pro 14 Inch in Space Grey is a powerful and sleek laptop, featuring Apple's M1 Pro chip for exceptional performance and a stunning Retina display.", image: image78.url },
{"id": 79, "name": "Asus Zenbook Pro Dual Screen Laptop", "category": "Electronics", "price": 216000, "oldPrice": 243080, "discount": 11, "rating": 4, "stock": 45, "description": "The Asus Zenbook Pro Dual Screen Laptop is a high-performance device with dual screens, providing productivity and versatility for creative professionals.", image: image79.url },
{"id": 80, "name": "Huawei Matebook X Pro", "category": "Electronics", "price": 168000, "oldPrice": 185390, "discount": 9, "rating": 5.0, "stock": 75, "description": "The Huawei Matebook X Pro is a slim and stylish laptop with a high-resolution touchscreen display, offering a premium experience for users on the go.", image: image80.url },
{"id": 81, "name": "Lenovo Yoga 920", "category": "Electronics", "price": 132000, "oldPrice": 141250, "discount": 7, "rating": 4, "stock": 40, "description": "The Lenovo Yoga 920 is a 2-in-1 convertible laptop with a flexible hinge, allowing you to use it as a laptop or tablet, offering versatility and portability.", image: image81.url },
{"id": 82, "name": "New DELL XPS 13 9300 Laptop", "category": "Electronics", "price": 180000, "oldPrice": 204290, "discount": 12, "rating": 4, "stock": 74, "description": "The New DELL XPS 13 9300 Laptop is a compact and powerful device, featuring a virtually borderless InfinityEdge display and high-end performance for various tasks.", image: image82.url },
{"id": 99, "name": "Amazon Echo Plus", "category": "Electronics", "price": 12000, "oldPrice": 13650, "discount": 12, "rating": 5.0, "stock": 61, "description": "The Amazon Echo Plus is a smart speaker with built-in Alexa voice control. It features premium sound quality and serves as a hub for controlling smart home devices.", image: image99.url },
{"id": 83, "name": "Blue & Black Check Shirt", "category": "Fashion", "price": 3600, "oldPrice": 4250, "discount": 15, "rating": 4, "stock": 38, "description": "The Blue & Black Check Shirt is a stylish and comfortable men's shirt featuring a classic check pattern. Made from high-quality fabric, it's suitable for both casual and semi-formal occasions.", image: image83.url },
{"id": 84, "name": "Gigabyte Aorus Men Tshirt", "category": "Fashion", "price": 3000, "oldPrice": 3030, "discount": 1, "rating": 4, "stock": 90, "description": "The Gigabyte Aorus Men Tshirt is a cool and casual shirt for gaming enthusiasts. With the Aorus logo and sleek design, it's perfect for expressing your gaming style.", image: image84.url },
{"id": 85, "name": "Man Plaid Shirt", "category": "Fashion", "price": 4200, "oldPrice": 5220, "discount": 20, "rating": 4, "stock": 82, "description": "The Man Plaid Shirt is a timeless and versatile men's shirt with a classic plaid pattern. Its comfortable fit and casual style make it a wardrobe essential for various occasions.", image: image85.url },
{"id": 86, "name": "Man Short Sleeve Shirt", "category": "Fashion", "price": 2400, "oldPrice": 2580, "discount": 7, "rating": 4, "stock": 2, "description": "The Man Short Sleeve Shirt is a breezy and stylish option for warm days. With a comfortable fit and short sleeves, it's perfect for a laid-back yet polished look.", image: image86.url },
{"id": 87, "name": "Men Check Shirt", "category": "Fashion", "price": 3360, "oldPrice": 3790, "discount": 11, "rating": 4, "stock": 95, "description": "The Men Check Shirt is a classic and versatile shirt featuring a stylish check pattern. Suitable for various occasions, it adds a smart and polished touch to your wardrobe.", image: image87.url },
{"id": 88, "name": "Nike Air Jordan 1 Red And Black", "category": "Fashion", "price": 18000, "oldPrice": 18770, "discount": 4, "rating": 4.8, "stock": 7, "description": "The Nike Air Jordan 1 in Red and Black is an iconic basketball sneaker known for its stylish design and high-performance features, making it a favorite among sneaker enthusiasts and athletes.", image: image88.url },
{"id": 11, "name": "Annibale Colombo Bed", "category": "Home", "price": 228000, "oldPrice": 249370, "discount": 9, "rating": 4.8, "stock": 88, "description": "The Annibale Colombo Bed is a luxurious and elegant bed frame, crafted with high-quality materials for a comfortable and stylish bedroom.", image: image11.url },
{"id": 12, "name": "Annibale Colombo Sofa", "category": "Home", "price": 300000, "oldPrice": 350470, "discount": 14, "rating": 4, "stock": 60, "description": "The Annibale Colombo Sofa is a sophisticated and comfortable seating option, featuring exquisite design and premium upholstery for your living room.", image: image12.url },
{"id": 13, "name": "Bedside Table African Cherry", "category": "Home", "price": 36000, "oldPrice": 44490, "discount": 19, "rating": 4, "stock": 64, "description": "The Bedside Table in African Cherry is a stylish and functional addition to your bedroom, providing convenient storage space and a touch of elegance.", image: image13.url },
{"id": 14, "name": "Knoll Saarinen Executive Conference Chair", "category": "Home", "price": 60000, "oldPrice": 61230, "discount": 2, "rating": 4.9, "stock": 26, "description": "The Knoll Saarinen Executive Conference Chair is a modern and ergonomic chair, perfect for your office or conference room with its timeless design.", image: image14.url },
{"id": 15, "name": "Wooden Bathroom Sink With Mirror", "category": "Home", "price": 96000, "oldPrice": 105260, "discount": 9, "rating": 4, "stock": 7, "description": "The Wooden Bathroom Sink with Mirror is a unique and stylish addition to your bathroom, featuring a wooden sink countertop and a matching mirror.", image: image15.url },
{"id": 43, "name": "Decoration Swing", "category": "Home", "price": 7200, "oldPrice": 8040, "discount": 10, "rating": 4, "stock": 47, "description": "The Decoration Swing is a charming addition to your home decor. Crafted with intricate details, it adds a touch of elegance and whimsy to any room.", image: image43.url },
{"id": 1, "name": "Essence Mascara Lash Princess", "category": "Beauty", "price": 1200, "oldPrice": 1340, "discount": 10, "rating": 4, "stock": 99, "description": "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.", image: image1.url },
{"id": 2, "name": "Eyeshadow Palette with Mirror", "category": "Beauty", "price": 2400, "oldPrice": 2930, "discount": 18, "rating": 4, "stock": 34, "description": "The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades for creating stunning eye looks. With a built-in mirror, it's convenient for on-the-go makeup application.", image: image2.url },
{"id": 3, "name": "Powder Canister", "category": "Beauty", "price": 1800, "oldPrice": 2000, "discount": 10, "rating": 4.6, "stock": 89, "description": "The Powder Canister is a finely milled setting powder designed to set makeup and control shine. With a lightweight and translucent formula, it provides a smooth and matte finish.", image: image3.url },
{"id": 4, "name": "Red Lipstick", "category": "Beauty", "price": 1560, "oldPrice": 1780, "discount": 12, "rating": 4.4, "stock": 91, "description": "The Red Lipstick is a classic and bold choice for adding a pop of color to your lips. With a creamy and pigmented formula, it provides a vibrant and long-lasting finish.", image: image4.url },
{"id": 5, "name": "Red Nail Polish", "category": "Beauty", "price": 1080, "oldPrice": 1220, "discount": 11, "rating": 4.3, "stock": 79, "description": "The Red Nail Polish offers a rich and glossy red hue for vibrant and polished nails. With a quick-drying formula, it provides a salon-quality finish at home.", image: image5.url },
{"id": 6, "name": "Calvin Klein CK One", "category": "Beauty", "price": 6000, "oldPrice": 6120, "discount": 2, "rating": 4.4, "stock": 29, "description": "CK One by Calvin Klein is a classic unisex fragrance, known for its fresh and clean scent. It's a versatile fragrance suitable for everyday wear.", image: image6.url },
{"id": 137, "name": "American Football", "category": "Sports", "price": 2400, "oldPrice": 2520, "discount": 5, "rating": 4.9, "stock": 53, "description": "The American Football is a classic ball used in American football games. It is designed for throwing and catching, making it an essential piece of equipment for the sport.", image: image137.url },
{"id": 138, "name": "Baseball Ball", "category": "Sports", "price": 1080, "oldPrice": 1100, "discount": 2, "rating": 4, "stock": 100, "description": "The Baseball Ball is a standard baseball used in baseball games. It features a durable leather cover and is designed for pitching, hitting, and fielding in the game of baseball.", image: image138.url },
{"id": 139, "name": "Baseball Glove", "category": "Sports", "price": 3000, "oldPrice": 3090, "discount": 3, "rating": 4, "stock": 22, "description": "The Baseball Glove is a protective glove worn by baseball players. It is designed to catch and field the baseball, providing players with comfort and control during the game.", image: image139.url },
{"id": 140, "name": "Basketball", "category": "Sports", "price": 1800, "oldPrice": 1940, "discount": 7, "rating": 4.7, "stock": 75, "description": "The Basketball is a standard ball used in basketball games. It is designed for dribbling, shooting, and passing in the game of basketball, suitable for both indoor and outdoor play.", image: image140.url },
{"id": 141, "name": "Basketball Rim", "category": "Sports", "price": 4800, "oldPrice": 5200, "discount": 8, "rating": 4.6, "stock": 43, "description": "The Basketball Rim is a sturdy hoop and net assembly mounted on a basketball backboard. It provides a target for shooting and scoring in the game of basketball.", image: image141.url },
{"id": 142, "name": "Cricket Ball", "category": "Sports", "price": 1560, "oldPrice": 1710, "discount": 9, "rating": 4, "stock": 30, "description": "The Cricket Ball is a hard leather ball used in the sport of cricket. It is bowled and batted in the game, and its hardness and seam contribute to the dynamics of cricket play.", image: image142.url },
{"id": 16, "name": "Apple", "category": "Groceries", "price": 240, "oldPrice": 270, "discount": 11, "rating": 4.2, "stock": 8, "description": "Fresh and crisp apples, perfect for snacking or incorporating into various recipes.", image: image16.url },
{"id": 17, "name": "Beef Steak", "category": "Groceries", "price": 1560, "oldPrice": 1730, "discount": 10, "rating": 4.5, "stock": 86, "description": "High-quality beef steak, great for grilling or cooking to your preferred level of doneness.", image: image17.url },
{"id": 18, "name": "Cat Food", "category": "Groceries", "price": 1080, "oldPrice": 1190, "discount": 9, "rating": 4, "stock": 46, "description": "Nutritious cat food formulated to meet the dietary needs of your feline friend.", image: image18.url },
{"id": 19, "name": "Chicken Meat", "category": "Groceries", "price": 1200, "oldPrice": 1390, "discount": 14, "rating": 4, "stock": 97, "description": "Fresh and tender chicken meat, suitable for various culinary preparations.", image: image19.url },
{"id": 20, "name": "Cooking Oil", "category": "Groceries", "price": 600, "oldPrice": 660, "discount": 9, "rating": 4.8, "stock": 10, "description": "Versatile cooking oil suitable for frying, saut\u00e9ing, and various culinary applications.", image: image20.url },
{"id": 21, "name": "Cucumber", "category": "Groceries", "price": 180, "oldPrice": 180, "discount": 0, "rating": 4.1, "stock": 84, "description": "Crisp and hydrating cucumbers, ideal for salads, snacks, or as a refreshing side.", image: image21.url },
];
export const money = (value: number) => `Rs. ${value.toLocaleString("en-PK")}`;
export const featuredProducts = [products[5], products[6], products[18], products[12], products[24], products[0]].filter((p): p is Product => Boolean(p));
