"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface FlightRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface LogoFlightProps {
  isExiting?: boolean;
  reducedMotion?: boolean;
}

interface FlightState {
  from: FlightRect;
  to: FlightRect;
}

export default function LogoFlight({
  isExiting = false,
  reducedMotion = false,
}: LogoFlightProps) {
  const [flight, setFlight] = useState<FlightState | null>(null);

  useEffect(() => {
    if (!isExiting || reducedMotion) {
      setFlight(null);
      return;
    }

    const source = document.querySelector<HTMLElement>(
      "[data-brand-logo-source]"
    );

    const target = document.querySelector<HTMLElement>(
      "[data-brand-logo-target]"
    );

    if (!source || !target) return;

    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();

    if (!from.width || !to.width) return;

    source.style.visibility = "hidden";
    target.style.visibility = "hidden";

    const frame = requestAnimationFrame(() => {
      setFlight({
        from: {
          left: from.left,
          top: from.top,
          width: from.width,
          height: from.height,
        },
        to: {
          left: to.left,
          top: to.top,
          width: to.width,
          height: to.height,
        },
      });
    });

    return () => {
      cancelAnimationFrame(frame);

      source.style.visibility = "";
      target.style.visibility = "";

      setFlight(null);
    };
  }, [isExiting, reducedMotion]);

  if (!flight) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{
        x: 0,
        y: 0,
        scale: 1,
        opacity: 0,
      }}
      animate={{
        x: flight.to.left - flight.from.left,
        y: flight.to.top - flight.from.top,
        scale: flight.to.width / flight.from.width,
        opacity: 1,
      }}
      exit={{
        opacity: 0,
      }}
      transition={{
        duration: 0.72,
        ease: [0.76, 0, 0.24, 1],
      }}
      style={{
        left: flight.from.left,
        top: flight.from.top,
        width: flight.from.width,
        height: flight.from.height,
        transformOrigin: "top left",
      }}
      className="pointer-events-none fixed z-[110] will-change-transform"
      onAnimationComplete={() => {
        const target = document.querySelector<HTMLElement>(
          "[data-brand-logo-target]"
        );

        if (target) {
          target.style.visibility = "";
        }

        setFlight(null);
      }}
    >
      <Image
        src="/logos/hagnous-logo.png"
        alt=""
        width={150}
        height={128}
        priority
        draggable={false}
        className="h-full w-full select-none object-contain"
      />
    </motion.div>
  );
}