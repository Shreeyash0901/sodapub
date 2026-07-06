import { motion } from "framer-motion";
import {
  Sparkles,
  Leaf,
  GlassWater,
  Truck,
} from "lucide-react";

import ArrowPillButton from "./ArrowPillButton";
import sodaGlass from "../assets/sodaCluster-removebg-preview.png";

const bullets = [
  {
    icon: Leaf,
    title: "Natural Ingredients",
    desc: "Real fruits, herbs, and botanicals. No artificial flavours.",
  },
  {
    icon: GlassWater,
    title: "Crafted Fresh",
    desc: "Prepared in small batches for the freshest taste every time.",
  },
  {
    icon: Truck,
    title: "Delivered Anywhere",
    desc: "Enjoy Butterfly Soda Pub at home with quick online delivery.",
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="max-w-5xl mx-auto px-4 sm:px-6 pb-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: .8 }}
        className="relative overflow-hidden rounded-[42px] mt-4 bg-gradient-to-br from-[#FF6A00] via-[#D72638] to-[#6A0572] text-white shadow-[0_35px_80px_rgba(0,0,0,.18)]"
      >
        {/* Background */}

        <div className="absolute inset-0 opacity-10">
          <div className="absolute w-72 h-72 bg-yellow-300 rounded-full blur-3xl -top-24 -left-20" />
          <div className="absolute w-80 h-80 bg-pink-500 rounded-full blur-3xl bottom-0 right-0" />
        </div>

        <span className="absolute inset-0 flex justify-center items-center pointer-events-none select-none font-anton text-[5rem] md:text-[8rem] text-white/10">
          सोडा पब
        </span>

        <div className="relative grid lg:grid-cols-2 gap-12 items-center px-8 sm:px-12 py-16">

          {/* Left */}

          <div>

            <p className="uppercase tracking-[5px] text-yellow-300 text-sm font-semibold mb-4">
              Refreshingly Authentic
            </p>

            <h1 className="font-anton leading-[0.9] text-6xl md:text-8xl">
              SODA
              <br />
              <span className="text-[#FFC93C]">
                PUB
              </span>
            </h1>

            <p className="mt-6 text-white/90 text-lg leading-relaxed max-w-xl">
              Discover handcrafted fruit sodas made with premium
              ingredients, vibrant flavours, and an unforgettable
              refreshing experience.
            </p>

            <div className="mt-8 space-y-5">

              {bullets.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/10 backdrop-blur flex items-center justify-center">
                    <item.icon
                      size={20}
                      className="text-yellow-300"
                    />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      {item.title}
                    </h3>

                    <p className="text-sm text-white/80">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}

            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <ArrowPillButton
                href="#products"
                label="Explore Collection"
              />

              <ArrowPillButton
                href="#about"
                label="Learn More"
                bordered
              />
            </div>

          </div>

          {/* Right */}

          <div className="relative flex justify-center">

            <motion.img
              src={sodaGlass}
              alt="Butterfly Soda"
              className="w-[27rem] md:w-[36rem] drop-shadow-[0_35px_40px_rgba(0,0,0,.4)]"
              animate={{
                y: [0, -20, 0],
                rotate: [0, 2, 0, -2, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />

            {/* Badge */}

            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: .8 }}
              className="absolute bottom-6 right-0 bg-white text-[#090909] rounded-3xl p-5 shadow-xl w-48"
            >
              <div className="text-4xl mb-2">
                🍓🥭🍊
              </div>

              <h3 className="font-anton text-3xl text-[#D72638]">
                100+
              </h3>

              <p className="font-semibold text-sm uppercase">
                Unique Flavours
              </p>
            </motion.div>

          </div>

        </div>

        {/* Bottom Strip */}

        <div className="relative border-t border-white/10 bg-white/5 backdrop-blur px-8 sm:px-12 py-8 flex flex-col md:flex-row justify-between items-center gap-6">

          <div>

            <h3 className="font-semibold text-xl mb-2">
              Nature's Finest Blends
            </h3>

            <p className="text-white/80 max-w-lg">
              Bring the authentic Butterfly Soda Pub experience to
              your home with handcrafted concentrates and premium
              flavour kits.
            </p>

          </div>

          <ArrowPillButton
            href="#products"
            label="Order Online"
          />

        </div>
      </motion.div>
    </section>
  );
}