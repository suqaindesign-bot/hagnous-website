"use client";

import { motion } from "framer-motion";
import useLoading from "@/hooks/useLoading";
import useMediaQuery from "@/hooks/useMediaQuery";
import BrandReveal from "./BrandReveal";
import LoaderBackground from "./LoaderBackground";
import LogoFlight from "./LogoFlight";
import ProgressLine from "./ProgressLine";

export default function PremiumLoader() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  const { isVisible, isExiting, message, prefersReducedMotion, progress } =
    useLoading(isMobile);

  if (isMobile || !isVisible) return null;

  return (
    <>
      <motion.div
        data-brand-loader
        initial={false}
        animate={
          isExiting
            ? isMobile
              ? { opacity: 0, scale: 1.018 }
              : {
                  opacity: 0,
                  clipPath: "circle(0% at 50% 43%)",
                  scale: 1.012,
                }
            : isMobile
              ? { opacity: 1, scale: 1 }
              : {
                  opacity: 1,
                  clipPath: "circle(150% at 50% 43%)",
                  scale: 1,
                }
        }
        transition={{
          duration: prefersReducedMotion ? 0.18 : isMobile ? 0.72 : 0.82,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="premium-loader fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-white will-change-[clip-path,transform,opacity]"
      >
        <LoaderBackground
          isMobile={isMobile}
          reducedMotion={prefersReducedMotion}
        />
        <div className="premium-loader__stage">
          <BrandReveal
            isExiting={isExiting}
            reducedMotion={prefersReducedMotion}
          />
        </div>
        <ProgressLine
          isMobile={isMobile}
          message={message}
          progress={progress}
          reducedMotion={prefersReducedMotion}
        />
      </motion.div>
      <LogoFlight isExiting={isExiting} reducedMotion={prefersReducedMotion} />
    </>
  );
}
