"use client";

import { motion } from "motion/react";
import { Fragment } from "react";

type Tag = "h1" | "h2" | "h3" | "p";

/** Rises each word out of a mask; screen readers get the plain string. */
export default function TextReveal({
  text,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.05,
}: {
  text: string;
  as?: Tag;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const Comp = motion[as];
  const words = text.split(" ");
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span aria-hidden className="inline-block overflow-hidden pb-[0.22em] -mb-[0.22em] align-bottom">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "110%" },
                show: { y: "0%", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              {word}
            </motion.span>
          </span>
          {/* the space sits between the masks so it can never collapse inside one */}
          {i < words.length - 1 && <span aria-hidden> </span>}
        </Fragment>
      ))}
    </Comp>
  );
}
