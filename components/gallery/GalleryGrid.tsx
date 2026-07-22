"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import GalleryLightbox from "./GalleryLightbox";
import useSafeMotion from "@/lib/useSafeMotion";

const galleryItems = [
  {
    id: 1,
    image: "/gallery/gallery-1.jpg",
    title: "Healthcare Exhibition",
    category: "Industry Event",
  },
  {
    id: 2,
    image: "/gallery/gallery-2.jpg",
    title: "Professional Networking",
    category: "Industry Event",
  },
  {
    id: 3,
    image: "/gallery/gallery-3.jpg",
    title: "BSLMS Conference",
    category: "Medical Conference",
  },
  {
    id: 4,
    image: "/gallery/gallery-4.jpg",
    title: "Team Participation",
    category: "Corporate Event",
  },
];

export default function GalleryGrid() {
  const canAnimate = useSafeMotion();

  const reveal = (delay: number) => ({
    initial: canAnimate ? { opacity: 0, y: 22 } : false,
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.65,
      delay,
      ease: "easeOut" as const,
    },
  });

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const closeLightbox = () => {
    setIsOpen(false);
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % galleryItems.length);
  };

  const prevImage = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + galleryItems.length) % galleryItems.length
    );
  };

  return (
    <section
      id="gallery-grid"
      className="bg-white px-6 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">

        {/* Heading */}

        <motion.div
          {...reveal(0)}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Our Gallery
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-600">
            A glimpse into our exhibitions, corporate interactions,
            professional events and the milestones that define our growing
            healthcare journey.
          </p>
        </motion.div>

        {/* Gallery Grid */}

        <div className="grid gap-8 md:grid-cols-2">

          {galleryItems.map((item, index) => (

            <motion.div
              key={item.id}
              onClick={() => openLightbox(index)}
              {...reveal(index * 0.12)}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

                <div className="relative aspect-[4/3] overflow-hidden">

                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width:768px) 100vw, 50vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                                    {/* Overlay */}

                  <div
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-slate-950/75
                      via-slate-900/20
                      to-transparent

                      opacity-100

                      md:opacity-0
                      md:group-hover:opacity-100

                      transition
                      duration-500
                    "
                  />

                  {/* Expand Icon (Desktop Only) */}

                  <div
                    className="
                      absolute
                      right-5
                      top-5

                      hidden

                      md:flex
                      md:h-11
                      md:w-11
                      md:items-center
                      md:justify-center
                      md:rounded-full
                      md:bg-white/90
                      md:text-slate-800
                      md:opacity-0
                      md:backdrop-blur
                      md:transition
                      md:duration-500
                      md:group-hover:opacity-100
                    "
                  >
                    <Expand size={18} />
                  </div>

                  {/* Text */}

                  <div
                    className="
                      absolute
                      bottom-0
                      left-0
                      right-0

                      p-7

                      opacity-100
                      translate-y-0

                      md:opacity-0
                      md:translate-y-8
                      md:group-hover:opacity-100
                      md:group-hover:translate-y-0

                      transition-all
                      duration-500
                    "
                  >
                    <p className="text-sm font-medium uppercase tracking-widest text-teal-300">
                      {item.category}
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white">
                      {item.title}
                    </h3>
                  </div>

                </div>
              </div>

            </motion.div>

          ))}

        </div>

        {/* Lightbox */}

        <GalleryLightbox
          images={galleryItems}
          currentIndex={currentIndex}
          isOpen={isOpen}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
        />

      </div>
    </section>
  );
}