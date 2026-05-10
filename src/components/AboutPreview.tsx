"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function AboutPreview() {
  return (
    <section className="section-padding bg-gradient-to-b from-primary-dark to-primary relative overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80"
                alt="Good Spoon restaurant interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/40 to-transparent" />
            </div>
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute -bottom-6 -right-4 md:right-8 glass-card p-6 text-center"
            >
              <span className="text-4xl font-playfair font-bold text-accent-orange">5+</span>
              <p className="text-white/70 text-sm font-poppins mt-1">Years of Excellence</p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-accent-orange text-sm uppercase tracking-[0.2em] font-poppins font-medium">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-white mt-3 mb-6">
              A Culinary Journey Like No Other
            </h2>
            <p className="text-white/60 font-poppins leading-relaxed mb-6">
              Good Spoon was built to bring together delicious global flavors, modern ambiance, and
              affordable fine dining under one roof in Ranchi. Located opposite Nucleus Mall in
              Lalpur, we offer an unforgettable dining experience with premium interiors, handcrafted
              cocktails, and dishes that celebrate the art of multicuisine cooking.
            </p>
            <p className="text-white/60 font-poppins leading-relaxed mb-8">
              From our signature Dal Makhani to wood-fired pizzas and refreshing beverages, every
              dish is prepared with love by our expert chefs using the freshest ingredients.
            </p>
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="text-center">
                <span className="text-2xl font-bold text-accent-golden font-playfair">1100+</span>
                <p className="text-white/50 text-xs mt-1 font-poppins">Happy Customers</p>
              </div>
              <div className="text-center">
                <span className="text-2xl font-bold text-accent-golden font-playfair">4.0★</span>
                <p className="text-white/50 text-xs mt-1 font-poppins">Google Rating</p>
              </div>
              <div className="text-center">
                <span className="text-2xl font-bold text-accent-golden font-playfair">50+</span>
                <p className="text-white/50 text-xs mt-1 font-poppins">Dishes on Menu</p>
              </div>
            </div>
            <Link
              href="/about"
              className="inline-block px-8 py-3.5 border border-accent-orange text-accent-orange hover:bg-accent-orange hover:text-white rounded-full font-semibold transition-all duration-300"
            >
              Our Story
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
