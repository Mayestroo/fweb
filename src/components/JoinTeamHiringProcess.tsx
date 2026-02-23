import {
  CalendarIcon,
  ChalkboardIcon,
  FileTextIcon,
  LightbulbIcon,
  type SvgIconComponent,
  UserTieIcon,
} from "@/components/InlineIcons";
import Image from "next/image";

type ProcessStep = {
  title: string;
  description: string;
  side: "left" | "right";
  icon: SvgIconComponent;
};

const processSteps: ProcessStep[] = [
  {
    title: "Rezyumelarni saralash",
    description: "Arizalar orasidan eng maqbul nomzod tanlanadi.",
    side: "left",
    icon: FileTextIcon,
  },
  {
    title: "Suhbat jarayoni",
    description:
      "Tanlangan nomzod HR rahbari bilan og'zaki suhbatdan o'tkaziladi.",
    side: "right",
    icon: UserTieIcon,
  },
  {
    title: "HR mashg'ulotlari",
    description:
      "Tegishli bo'lim ish boshqaruvchilari tomonidan amaliy ko'nikmalar o'rgatilinadi.",
    side: "left",
    icon: ChalkboardIcon,
  },
  {
    title: "O'z mahoratini ko'rsatish",
    description:
      "Nomzod ish amaliyotida lavozimiga oid o'z kasbiy mahoratlarini namoyish etishi kerak.",
    side: "right",
    icon: LightbulbIcon,
  },
  {
    title: "Sinov muddati",
    description:
      "1 oy davomida ishga moslashish va jamoada o'z o'rnini egallash bosqichi.",
    side: "left",
    icon: CalendarIcon,
  },
];

export default function JoinTeamHiringProcess() {
  return (
    <section className="w-full bg-white px-5 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-8 lg:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="relative inline-block text-4xl font-bold leading-[1.05] text-(--brand-dark) md:text-5xl lg:text-6xl">
            <span className="relative inline-block">
              <span className="relative z-1">Ishga qabul qilish jarayoni</span>
              <Image
                src="/process.svg"
                alt=""
                width={760}
                height={24}
                className="absolute left-0 top-full -mt-3 h-auto w-full z-0"
              />
            </span>
          </h2>

          <p className="mt-4 text-sm text-(--brand-dark) sm:text-lg lg:text-2xl">
            text 1-2 qatorga sig&apos;adigan, qatorga sig&apos;adigan, qatorga
            sig&apos;adigan!
          </p>
        </div>

        <div className="relative mt-10 sm:mt-12">
          <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full -translate-x-1/2 border-l-2 border-dashed border-[#98a3b1] lg:block" />

          <div className="space-y-0 sm:space-y-1 lg:space-y-2">
            {processSteps.map((step) => {
              const Icon = step.icon;
              const isLeft = step.side === "left";

              return (
                <div
                  key={step.title}
                  className="relative lg:grid lg:grid-cols-[minmax(0,1fr)_280px_minmax(0,1fr)] lg:items-stretch"
                >
                  <div
                    className={
                      isLeft
                        ? "lg:col-start-1 lg:mr-auto"
                        : "lg:col-start-3 lg:ml-auto"
                    }
                  >
                    <article className="relative mx-auto w-full max-w-107.5 rounded-[30px] border border-[#34526c] bg-white px-5 pb-5 pt-5 sm:rounded-[34px] sm:px-7 sm:pb-7 sm:pt-6 lg:mx-0">
                      <span
                        className={`absolute top-1/2 hidden h-12 w-1.5 -translate-y-1/2 rounded-full bg-(--brand-dark) lg:block ${
                          isLeft ? "-right-0.75" : "-left-0.75"
                        }`}
                      />

                      <div className="grid h-12 w-12 place-items-center rounded-full bg-(--brand-dark) text-white sm:h-14 sm:w-14">
                        <Icon
                          className="h-5.5 w-5.5 sm:h-6.5 sm:w-6.5"
                          aria-hidden="true"
                        />
                      </div>

                      <h3 className="mt-4 text-[26px] font-bold leading-[1.12] text-(--brand-dark) sm:text-[30px] lg:text-[34px]">
                        {step.title}
                      </h3>

                      <p className="mt-2 text-base leading-[1.24] text-(--brand-dark) sm:text-lg lg:text-xl">
                        {step.description}
                      </p>
                    </article>
                  </div>

                  <div className="relative hidden lg:col-start-2 lg:row-start-1 lg:block">
                    <span
                      className={`absolute top-1/2 h-px -translate-y-1/2 border-t-2 border-dashed border-[#98a3b1] ${
                        isLeft ? "left-0 w-1/2" : "right-0 w-1/2"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          className="mx-auto mt-10 flex h-11 w-full max-w-105 items-center justify-center rounded-full bg-(--brand-red) px-7 text-xl font-medium text-white transition-all hover:scale-[1.02] active:scale-[0.98] sm:mt-12 sm:h-12 sm:text-2xl lg:text-3xl"
        >
          Jamoaga qo&apos;shilish
        </button>
      </div>
    </section>
  );
}
