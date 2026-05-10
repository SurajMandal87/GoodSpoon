"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const categories = [
  "All",
  "North Indian",
  "Chinese",
  "Mughlai",
  "Pizza",
  "Fast Food",
  "Desserts",
  "Sichuan",
  "Beverages",
];

const menuItems = [
  {
    name: "Dal Makhani",
    category: "North Indian",
    price: "₹349",
    description: "Slow-cooked black lentils simmered overnight in rich tomato-butter gravy with cream and aromatic spices",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80",
    isVeg: true,
    tag: "Bestseller",
  },
  {
    name: "Butter Chicken",
    category: "North Indian",
    price: "₹429",
    description: "Tender chicken tikka in velvety tomato-cashew gravy finished with fresh cream and butter",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400&q=80",
    isVeg: false,
    tag: "Chef's Special",
  },
  {
    name: "Paneer Tikka",
    category: "North Indian",
    price: "₹299",
    description: "Marinated cottage cheese cubes grilled in tandoor with bell peppers and onions",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=400&q=80",
    isVeg: true,
  },
  {
    name: "Chicken Biryani",
    category: "Mughlai",
    price: "₹399",
    description: "Fragrant basmati rice layered with tender chicken, saffron, and whole spices in dum style",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80",
    isVeg: false,
    tag: "Popular",
  },
  {
    name: "Mutton Rogan Josh",
    category: "Mughlai",
    price: "₹499",
    description: "Slow-cooked lamb in a rich Kashmiri spice gravy with fennel seeds and dry ginger",
    image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=400&q=80",
    isVeg: false,
  },
  {
    name: "Veg Hakka Noodles",
    category: "Chinese",
    price: "₹229",
    description: "Wok-tossed noodles with fresh vegetables, soy sauce, and Indo-Chinese seasoning",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80",
    isVeg: true,
    tag: "Popular",
  },
  {
    name: "Chicken Chilli",
    category: "Chinese",
    price: "₹329",
    description: "Crispy fried chicken tossed in spicy chilli-garlic sauce with bell peppers",
    image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?w=400&q=80",
    isVeg: false,
    tag: "Spicy",
  },
  {
    name: "Veg Manchurian",
    category: "Chinese",
    price: "₹249",
    description: "Golden fried vegetable balls in tangy Manchurian sauce with spring onions",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&q=80",
    isVeg: true,
  },
  {
    name: "Schezwan Chicken",
    category: "Sichuan",
    price: "₹369",
    description: "Fiery Sichuan peppercorn chicken with dried red chilies and garlic",
    image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400&q=80",
    isVeg: false,
    tag: "Extra Spicy",
  },
  {
    name: "Sichuan Fried Rice",
    category: "Sichuan",
    price: "₹259",
    description: "Smoky wok-fried rice with Sichuan pepper, vegetables, and chili oil",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&q=80",
    isVeg: true,
  },
  {
    name: "Margherita Pizza",
    category: "Pizza",
    price: "₹299",
    description: "Classic hand-tossed pizza with fresh mozzarella, basil, and San Marzano tomato sauce",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80",
    isVeg: true,
    tag: "Popular",
  },
  {
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: "₹449",
    description: "Loaded with spicy pepperoni, mozzarella, and a hint of oregano on crispy crust",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&q=80",
    isVeg: false,
  },
  {
    name: "BBQ Chicken Pizza",
    category: "Pizza",
    price: "₹479",
    description: "Smoky BBQ sauce, grilled chicken, red onions, and jalapeños on chewy dough",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80",
    isVeg: false,
  },
  {
    name: "Veg Sandwich",
    category: "Fast Food",
    price: "₹149",
    description: "Grilled multigrain sandwich with fresh veggies, cheese, and herb mayo",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400&q=80",
    isVeg: true,
  },
  {
    name: "Chicken Burger",
    category: "Fast Food",
    price: "₹199",
    description: "Juicy crispy chicken patty with lettuce, tomato, and special sauce in brioche bun",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
    isVeg: false,
  },
  {
    name: "New York Cheesecake",
    category: "Desserts",
    price: "₹249",
    description: "Creamy baked cheesecake with a buttery graham cracker crust and berry compote",
    image: "https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=400&q=80",
    isVeg: true,
    tag: "Must Try",
  },
  {
    name: "Chocolate Lava Cake",
    category: "Desserts",
    price: "₹279",
    description: "Warm chocolate cake with a molten center, served with vanilla ice cream",
    image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&q=80",
    isVeg: true,
  },
  {
    name: "Gulab Jamun",
    category: "Desserts",
    price: "₹149",
    description: "Soft milk-solid dumplings soaked in rose-flavored sugar syrup with cardamom",
    image: "https://images.unsplash.com/photo-1666190050431-e9e0a0a3e3e5?w=400&q=80",
    isVeg: true,
  },
  {
    name: "Virgin Mojito",
    category: "Beverages",
    price: "₹179",
    description: "Fresh mint, lime juice, and soda with a hint of sweetness — perfectly refreshing",
    image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&q=80",
    isVeg: true,
    tag: "Refreshing",
  },
  {
    name: "Mango Smoothie",
    category: "Beverages",
    price: "₹199",
    description: "Thick and creamy Alphonso mango smoothie blended with yogurt and honey",
    image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=400&q=80",
    isVeg: true,
  },
  {
    name: "Cold Coffee",
    category: "Beverages",
    price: "₹169",
    description: "Rich espresso blended with cold milk, cream, and chocolate shavings",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400&q=80",
    isVeg: true,
  },
];

export default function MenuPageContent() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/90 via-primary-dark/80 to-primary-dark" />
        </div>
        <div className="relative container-custom text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold text-white mb-4"
          >
            Our Menu
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-white/70 font-poppins text-lg max-w-xl mx-auto"
          >
            Explore our handcrafted multicuisine menu — each dish tells a story of flavor and passion
          </motion.p>
        </div>
      </section>

      {/* Menu Section */}
      <section className="section-padding bg-primary-dark">
        <div className="container-custom">
          {/* Category Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-poppins font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-accent-orange text-white shadow-lg shadow-accent-orange/25"
                    : "bg-white/5 text-white/70 hover:bg-white/10 border border-white/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Menu Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                  className="glass-card-hover p-4 group"
                >
                  <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className={`w-3 h-3 rounded-sm border ${item.isVeg ? "border-green-500" : "border-red-500"}`}>
                        <span className={`block w-1.5 h-1.5 rounded-full m-[2px] ${item.isVeg ? "bg-green-500" : "bg-red-500"}`} />
                      </span>
                      {item.tag && (
                        <span className="px-2 py-0.5 bg-accent-orange/90 text-white text-xs rounded-full">
                          {item.tag}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-lg font-playfair font-semibold text-white group-hover:text-accent-orange transition-colors">
                        {item.name}
                      </h3>
                      <span className="text-accent-golden font-semibold font-poppins whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                    <p className="text-white/50 text-sm font-poppins leading-relaxed">
                      {item.description}
                    </p>
                    <span className="inline-block text-xs text-white/30 font-poppins uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </>
  );
}
