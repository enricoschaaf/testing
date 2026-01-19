"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Créez votre compte",
    description:
      "Inscription en quelques minutes depuis notre application. Vous obtenez un IBAN français et pouvez commencer à utiliser votre compte immédiatement.",
  },
  {
    number: "02",
    title: "Recevez votre carte",
    description:
      "Votre carte éco-responsable en bois ou plastique recyclé arrive chez vous sous 5 jours. Compatible avec Apple Pay et Google Pay.",
  },
  {
    number: "03",
    title: "Suivez votre impact",
    description:
      "Chaque achat calcule automatiquement son empreinte carbone. Visualisez où va votre argent et son impact sur la planète.",
  },
  {
    number: "04",
    title: "Financez le changement",
    description:
      "Votre épargne finance des projets verts : énergies renouvelables, reforestation, dépollution des océans. Transparence totale.",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-32 relative overflow-hidden bg-black">
      {/* Background gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#C8FA5F]/5 rounded-full blur-[150px]" />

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
            Comment ça marche
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight mb-6">
            Rejoignez le mouvement
            <br />
            <span className="text-[#C8FA5F]">en 4 étapes</span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-[39px] top-0 bottom-0 w-px bg-gradient-to-b from-[#C8FA5F]/50 via-[#C8FA5F]/20 to-transparent hidden lg:block" />

          <div className="space-y-12 lg:space-y-0 lg:grid lg:grid-cols-4 lg:gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                {/* Step number */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#C8FA5F]/20 to-transparent border border-[#C8FA5F]/20 flex items-center justify-center">
                      <span className="text-3xl font-bold text-[#C8FA5F]">
                        {step.number}
                      </span>
                    </div>
                    {/* Glow */}
                    <div className="absolute inset-0 rounded-2xl bg-[#C8FA5F]/10 blur-xl" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-3 text-white">
                  {step.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {step.description}
                </p>

                {/* Arrow for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-4 text-[#C8FA5F]/30">
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-20"
        >
          <button className="group relative px-8 py-4 bg-[#C8FA5F] text-black font-medium rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(200,250,95,0.4)]">
            <span className="relative z-10 flex items-center gap-2">
              Commencer maintenant
              <svg
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
