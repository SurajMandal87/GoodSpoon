"use client";

import { siteConfig } from "@/lib/constants";

export default function MapSection() {
  return (
    <section className="section-padding bg-primary pb-0">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="text-accent-orange text-sm uppercase tracking-[0.2em] font-poppins font-medium">
            Find Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-playfair font-bold text-white mt-3">
            Visit Good Spoon
          </h2>
          <p className="text-white/60 font-poppins mt-3">{siteConfig.address.full}</p>
        </div>
      </div>
      <div className="w-full h-[400px] md:h-[500px] relative">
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
  );
}
