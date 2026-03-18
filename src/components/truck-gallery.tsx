"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

type GalleryImage = {
  src: string;
  alt: string;
};

type TruckGalleryProps = {
  images: GalleryImage[];
};

export function TruckGallery({ images }: TruckGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [open, setOpen] = useState(false);

  const active = images[activeIndex] ?? images[0];
  const showThumbnails = images.length > 1;

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <>
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="block w-full overflow-hidden rounded-2xl border border-border bg-card text-left"
        >
          <div className="relative aspect-[16/10] bg-card-2">
            {active ? (
              <motion.div
                key={active.src}
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="absolute inset-0"
              >
                <Image
                  src={active.src}
                  alt={active.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                  priority
                />
              </motion.div>
            ) : null}
          </div>
        </button>

        {showThumbnails ? (
          <div className="grid grid-cols-3 gap-3">
            {images.map((img, index) => (
              <button
                type="button"
                key={img.src}
                onClick={() => setActiveIndex(index)}
                className={[
                  "overflow-hidden rounded-xl border bg-card-2",
                  index === activeIndex
                    ? "border-sky-500 ring-2 ring-sky-500/40"
                    : "border-border hover:border-slate-400",
                ].join(" ")}
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 16vw, 33vw"
                    className="object-cover"
                  />
                </div>
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white shadow-lg ring-1 ring-white/20"
              aria-label="Close"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            </button>

            <motion.div
              className="flex max-h-[90vh] max-w-5xl flex-col gap-4"
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-black">
                {active ? (
                  <motion.div
                    key={active.src}
                    initial={{ opacity: 0, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={active.src}
                      alt={active.alt}
                      fill
                      sizes="100vw"
                      className="object-contain"
                    />
                  </motion.div>
                ) : null}
              </div>

              {showThumbnails ? (
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {images.map((img, index) => (
                    <button
                      type="button"
                      key={img.src}
                      onClick={() => setActiveIndex(index)}
                      className={[
                        "relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border bg-card-2",
                        index === activeIndex
                          ? "border-sky-500 ring-2 ring-sky-500/60"
                          : "border-white/20 hover:border-white/60",
                      ].join(" ")}
                    >
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes="120px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

