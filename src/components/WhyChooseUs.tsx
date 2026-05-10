"use client";

import { motion } from "framer-motion";
import { Utensils, Music, Star, Clock, Wifi, Car } from "lucide-react";
import SectionHeading from "./SectionHeading";

const features = [
  {
    icon: Utensils,
    title: "Multicuisine Menu",
    description: "From North Indian to Chinese, Mughlai to Italian — explore flavors from around the world",
  },
  {
    icon: Music,
    title: "Great Ambiance & Music",
    description: "Enjoy soulful music and warm lighting that sets the perfect mood for every occasion",
  },
  {
    icon: Star,
    title: "Premium Quality",
    description: "Fresh ingredients, expert chefs, and handcrafted dishes prepared with passion",
  },
  {
    icon: Clock,
    title: "Timely Service",
    description: "Efficient and courteous staff ensuring your dining experience is seamless",
  },
  {
    icon: Wifi,
    title: "Modern Interiors",
    description: "Instagram-worthy interiors with aesthetic décor and comfortable seating",
  },
  {
    icon: Car,
    title: "Easy Accessibility",
    description: "Located opposite Nucleus Mall with convenient parking and online reservations",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-primary relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-accent-golden/5 blur-3xl" />
      <div className="container-custom relative">
        <SectionHeading
          subtitle="Why Choose Us"
          title="The Good Spoon Experience"
          description="Every detail is crafted to give you a premium dining experience that goes beyond just food"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="glass-card-hover p-8 text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-accent-orange/10 flex items-center justify-center group-hover:bg-accent-orange/20 transition-colors duration-300">
                <feature.icon className="text-accent-orange" size={28} />
              </div>
              <h3 className="text-xl font-playfair font-semibold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-white/50 font-poppins text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
