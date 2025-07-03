"use client";

import { motion, useInView } from "motion/react";
import { ComponentProps, useRef } from "react";

import { cn } from "@/lib/utils";

interface BlurFadeProps extends ComponentProps<typeof motion.div> {
  inView?: boolean;
  delay?: number;
  duration?: number;
  yOffset?: number;
  xOffset?: number;
}

export function BlurFade({
  children,
  className,
  inView: customInView,
  delay = 0,
  duration = 0.4,
  yOffset = 6,
  xOffset = 0,
  ...props
}: BlurFadeProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const isInView = customInView ?? inView;

  const variants = {
    hidden: {
      opacity: 0,
      y: yOffset,
      x: xOffset,
      filter: "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      filter: "blur(0px)",
    },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      transition={{ duration, delay }}
      className={cn("transition-opacity", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}
