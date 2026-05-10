"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Star, Quote } from "lucide-react";
import SectionHeading from "./SectionHeading";

const testimonials = [
  {
    name: "Rahul Sharma",
    review:
      "One of the best fine dining restaurants in Ranchi. The ambiance, lighting, and food quality were absolutely outstanding. Their Makhani and Pizza are a must-try.",
    rating: 5,
    avatar: "RS",
  },
  {
    name: "Priya Verma",
    review:
      "Perfect place for dinner dates and family outings. The interiors are aesthetic, staff is polite, and the food tastes amazing.",
    rating: 5,
    avatar: "PV",
  },
  {
    name: "Aman Singh",
    review:
      "Good Spoon offers a premium restaurant experience at affordable pricing. Loved the Veg Hakka Noodles and Cheesecake.",
    rating: 5,
    avatar: "AS",
  },
  {
    name: "Sneha Kapoor",
    review:
      "The atmosphere is vibrant and cozy. Great music, beautiful interiors, and delicious multicuisine dishes.",
    rating: 5,
    avatar: "SK",
  },
  {
    name: "Rohan Mehta",
    review:
      "One of the most Instagram-worthy restaurants near Nucleus Mall. Amazing service and presentation.",
    rating: 5,
    avatar: "RM",
  },
  {
    name: "Anjali Das",
    review:
      "Excellent place for birthday celebrations and group dining. Food delivery and reservation experience was smooth as well.",
    rating: 5,
    avatar: "AD",
  },
];

function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section-padding bg-gradient-to-b from-primary to-primary-dark relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent-orange/3 blur-3xl" />
      <div className="container-custom relative">
        <SectionHeading
          subtitle="Testimonials"
          title="What Our Guests Say"
          description="Hear from our beloved customers about their dining experiences"
        />

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 mb-12">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-playfair font-bold text-accent-golden">
              <Counter target={4} />.0★
            </div>
            <p className="text-white/50 text-sm font-poppins mt-1">Google Rating</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-playfair font-bold text-accent-golden">
              <Counter target={1100} suffix="+" />
            </div>
            <p className="text-white/50 text-sm font-poppins mt-1">Happy Customers</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-playfair font-bold text-accent-golden">
              <Counter target={98} suffix="%" />
            </div>
            <p className="text-white/50 text-sm font-poppins mt-1">Satisfaction Rate</p>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="glass-card p-8 md:p-12 text-center"
            >
              <Quote className="mx-auto text-accent-orange/30 mb-6" size={48} />
              <p className="text-white/80 text-lg md:text-xl font-poppins leading-relaxed mb-8 italic">
                &ldquo;{testimonials[currentIndex].review}&rdquo;
              </p>
              <div className="flex items-center justify-center gap-1 mb-4">
                {Array.from({ length: testimonials[currentIndex].rating }).map((_, i) => (
                  <Star key={i} size={18} className="text-accent-golden fill-accent-golden" />
                ))}
              </div>
              <div className="flex items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent-orange/20 flex items-center justify-center text-accent-orange font-semibold">
                  {testimonials[currentIndex].avatar}
                </div>
                <div>
                  <p className="text-white font-semibold font-poppins">
                    {testimonials[currentIndex].name}
                  </p>
                  <p className="text-white/40 text-sm">Verified Customer</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  i === currentIndex ? "bg-accent-orange w-8" : "bg-white/20"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
