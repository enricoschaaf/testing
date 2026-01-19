"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";

const faqs = [
  {
    question: "Green-Got est-elle une vraie banque ?",
    answer:
      "Green-Got est un établissement de paiement agréé par l'ACPR (Autorité de Contrôle Prudentiel et de Résolution). Nous sommes partenaires de Crédit Mutuel Arkéa, une banque française solide. Vos fonds sont garantis jusqu'à 100 000€ par la garantie des dépôts.",
  },
  {
    question: "Comment garantissez-vous que mon argent ne finance pas les fossiles ?",
    answer:
      "Nous travaillons exclusivement avec des partenaires financiers qui s'engagent à ne pas investir dans les énergies fossiles. Chaque euro déposé est tracé et nous publions des rapports de transparence réguliers sur l'utilisation des fonds.",
  },
  {
    question: "Comment fonctionne le suivi carbone ?",
    answer:
      "Notre calculateur carbone analyse automatiquement chaque transaction pour estimer son empreinte CO2. Nous utilisons des bases de données environnementales reconnues et affinons constamment nos calculs pour plus de précision.",
  },
  {
    question: "Puis-je recevoir mon salaire sur mon compte Green-Got ?",
    answer:
      "Absolument ! Vous disposez d'un IBAN français complet. Vous pouvez y domicilier votre salaire, vos prélèvements automatiques, et effectuer tous types de virements comme avec n'importe quelle banque traditionnelle.",
  },
  {
    question: "La carte fonctionne-t-elle à l'étranger ?",
    answer:
      "Oui, votre carte Green-Got fonctionne partout dans le monde. Elle est compatible avec Apple Pay et Google Pay pour des paiements sans contact rapides et sécurisés.",
  },
  {
    question: "Comment puis-je résilier mon compte ?",
    answer:
      "Vous pouvez fermer votre compte à tout moment, sans frais ni justification. Rendez-vous simplement dans les paramètres de l'application ou contactez notre support. Nous vous accompagnerons dans le transfert de vos fonds.",
  },
];

export default function FAQ() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-32 relative overflow-hidden bg-black">
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 text-sm font-medium text-[#C8FA5F] bg-[#C8FA5F]/10 rounded-full mb-6">
            FAQ
          </span>
          <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight mb-6">
            Questions
            <br />
            <span className="text-[#C8FA5F]">fréquentes</span>
          </h2>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="border border-white/[0.08] rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/[0.02] transition-colors"
              >
                <span className="font-medium text-white pr-4">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0 w-8 h-8 rounded-full bg-white/[0.05] flex items-center justify-center"
                >
                  <svg
                    className="w-4 h-4 text-[#C8FA5F]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-gray-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16 p-8 rounded-2xl bg-white/[0.02] border border-white/[0.05]"
        >
          <h3 className="text-xl font-semibold text-white mb-2">
            Vous avez d&apos;autres questions ?
          </h3>
          <p className="text-gray-400 mb-6">
            Notre équipe est là pour vous aider
          </p>
          <button className="px-6 py-3 text-sm font-medium text-black bg-[#C8FA5F] rounded-full hover:shadow-[0_0_30px_rgba(200,250,95,0.3)] transition-all duration-300">
            Contacter le support
          </button>
        </motion.div>
      </div>
    </section>
  );
}
