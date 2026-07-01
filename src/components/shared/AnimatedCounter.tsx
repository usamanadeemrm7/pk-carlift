"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  label: string;
}

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const spring = useSpring(0, { duration: 2000 });
  const display = useTransform(spring, (v) => Math.floor(v));
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (inView) spring.set(value);
  }, [inView, spring, value]);

  useEffect(() => {
    return display.on("change", (v) => setCurrent(v));
  }, [display]);

  return (
    <span ref={ref}>
      {current}
      {suffix}
    </span>
  );
}

export function AnimatedCounter({ value, suffix, label }: AnimatedCounterProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-pk-green">
        <Counter value={value} suffix={suffix} />
      </div>
      <p className="mt-2 text-medium-gray font-medium">{label}</p>
    </motion.div>
  );
}
