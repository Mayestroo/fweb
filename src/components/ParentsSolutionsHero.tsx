import { CheckCircleIcon } from "@/components/InlineIcons";
import Image from "next/image";

const reasons = [
  {
    id: 1,
    title: "TEXT",
    description: "bizni tanlashi sababi",
  },
  {
    id: 2,
    title: "TEXT",
    description: "bizni tanlashi sababi",
  },
  {
    id: 3,
    title: "TEXT",
    description: "bizni tanlashi sababi",
  },
  {
    id: 4,
    title: "TEXT",
    description: "bizni tanlashi sababi",
  },
  {
    id: 5,
    title: "TEXT",
    description: "bizni tanlashi sababi",
  },
];

export default function ParentsSolutionsHero() {
  const scrollItems = [...reasons, ...reasons];

  return (
    <section className="w-full bg-white px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-10 lg:pb-24">
      <div className="mx-auto max-w-7xl text-center">
        <h1 className="text-4xl font-bold text-(--brand-dark) md:text-5xl lg:text-6xl">
          Nega aynan{" "}
          <span className="relative inline-block">
            <span className="relative z-1">bizni tanlashadi?</span>
            <Image
              src="/whychooseus.svg"
              alt=""
              width={430}
              height={16}
              className="absolute left-0 top-full -mt-3 h-auto w-full"
            />
          </span>
        </h1>

        <p className="mt-4 text-base text-(--brand-dark) md:text-lg">
          Ota-onalar bizni tanlashlari uchun top 5 sabab
        </p>
      </div>

      <div className="relative left-1/2 mt-8 w-screen -translate-x-1/2 sm:mt-10 lg:mt-12">
        <div className="overflow-hidden">
          <div
            className="animate-scroll gap-6"
            style={{ animationDuration: "60s" }}
          >
            {scrollItems.map((reason, index) => (
              <article
                key={`${reason.id}-${index}`}
                className="relative w-75 shrink-0 rounded-[34px] border border-(--brand-red) bg-white px-6 pb-6 pt-6 sm:min-h-51.5 sm:w-85 sm:rounded-[40px] sm:px-7 sm:pb-7 sm:pt-6"
              >
                <div className="absolute left-0 top-1/2 h-13 w-1.5 -translate-y-1/2 rounded-r-full bg-(--brand-red)" />

                <div className="grid h-12 w-12 place-items-center rounded-full bg-(--brand-red) text-white sm:h-13.5 sm:w-13.5">
                  <CheckCircleIcon
                    className="h-6 w-6 sm:h-7 sm:w-7"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 text-[38px] leading-none font-bold text-(--brand-dark)">
                  {reason.title}
                </h3>

                <p className="mt-2 text-base leading-tight text-(--brand-dark)">
                  &bull; {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
