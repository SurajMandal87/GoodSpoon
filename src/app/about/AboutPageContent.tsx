"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { Target, Eye, Heart, Award } from "lucide-react";

const timeline = [
  { year: "2018", title: "The Beginning", description: "Good Spoon opened its doors in Lalpur, Ranchi with a vision to redefine fine dining." },
  { year: "2019", title: "Menu Expansion", description: "Expanded our multicuisine menu with Sichuan, Mughlai, and Italian specialties." },
  { year: "2020", title: "Digital Presence", description: "Launched online ordering and delivery services to reach more food lovers." },
  { year: "2022", title: "Interior Revamp", description: "Redesigned interiors with modern aesthetics, ambient lighting, and premium décor." },
  { year: "2024", title: "1100+ Happy Customers", description: "Crossed 1100+ positive Google reviews and became a top-rated restaurant in Ranchi." },
];

const team = [
  { name: "Head Chef Vikram", role: "Executive Chef", image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=400&q=80" },
  { name: "Chef Meera", role: "Pastry Chef", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80" },
  { name: "Arjun Kapoor", role: "Restaurant Manager", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80" },
];

export default function AboutPageContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/90 via-primary-dark/80 to-primary-dark" />
        </div>
        <div className="relative container-custom text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-accent-orange text-sm uppercase tracking-[0.2em] font-poppins"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold text-white mt-4 mb-6"
          >
            The Good Spoon Story
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-white/70 font-poppins text-lg max-w-2xl mx-auto"
          >
            A passion for food, a commitment to quality, and a dream to bring world-class dining to Ranchi.
          </motion.p>
        </div>
      </section>

      {/* Brand Story */}
      <section className="section-padding bg-primary-dark">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-accent-orange text-sm uppercase tracking-[0.2em] font-poppins font-medium">
                Brand Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-white mt-3 mb-6">
                Where Flavor Meets Elegance
              </h2>
              <p className="text-white/60 font-poppins leading-relaxed mb-4">
                Good Spoon was built to bring together delicious global flavors, modern ambiance, and affordable fine dining under one roof in Ranchi. What started as a dream to create a space where families, couples, and friends could celebrate life over extraordinary food has become one of Ranchi&apos;s most beloved dining destinations.
              </p>
              <p className="text-white/60 font-poppins leading-relaxed mb-4">
                Located opposite Nucleus Mall in Lalpur, our restaurant blends contemporary design with warm hospitality. Every dish is a masterpiece — from our signature Dal Makhani slow-cooked for hours to our hand-tossed pizzas with imported cheese and fresh herbs.
              </p>
              <p className="text-white/60 font-poppins leading-relaxed">
                At Good Spoon, we believe dining is not just about food — it&apos;s about creating memories, savoring moments, and experiencing flavors that transport you to a world of culinary bliss.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80"
                alt="Good Spoon restaurant interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Purpose"
            title="Mission & Vision"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Target, title: "Our Mission", desc: "To deliver world-class multicuisine dining at affordable prices with unmatched hospitality." },
              { icon: Eye, title: "Our Vision", desc: "To be Ranchi's most loved restaurant — a place where every meal becomes a cherished memory." },
              { icon: Heart, title: "Our Values", desc: "Passion for food, respect for guests, commitment to quality, and innovation in every dish." },
              { icon: Award, title: "Our Promise", desc: "Fresh ingredients, expert preparation, warm service, and an experience you'll want to relive." },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="glass-card-hover p-8 text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-accent-orange/10 flex items-center justify-center">
                  <item.icon className="text-accent-orange" size={24} />
                </div>
                <h3 className="text-lg font-playfair font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm font-poppins">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-primary-dark">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Journey"
            title="The Good Spoon Timeline"
            description="Key milestones in our journey of culinary excellence"
          />
          <div className="max-w-3xl mx-auto relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-accent-orange/20" />
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className={`relative pl-12 md:pl-0 mb-10 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12"}`}
              >
                <div className={`absolute left-2 md:left-auto ${i % 2 === 0 ? "md:right-[-8px]" : "md:left-[-8px]"} top-1 w-4 h-4 rounded-full bg-accent-orange border-4 border-primary-dark`} />
                <span className="text-accent-golden font-playfair font-bold text-lg">{item.year}</span>
                <h3 className="text-white font-playfair font-semibold text-xl mt-1">{item.title}</h3>
                <p className="text-white/50 font-poppins text-sm mt-2">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-primary">
        <div className="container-custom">
          <SectionHeading
            subtitle="Our Team"
            title="Meet the Culinary Artists"
            description="The talented team behind every dish and experience at Good Spoon"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="glass-card-hover p-6 text-center group"
              >
                <div className="relative w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="128px"
                  />
                </div>
                <h3 className="text-white font-playfair font-semibold text-lg">{member.name}</h3>
                <p className="text-accent-orange font-poppins text-sm mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Atmosphere */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-white mb-6">
              An Atmosphere of Luxury
            </h2>
            <p className="text-white/70 font-poppins text-lg mb-8">
              Step into Good Spoon and experience a world of warm lighting, modern aesthetics, and soulful music. Every corner is designed to make you feel special — whether it&apos;s a romantic dinner, a family celebration, or a casual evening with friends.
            </p>
            <a
              href="https://zomato.onelink.me/xqzv/c533qtiu"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-10 py-4 bg-accent-orange hover:bg-accent-orange/90 text-white rounded-full font-semibold transition-all duration-300 hover:shadow-xl hover:shadow-accent-orange/30"
            >
              Experience It Yourself
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
