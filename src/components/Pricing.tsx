"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const plans = [
  {
    name: "Essentiel",
    price: "6",
    description: "Tout ce dont vous avez besoin pour commencer",
    features: [
      "Compte courant avec IBAN français",
      "Carte bancaire en plastique recyclé",
      "Suivi carbone de vos achats",
      "Application iOS & Android",
      "Apple Pay & Google Pay",
      "Support par chat",
    ],
    cta: "Choisir Essentiel",
    popular: false,
  },
  {
    name: "Impact",
    price: "9",
    description: "Pour maximiser votre impact positif",
    features: [
      "Tout du plan Essentiel",
      "Carte premium en bois naturel",
      "Assurances voyage incluses",
      "Retraits gratuits illimités",
      "Cashback sur marques éco",
      "Support prioritaire",
      "Rapport d'impact mensuel",
    ],
    cta: "Choisir Impact",
    popular: true,
  },
  {
    name: "Business",
    price: "19",
    description: "Pour les entrepreneurs engagés",
    features: [
      "Tout du plan Impact",
      "Compte professionnel",
      "Factures et export comptable",
      "Multi-utilisateurs",
      "API développeur",
      "Account manager dédié",
      "Certification B Corp support",
    ],
    cta: "Contacter les ventes",
    popular: false,
  },
];

export default function Pricing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(null);

  return (
    <section id="pricing" className="py-32 relative overflow-hidden bg-black">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(200,250,95,0.03),transparent_70%)]" />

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
            Tarifs
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight mb-6">
            Simple et
            <br />
            <span className="text-[#C8FA5F]">transparent</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-400">
            Pas de frais cachés, pas de mauvaises surprises. Un tarif fixe qui
            finance notre mission écologique.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredPlan(index)}
              onMouseLeave={() => setHoveredPlan(null)}
              className={`relative rounded-3xl p-8 transition-all duration-500 ${
                plan.popular
                  ? "bg-[#C8FA5F]/5 border-2 border-[#C8FA5F]/30"
                  : "bg-white/[0.02] border border-white/[0.05]"
              } ${
                hoveredPlan === index ? "scale-[1.02] shadow-2xl" : ""
              }`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1.5 text-xs font-semibold text-black bg-[#C8FA5F] rounded-full">
                    Le plus populaire
                  </span>
                </div>
              )}

              {/* Glow effect for popular plan */}
              {plan.popular && (
                <div className="absolute inset-0 rounded-3xl bg-[#C8FA5F]/10 blur-xl -z-10" />
              )}

              <div className="relative z-10">
                {/* Plan name */}
                <h3 className="text-xl font-semibold text-white mb-2">
                  {plan.name}
                </h3>
                <p className="text-gray-400 text-sm mb-6">{plan.description}</p>

                {/* Price */}
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-5xl font-bold text-white">
                    {plan.price}€
                  </span>
                  <span className="text-gray-400">/mois</span>
                </div>

                {/* Features */}
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <svg
                        className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                          plan.popular ? "text-[#C8FA5F]" : "text-gray-500"
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <button
                  className={`w-full py-4 rounded-full font-medium transition-all duration-300 ${
                    plan.popular
                      ? "bg-[#C8FA5F] text-black hover:shadow-[0_0_30px_rgba(200,250,95,0.4)]"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center text-gray-500 text-sm mt-12"
        >
          Annulation possible à tout moment • Fonds garantis jusqu&apos;à 100 000€ •
          Pas d&apos;engagement
        </motion.p>
      </div>
    </section>
  );
}
