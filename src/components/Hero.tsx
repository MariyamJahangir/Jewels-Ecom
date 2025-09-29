import React, { useState } from "react";
import { Sparkles, Award, Shield, Truck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
// import Woman from "../assets/womanbanner.png";
import necklace1 from "../assets/necklace1.png";
import necklace2 from "../assets/necklace2.png";
import necklace3 from "../assets/necklace3.png";
import necklace4 from "../assets/necklace4.png";
import necklace5 from "../assets/necklace5.png";
import necklace6 from "../assets/necklace6.png";
import necklace7 from "../assets/necklace7.png";
import necklace8 from "../assets/necklace8.png";

const JEWELRY_OVERLAYS = [
  necklace1,
  necklace2,
  necklace3,
  necklace4,
  necklace5,
  necklace6,
  necklace7,
  necklace8,
];

const features = [
  { icon: Sparkles, title: "Premium Quality", desc: "Finest materials" },
  { icon: Award, title: "Expert Crafted", desc: "Master artisans" },
  { icon: Shield, title: "Lifetime Warranty", desc: "Protected forever" },
  { icon: Truck, title: "Free Delivery", desc: "Safe & secure" },
];

const Hero: React.FC = () => {
  const [currentJewel, setCurrentJewel] = useState(0);

  // Handle background change
  const handleJewelClick = () => {
    setCurrentJewel((prev) => (prev + 1) % JEWELRY_OVERLAYS.length);
  };

  return (
    <div
      className="relative bg-gradient-to-r from-midnight-800 via-midnight-700 to-gold-700 text-midnight overflow-hidden min-h-screen"
      onClick={handleJewelClick}
      style={{ cursor: "pointer" }}
    >
      {/* Animated Background Image */}
      <div className="absolute inset-0 -z-0">
        <AnimatePresence mode="sync">
          {JEWELRY_OVERLAYS.map((img, idx) =>
            idx === currentJewel && (
              <motion.img
                key={img}
                src={img}
                alt="Hero background"
                className="w-full h-full object-cover absolute inset-0"
                initial={{
                  opacity: 0,
                  scale: 1,
                  x: "0vw",
                  y: "0vh",
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  x: 0,
                  y: 0,
                  transition: { duration: 0.9, type: "tween", stiffness: 70 },
                }}
                exit={{
                  opacity: 0,
                  scale: 1,
                  transition: { duration: 0.8, delay: 0.5 },
                }}
              />
            )
          )}
        </AnimatePresence>

        <div className="absolute inset-0 bg-midnight/15"></div>
      </div>

      {/* Animated aura background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-24 h-24 bg-gold-300/30 rounded-full animate-pulse"></div>
        <div
          className="absolute top-32 right-20 w-16 h-16 bg-gold-400/20 rounded-full animate-bounce"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute bottom-20 left-1/4 w-12 h-12 bg-gold-200/20 rounded-full animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-32 right-1/3 w-28 h-28 bg-gold-100/20 rounded-full animate-bounce"
          style={{ animationDelay: "0.5s" }}
        ></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex justify-end z-10">
        {/* Hero Content */}
        <div className="relative flex-1 max-w-2xl ml-auto z-10 text-left animate-fade-in px-8">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-slide-up drop-shadow-lg">
            Exquisite Jewelry
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gold-200 to-rose-200 animate-shimmer">
              Just for You
            </span>
          </h1>
          <p
            className="text-xl md:text-xl text-alabaster mb-8 animate-slide-up"
            style={{ animationDelay: "0.3s" }}
          >
            Discover our handcrafted collection of stunning jewelry pieces that celebrate your unique style
          </p>

          {/* Buttons aligned right */}
          <div
            className="flex flex-col sm:flex-row justify-start space-y-4 sm:space-y-0 sm:space-x-6 animate-slide-up"
            style={{ animationDelay: "0.6s" }}
          >
            <button className="bg-alabaster text-midnight px-8 py-4 rounded-lg font-semibold hover:bg-alabaster-200 transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
              Shop Collection
            </button>
            <button className="border-2 border-alabaster text-alabaster px-8 py-4 rounded-lg font-semibold hover:bg-alabaster hover:text-midnight transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
              View Lookbook
            </button>
          </div>

          {/* Features grid aligned right */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 animate-slide-up justify-items-end"
            style={{ animationDelay: "0.9s" }}
          >
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="text-center group cursor-pointer transform hover:scale-105 transition-all duration-300"
              >
                <feature.icon className="w-8 h-8 mx-auto mb-3 text-gold-200 group-hover:text-gold-100 transition-colors duration-300 group-hover:animate-bounce" />
                <h3 className="font-semibold text-sm">{feature.title}</h3>
                <p className="text-xs text-slate-200 mt-1">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* On-screen instruction */}
          <div className="mt-8 text-xs text-alabaster-200/80 italic text-left">
            Click to change jewelry
          </div>
        </div>
      </div>
    </div>

  );
};

export default Hero;
