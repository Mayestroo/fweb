import Image from "next/image";
import Link from "next/link";

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: "/icons/guarantee.svg",
      title: "IELTS 7+ KAFOLATI",
      description: "Ingliz tilidagi 5ta darajani to'liq tugatish",
    },
    {
      icon: "/icons/speed.svg",
      title: "TEZ NATIJADORLIK",
      description:
        "O'zing istagandek ingliz tilida burro gapirishini uzoq kutmaysiz",
    },
    {
      icon: "/icons/teacher.svg",
      title: "TALABCHAN USTOZLAR",
      description:
        "Uyga vazifa va darslardagi o'zlashtirishni korsatkich larini doimiy qat'iy nazorati",
    },
    {
      icon: "/icons/interactive.svg",
      title: "QIZIQARLI DARS USLUBI",
      description:
        "Mashg'ulotlarni innovatsion texnologiyalar yordamida interaktiv usulda olib borish",
    },
    {
      icon: "/icons/community.svg",
      title: "DO'STONA MUHIT",
      description:
        "Bir maqsad sari intilayotgan iqtidorli yoshlar bilan birga tahsil olish",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-(--brand-dark) inline-block relative">
            Nega aynan{" "}
            <span className="relative">
              bizni tanlashadi?
              <Image
                src="/whychooseus.svg"
                alt=""
                width={400}
                height={12}
                className="absolute -mt-4 left-0 h-auto w-full"
              />
            </span>
          </h2>
        </div>
        <p className="text-center text-gray-600 text-lg mb-12">
          Ota-onalar bizni tanlashlari uchun top 5 sabab
        </p>

        {/* Cards Grid */}
        <div className="max-w-7xl mx-auto">
          {/* Top Row - 3 cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {reasons.slice(0, 3).map((reason, index) => (
              <div
                key={index}
                className="relative bg-white rounded-3xl border-2 border-(--brand-red) p-8 hover:shadow-lg transition-shadow"
              >
                {/* Left Border Accent */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-24 bg-(--brand-red) rounded-r-full" />

                {/* Icon */}
                <div className="w-16 h-16 bg-(--brand-red) rounded-full flex items-center justify-center text-white mb-6">
                  <Image
                    src={reason.icon}
                    alt={reason.title}
                    width={36}
                    height={36}
                    className="w-9 h-9"
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-(--brand-dark) mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Row - 2 cards centered */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {reasons.slice(3, 5).map((reason, index) => (
              <div
                key={index + 3}
                className="relative bg-white rounded-3xl border-2 border-(--brand-red) p-8 hover:shadow-lg transition-shadow"
              >
                {/* Left Border Accent */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-24 bg-(--brand-red) rounded-r-full" />

                {/* Icon */}
                <div className="w-16 h-16 bg-(--brand-red) rounded-full flex items-center justify-center text-white mb-6">
                  <Image
                    src={reason.icon}
                    alt={reason.title}
                    width={36}
                    height={36}
                    className="w-9 h-9"
                  />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-(--brand-dark) mb-3">
                  {reason.title}
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {reason.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-12">
          <Link
            href="/parents-solutions"
            className="bg-(--brand-red) text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-red-600 transition-colors flex items-center gap-3 shadow-lg hover:shadow-xl"
          >
            Ota-onalar og&apos;riqlari uchun yechimlar
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
