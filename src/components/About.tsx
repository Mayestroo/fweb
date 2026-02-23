import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section
      className="w-full -mt-16 pt-32 pb-16"
      style={{
        background:
          "linear-gradient(to bottom, #FFFFFF 0%, #FFE6EB 16%, #FFE6EB 100%)",
      }}
    >
      <div className="mx-auto max-w-360 px-6 sm:px-8">
        {/* Header with title and button */}
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-4xl font-bold text-[#00192D] sm:text-5xl lg:text-6xl">
            Biz haqimizda
          </h2>
          <Link
            href="/about"
            className="flex items-center gap-2 rounded-full bg-(--brand-red) px-6 py-3 text-lg font-semibold text-white transition-all hover:scale-105 active:scale-95 sm:px-8 sm:py-4 sm:text-xl"
          >
            To&apos;liq ma&apos;lumot olish
            <Image
              src="/arrow-white.svg"
              alt="arrow icon"
              width={42}
              height={15}
              className="w-8 h-4 brightness-0 invert"
            />
          </Link>
        </div>

        {/* Video Placeholder */}
        <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-linear-to-br from-gray-800 to-gray-900 shadow-xl">
          <div className="flex h-full items-center justify-center">
            <div className="text-center">
              <div className="mb-6 text-6xl">▶</div>
              <div className="mb-4 text-2xl font-bold text-white">FOUNDERS</div>
              <div className="text-xl font-semibold text-white opacity-80">
                ENGLISH SCHOOL
              </div>
              <p className="mt-4 text-gray-400">Video Placeholder</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
