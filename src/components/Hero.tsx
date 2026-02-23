"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const heroImages = [
  "/hero-01.webp",
  "/hero-02.webp",
  "/hero-03.webp",
  "/hero-04.webp",
  "/hero-05.webp",
  "/hero-06.webp",
];

const animationDurationMs = 700;

export default function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [slideDirection, setSlideDirection] = useState<1 | -1>(1);

  const startSlide = useCallback(
    (direction: 1 | -1) => {
      if (isAnimating) {
        return;
      }

      setSlideDirection(direction);
      setIsAnimating(true);
    },
    [isAnimating],
  );

  const nextSlide = useCallback(() => {
    startSlide(1);
  }, [startSlide]);

  const prevSlide = useCallback(() => {
    startSlide(-1);
  }, [startSlide]);

  useEffect(() => {
    if (!isAnimating) {
      return;
    }

    const timer = setTimeout(() => {
      setCurrentIndex(
        (prev) =>
          (prev + slideDirection + heroImages.length) % heroImages.length,
      );
      setIsAnimating(false);
    }, animationDurationMs);

    return () => clearTimeout(timer);
  }, [isAnimating, slideDirection]);

  useEffect(() => {
    const timer = setInterval(() => {
      startSlide(1);
    }, 12000);

    return () => clearInterval(timer);
  }, [startSlide]);

  const previousIndex =
    (currentIndex - 1 + heroImages.length) % heroImages.length;
  const nextIndex = (currentIndex + 1) % heroImages.length;
  const visibleIndexes = [previousIndex, currentIndex, nextIndex];

  const trackTransform = isAnimating
    ? slideDirection === 1
      ? "translateX(-200%)"
      : "translateX(0%)"
    : "translateX(-100%)";

  return (
    <section className="w-full py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-360 px-6 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-gray-100 lg:order-2">
            <div
              className="relative h-full overflow-hidden"
              onTouchStart={(event) => setTouchStartX(event.touches[0].clientX)}
              onTouchEnd={(event) => {
                if (touchStartX === null) return;
                const deltaX = touchStartX - event.changedTouches[0].clientX;

                if (deltaX > 40) nextSlide();
                if (deltaX < -40) prevSlide();

                setTouchStartX(null);
              }}
            >
              <div
                className="flex h-full"
                style={{
                  transform: trackTransform,
                  transition: isAnimating
                    ? `transform ${animationDurationMs}ms cubic-bezier(0.22, 1, 0.36, 1)`
                    : "none",
                }}
              >
                {visibleIndexes.map((imageIndex, position) => {
                  const isCenter = position === 1;
                  const isUpcoming = position === 2;

                  return (
                    <div
                      key={`${heroImages[imageIndex]}-${position}-${currentIndex}`}
                      className="relative h-full w-full shrink-0"
                    >
                      <Image
                        src={heroImages[imageIndex]}
                        alt={`Founders School hero slide ${imageIndex + 1}`}
                        fill
                        fetchPriority={isCenter && currentIndex === 0 ? "high" : "auto"}
                        loading={isCenter || isUpcoming ? "eager" : "lazy"}
                        className="object-cover"
                        sizes="(min-width: 1280px) 620px, (min-width: 1024px) 46vw, 100vw"
                        quality={50}
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={prevSlide}
              className="absolute left-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-(--brand-dark) shadow-sm transition hover:bg-white lg:flex"
              aria-label="Previous hero image"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={nextSlide}
              className="absolute right-3 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-(--brand-dark) shadow-sm transition hover:bg-white lg:flex"
              aria-label="Next hero image"
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

          </div>

          <div className="space-y-6 lg:order-1">
            <h1 className="text-4xl font-bold leading-tight text-[#00192D] sm:text-5xl lg:text-7xl">
              Kafolatlangan{" "}
              <span className="relative inline-block">
                IELTS
                <Image
                  src="/ielts-dec.svg"
                  alt="IELTS decoration"
                  width={233}
                  height={20}
                  className="absolute left-0 top-full -mt-4 h-auto w-full"
                />
              </span>{" "}
              yoki{" "}
              <span className="relative inline-block">
                BEPUL
                <Image
                  src="/free-dec.svg"
                  alt=""
                  width={271}
                  height={20}
                  className="absolute left-0 top-full -mt-4 h-auto w-full"
                />
              </span>{" "}
              o&apos;qing!
            </h1>
            <div className="text-xl text-gray-700">
              <p>
                <strong>Founders School</strong> shu vaqtgacha{" "}
                <strong>2 000+</strong> o&apos;quvchilarni hayotini o&apos;zgartirishga
                o&apos;z hissasini qo&apos;shgan!
              </p>
            </div>
            <button
              type="button"
              className="rounded-full bg-(--brand-red) px-8 py-4 text-2xl font-semibold text-white transition-all hover:scale-105 active:scale-95"
            >
              Birinchi darsga yozilish
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
