"use client";

import { motion } from "framer-motion";

export default function ReservationCTA() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1920&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/70" />
      </div>

      <div className="relative z-10 container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <span className="text-accent-golden text-sm uppercase tracking-[0.2em] font-poppins">
            Reserve Your Table
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-white mt-4 mb-6">
            Make Every Meal a Celebration
          </h2>
          <p className="text-white/70 font-poppins text-lg mb-10 max-w-xl mx-auto">
            Reserve your table at Good Spoon and enjoy an unforgettable fine dining experience with
            family, friends, or loved ones.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://zomato.onelink.me/xqzv/c533qtiu"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 bg-accent-orange hover:bg-accent-orange/90 text-white rounded-full font-semibold text-base transition-all duration-300 hover:shadow-xl hover:shadow-accent-orange/30 hover:scale-105"
            >
              Reserve Now
            </a>
            <a
              href="https://wa.me/916287132132"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 border border-white/30 hover:border-accent-golden text-white hover:text-accent-golden rounded-full font-semibold transition-all duration-300"
            >
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
