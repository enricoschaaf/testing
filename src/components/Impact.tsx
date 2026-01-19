"use client";

import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
}

function AnimatedCounter({ value, suffix = "", prefix = "" }: AnimatedCounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);

  const spring = useSpring(0, { duration: 2000 });
  const display = useTransform(spring, (current) => Math.round(current));

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, spring, value]);

  useEffect(() => {
    const unsubscribe = display.on("change", (v) => setDisplayValue(v));
    return unsubscribe;
  }, [display]);

  return (
    <span ref={ref}>
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

const stats = [
  {
    value: 12000,
    suffix: "+",
    label: "Tonnes de CO2 évitées",
    description: "Grâce à nos investissements verts",
  },
  {
    value: 50000,
    suffix: "+",
    label: "Utilisateurs actifs",
    description: "Qui ont choisi de changer",
  },
  {
    value: 0,
    prefix: "€",
    suffix: "",
    label: "Vers les fossiles",
    description: "Engagement garanti et vérifié",
  },
  {
    value: 100,
    suffix: "%",
    label: "Transparent",
    description: "Sur l'utilisation de votre argent",
  },
];

const projects = [
  {
    title: "Énergies renouvelables",
    description: "Financement de parcs solaires et éoliens en France et en Europe.",
    icon: "☀️",
    amount: "2.4M€",
  },
  {
    title: "Reforestation",
    description: "Plantation d'arbres et restauration de forêts primaires.",
    icon: "🌳",
    amount: "890K€",
  },
  {
    title: "Océans propres",
    description: "Soutien aux initiatives de dépollution des océans.",
    icon: "🌊",
    amount: "650K€",
  },
];

export default function Impact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="impact" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#050505] to-black" />

      {/* Decorative elements */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-[#C8FA5F]/5 rounded-full blur-[150px] -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#C8FA5F]/3 rounded-full blur-[150px] -translate-y-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-medium text-[#C8FA5F] bg-[#C8FA5F]/10 rounded-full mb-6">
            Notre Impact
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight mb-6">
            Des chiffres qui
            <br />
            <span className="text-[#C8FA5F]">comptent vraiment</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-400">
            Ensemble, nous construisons un système financier qui travaille pour la
            planète, pas contre elle.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] text-center group hover:border-[#C8FA5F]/20 transition-all duration-500"
            >
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-[#C8FA5F]/5 to-transparent" />
              <div className="relative z-10">
                <div className="text-4xl sm:text-5xl font-bold text-[#C8FA5F] mb-2">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                  />
                </div>
                <div className="text-white font-medium mb-1">{stat.label}</div>
                <div className="text-sm text-gray-500">{stat.description}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Projects section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3 className="text-2xl font-semibold text-center mb-10">
            Projets financés par votre épargne
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                className="group relative p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:border-[#C8FA5F]/20 transition-all duration-500"
              >
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-[#C8FA5F]/5 to-transparent" />
                <div className="relative z-10">
                  <div className="text-4xl mb-4">{project.icon}</div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-lg font-semibold text-white">
                      {project.title}
                    </h4>
                    <span className="text-[#C8FA5F] font-semibold">
                      {project.amount}
                    </span>
                  </div>
                  <p className="text-gray-400 text-sm">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
