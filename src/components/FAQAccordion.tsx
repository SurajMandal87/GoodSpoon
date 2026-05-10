"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import SectionHeading from "./SectionHeading";

const faqs = [
  {
    question: "What cuisine does Good Spoon serve?",
    answer:
      "Good Spoon offers a diverse multicuisine menu including North Indian, Chinese, Mughlai, Pizza, Sichuan, Fast Food, Desserts, and a wide range of Beverages. Our chefs specialize in creating fusion flavors while maintaining authentic taste profiles.",
  },
  {
    question: "Where is Good Spoon located?",
    answer:
      "Good Spoon is located opposite Nucleus Mall, East Jail Road, Lalpur, Ranchi, Jharkhand - 834001. We are easily accessible from all major areas of Ranchi with convenient parking available.",
  },
  {
    question: "What are the restaurant timings?",
    answer:
      "We are open Monday to Sunday from 11:00 AM to 10:00 PM. We recommend making reservations for weekend dinners and special occasions.",
  },
  {
    question: "Can I reserve a table online?",
    answer:
      "Yes! You can reserve a table through our Zomato page or by calling us directly at +91 62871 32132. You can also reach us on WhatsApp for quick bookings.",
  },
  {
    question: "Is Good Spoon suitable for celebrations and events?",
    answer:
      "Absolutely! Good Spoon is perfect for birthday celebrations, anniversaries, corporate dinners, and group outings. We offer dedicated table arrangements and special menu options for events.",
  },
  {
    question: "Do you offer home delivery?",
    answer:
      "Yes, we offer food delivery through major platforms. You can also order directly by calling us or through WhatsApp. Delivery is available within Ranchi city limits.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-padding bg-primary-dark">
      <div className="container-custom">
        <SectionHeading
          subtitle="FAQ"
          title="Frequently Asked Questions"
          description="Everything you need to know about dining at Good Spoon"
        />

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="glass-card overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left"
                aria-expanded={openIndex === index}
              >
                <span className="text-white font-poppins font-medium pr-4">{faq.question}</span>
                <ChevronDown
                  className={`text-accent-orange flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  size={20}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-5">
                      <p className="text-white/60 font-poppins text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
