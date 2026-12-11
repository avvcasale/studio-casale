"use client";
import { motion } from "framer-motion";

interface Props {
  paragraphs: string[];
}

function LegalContent({ paragraphs }: Props) {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
      <div className="flex flex-col space-y-12">
        {paragraphs.map((text, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            className="group relative"
          >
            {/* Subtle side indicator for the first paragraph */}
            {index === 0 && (
              <div className="absolute -left-6 md:-left-12 top-2 h-full w-[1px] bg-neutral-200 hidden md:block">
                <div className="h-12 w-full bg-[#0047AB]" />
              </div>
            )}

            <p className="text-lg md:text-xl text-neutral-700 font-light leading-relaxed font-sans">
              {/* If it's the first paragraph, make it slightly bolder to lead the reader in */}
              {index === 0 ? (
                <span className="text-black font-normal">{text}</span>
              ) : (
                text
              )}
            </p>
          </motion.div>
        ))}
      </div>

      {/* A simple divider to end the article */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 0.5 }}
        className="mt-20 h-px w-full bg-neutral-300 origin-left"
      />
    </div>
  );
}

export default LegalContent;
