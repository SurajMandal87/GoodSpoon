"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "./SectionHeading";

const dishes = [
  {
    name: "Dal Makhani",
    description: "Slow-cooked black lentils in rich tomato-butter gravy with aromatic spices",
    price: "₹349",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&q=80",
    tag: "Bestseller",
  },
  {
    name: "Chicken Biryani",
    description: "Fragrant basmati rice layered with tender chicken and saffron",
    price: "₹399",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80",
    tag: "Chef's Special",
  },
  {
    name: "Margherita Pizza",
    description: "Hand-tossed pizza with fresh mozzarella, basil, and San Marzano sauce",
    price: "₹299",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80",
    tag: "Popular",
  },
  {
    name: "New York Cheesecake",
    description: "Creamy baked cheesecake with a buttery graham cracker crust",
    price: "₹249",
    image: "https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=400&q=80",
    tag: "Must Try",
  },
  {
    name: "Veg Hakka Noodles",
    description: "Wok-tossed noodles with fresh vegetables and Indo-Chinese seasoning",
    price: "₹229",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80",
    tag: "Popular",
  },
  {
    name: "Virgin Mojito",
    description: "Fresh mint, lime, and soda with a hint of sweetness — perfectly refreshing",
    price: "₹179",
    image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&q=80",
    tag: "Refreshing",
  },
];

export default function FeaturedDishes() {
  return (
    <section className="section-padding bg-primary-dark relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent-orange/5 blur-3xl" />
      <div className="container-custom relative">
        <SectionHeading
          subtitle="Our Specialties"
          title="Signature Dishes"
          description="Handcrafted with passion — each dish is a celebration of flavor, texture, and artistry"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {dishes.map((dish, index) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group glass-card-hover p-4 cursor-pointer"
            >
              <div className="relative w-full h-48 rounded-xl overflow-hidden mb-4">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute top-3 left-3 px-3 py-1 bg-accent-orange/90 text-white text-xs rounded-full font-medium">
                  {dish.tag}
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-playfair font-semibold text-white group-hover:text-accent-orange transition-colors">
                    {dish.name}
                  </h3>
                  <span className="text-accent-golden font-semibold font-poppins">
                    {dish.price}
                  </span>
                </div>
                <p className="text-white/50 text-sm font-poppins leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
