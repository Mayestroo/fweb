"use client";

import Image from "next/image";
import { useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

const faqItems: FaqItem[] = [
  {
    question: "Ish vaqti qanday?",
    answer:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s",
  },
  {
    question: "Sinov muddati bormi?",
    answer:
      "Ha, nomzodlar uchun qisqa sinov muddati mavjud. Bu davrda ish jarayoni va jamoaga moslashish baholanadi.",
  },
  {
    question: "Mehnat shartnomasi rasmiy tarzda tuziladimi?",
    answer:
      "Albatta. Ishga qabul qilingan har bir xodim bilan qonunchilik asosida rasmiy mehnat shartnomasi tuziladi.",
  },
  {
    question: "Ish tajribasi bo'lmasa ham ishga qabul qilasizlarmi?",
    answer:
      "Ba'zi yo'nalishlar bo'yicha tajribasiz nomzodlar ham qabul qilinadi. Muhimi, o'rganishga bo'lgan motivatsiya va mas'uliyat.",
  },
  {
    question: "Ish davomida o'qitish, kurslar,treninglar tashkil etiladimi?",
    answer:
      "Ha. Xodimlar uchun ichki treninglar, mentoring va kasbiy rivojlanish dasturlari muntazam tashkil etiladi.",
  },
  {
    question: "Tushlik yoki transport xarajatlari ham qoplanadimi?",
    answer:
      "Lavozim va ish sharoitiga qarab qo'shimcha kompensatsiya paketlari taklif qilinadi.",
  },
  {
    question: "Mehnat ta'tili beriladimi?",
    answer:
      "Ha, mehnat ta'tili amaldagi qonunchilik talablariga muvofiq rasmiy tarzda beriladi.",
  },
  {
    question: "Moslashuvchan ish jadvali mavjudmi?",
    answer:
      "Ba'zi jamoalar uchun moslashuvchan grafik yoki aralash ish formati ko'zda tutilgan.",
  },
];

export default function JoinTeamFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="w-full bg-white px-5 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-10 lg:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="relative inline-block text-4xl font-bold text-(--brand-dark) md:text-5xl lg:text-6xl">
            <span className="relative z-1">Ko&apos;p berilgan savollar</span>
            <Image
              src="/team-2.svg"
              alt=""
              width={640}
              height={24}
              className="absolute left-0 top-full -mt-4 h-auto w-full"
            />
          </h2>

          <p className="mt-4 text-base text-(--brand-dark) md:text-lg">
            Savollaringiz javobi shu yerda
          </p>
        </div>

        <div className="mt-8 w-full space-y-3 sm:mt-10 lg:mt-12">
          {faqItems.map((item, index) => {
            const isOpen = index === openIndex;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl bg-[#e8d8db] sm:rounded-[18px]"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 p-5 text-left md:p-6"
                  aria-expanded={isOpen}
                  aria-controls={`join-team-faq-${index}`}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <h3 className="pr-4 text-lg font-bold text-(--brand-dark) md:text-xl lg:text-2xl">
                    {item.question}
                  </h3>

                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition-colors md:h-11 md:w-11 ${
                      isOpen ? "bg-white" : "bg-(--brand-red)"
                    }`}
                  >
                    <svg
                      className={`h-5 w-5 transition-transform md:h-6 md:w-6 ${
                        isOpen ? "rotate-180 text-(--brand-red)" : "text-white"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth={3}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </span>
                </button>

                <div
                  id={`join-team-faq-${index}`}
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="px-5 pb-5 md:px-6 md:pb-6">
                    <p className="text-sm leading-relaxed text-(--brand-dark) md:text-base">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
