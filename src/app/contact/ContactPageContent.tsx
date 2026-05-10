"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { siteConfig } from "@/lib/constants";
import SectionHeading from "@/components/SectionHeading";

export default function ContactPageContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1920&q=80')",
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
            Contact Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-white/70 font-poppins text-lg max-w-xl mx-auto"
          >
            We&apos;d love to hear from you. Reach out for reservations, inquiries, or feedback.
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-primary-dark">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="text-3xl font-playfair font-bold text-white mb-6">Send a Message</h2>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="text-white/70 font-poppins text-sm mb-2 block">
                      Full Name
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 font-poppins text-sm focus:outline-none focus:border-accent-orange/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-white/70 font-poppins text-sm mb-2 block">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 font-poppins text-sm focus:outline-none focus:border-accent-orange/50 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="text-white/70 font-poppins text-sm mb-2 block">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 font-poppins text-sm focus:outline-none focus:border-accent-orange/50 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="text-white/70 font-poppins text-sm mb-2 block">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    placeholder="Reservation / Inquiry / Feedback"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 font-poppins text-sm focus:outline-none focus:border-accent-orange/50 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="text-white/70 font-poppins text-sm mb-2 block">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 font-poppins text-sm focus:outline-none focus:border-accent-orange/50 transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-accent-orange hover:bg-accent-orange/90 text-white rounded-xl font-semibold font-poppins transition-all duration-300 hover:shadow-lg hover:shadow-accent-orange/25"
                >
                  Send Message
                </button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-playfair font-bold text-white mb-6">Get In Touch</h2>

              {/* Info Cards */}
              <div className="space-y-4">
                <div className="glass-card p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent-orange/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-accent-orange" size={20} />
                  </div>
                  <div>
                    <h3 className="text-white font-poppins font-semibold mb-1">Address</h3>
                    <p className="text-white/50 font-poppins text-sm">{siteConfig.address.full}</p>
                  </div>
                </div>

                <div className="glass-card p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent-orange/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-accent-orange" size={20} />
                  </div>
                  <div>
                    <h3 className="text-white font-poppins font-semibold mb-1">Phone</h3>
                    <a href={`tel:${siteConfig.phone}`} className="text-white/50 hover:text-accent-orange font-poppins text-sm transition-colors">
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="glass-card p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent-orange/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-accent-orange" size={20} />
                  </div>
                  <div>
                    <h3 className="text-white font-poppins font-semibold mb-1">Email</h3>
                    <a href={`mailto:${siteConfig.email}`} className="text-white/50 hover:text-accent-orange font-poppins text-sm transition-colors">
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="glass-card p-6 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent-orange/10 flex items-center justify-center flex-shrink-0">
                    <Clock className="text-accent-orange" size={20} />
                  </div>
                  <div>
                    <h3 className="text-white font-poppins font-semibold mb-1">Business Hours</h3>
                    <p className="text-white/50 font-poppins text-sm">{siteConfig.hours.days}</p>
                    <p className="text-accent-golden font-poppins text-sm font-medium">{siteConfig.hours.time}</p>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-green-600 hover:bg-green-700 text-white rounded-xl font-poppins font-semibold text-sm transition-colors"
                >
                  <MessageCircle size={18} />
                  WhatsApp Us
                </a>
                <a
                  href={siteConfig.reservation}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-4 bg-accent-orange hover:bg-accent-orange/90 text-white rounded-xl font-poppins font-semibold text-sm transition-colors"
                >
                  <ExternalLink size={18} />
                  Reserve Table
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="bg-primary">
        <div className="container-custom py-12">
          <SectionHeading
            subtitle="Location"
            title="Find Us Here"
            description="We're located opposite Nucleus Mall, Lalpur — easily accessible from anywhere in Ranchi"
          />
        </div>
        <div className="w-full h-[400px] md:h-[500px]">
          <iframe
            src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3662.5!2d${siteConfig.coordinates.lng}!3d${siteConfig.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDIyJzM0LjgiTiA4NcKwMTknNTMuMyJF!5e0!3m2!1sen!2sin!4v1`}
            width="100%"
            height="100%"
            style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.9)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Good Spoon Restaurant Location"
          />
        </div>
      </section>
    </>
  );
}
