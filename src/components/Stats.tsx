// import { ArrowRight, Sparkles } from 'lucide-react';
import Image from "next/image";

const Stats = () => {
  return (
    <section className="w-full py-4 px-4 flex justify-center">
      <div className="relative w-full max-w-360 mx-auto px-6 sm:px-8">
        {/* Top Notch SVG Decoration */}
        {/* We place this absolutely positioned at the top center */}
        <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 w-48 h-8 z-0">
          <svg
            width="155"
            height="92"
            viewBox="0 0 155 92"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M52.6678 10.3121C60.2949 5.23069 64.1084 2.68999 68.1365 1.40959C74.0493 -0.469878 80.3994 -0.469878 86.3122 1.40959C90.3404 2.68999 94.1539 5.23069 101.781 10.3121V10.3121C133.204 31.2472 148.915 41.7148 152.363 50.4767C157.45 63.4075 152.992 78.1398 141.589 86.0802C133.862 91.4607 114.983 91.4607 77.2244 91.4607V91.4607C39.4661 91.4607 20.587 91.4607 12.86 86.0802C1.45641 78.1398 -3.00177 63.4075 2.08589 50.4767C5.53329 41.7148 21.2448 31.2472 52.6678 10.3121V10.3121Z"
              fill="#00192D"
            />
          </svg>
        </div>

        {/* Main Dark Container */}
        <div className="bg-[#011627] rounded-[2.5rem] pt-12 pb-16 px-6 relative z-10 shadow-xl overflow-visible">
          {/* Top Row: Marquee / Navigation content */}
          <div className="flex flex-wrap items-center justify-around gap-3 md:gap-2 text-lg md:text-2xl font-medium text-white mb-8">
            {/* Founders School Item */}
            <div className="flex items-center gap-2">
              <Image
                src="/star.svg"
                alt=""
                width={24}
                height={24}
                className="w-6 h-6"
              />
              <span>Founders School</span>
            </div>

            {/* Arrow */}
            <Image
              src="/arrow.svg"
              alt=""
              width={42}
              height={15}
              className="w-8 h-4"
            />

            {/* Repeated Items */}
            <span className="opacity-90">Ishonchli ta’lim</span>
            <Image
              src="/arrow.svg"
              alt=""
              width={42}
              height={15}
              className="w-8 h-4"
            />

            <span className="opacity-90 hidden sm:inline">
              Ishonchli ta&apos;lim
            </span>
            <Image
              src="/arrow.svg"
              alt=""
              width={42}
              height={15}
              className="w-8 h-4 hidden sm:block"
            />

            <span className="opacity-90 hidden md:inline">
              Ishonchli ta&apos;lim
            </span>
            <Image
              src="/arrow.svg"
              alt=""
              width={42}
              height={15}
              className="w-8 h-4 hidden md:block"
            />

            <span className="opacity-90 hidden lg:inline">Ishonchli</span>
          </div>

          {/* Subtle Horizontal Divider Line */}
          <div className="w-3/4 mx-auto h-px bg-linear-to-r from-transparent via-gray-700 to-transparent mb-4"></div>
        </div>

        {/* Floating Stats Cards - Overlapping the bottom */}
        <div className="relative z-20 -mt-10 px-4">
          <div className="flex flex-wrap justify-around  gap-4 md:gap-6">
            {/* Card 1 */}
            <StatCard number="4+&thinsp;" label="yillik tajriba" />

            {/* Card 2 */}
            <StatCard number="2 500+&thinsp;" label="mamnun o‘quvchilar" />

            {/* Card 3 */}
            <StatCard number="200+&thinsp;" label="Ijobiy IELTS natijalari" />

            {/* Card 4 */}
            <StatCard number="400+&thinsp;" label="Hodimlar soni" />
          </div>
        </div>
      </div>
    </section>
  );
};

// Reusable Sub-component for the white cards
const StatCard = ({ number, label }: { number: string; label: string }) => {
  return (
    <div className="bg-white rounded-xl py-3 px-8 shadow-lg flex items-center  min-w-50 justify-center hover:-translate-y-1 transition-transform duration-300">
      <span className="text-(--brand-red) font-extrabold text-xl md:text-2xl">
        {number}
      </span>
      <span className="text-[#011627] font-medium text-sm md:text-xl leading-tight">
        {label}
      </span>
    </div>
  );
};

export default Stats;
