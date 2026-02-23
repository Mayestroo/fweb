import { UserIcon } from "@/components/InlineIcons";
import Image from "next/image";

const reasons = [
  {
    id: 1,
    title: "Ishning turi",
    description: "Ish haqida qisqa information, 2 qatordan oshmasligi kerak!",
  },
  {
    id: 2,
    title: "Ishning turi",
    description: "Ish haqida qisqa information, 2 qatordan oshmasligi kerak!",
  },
  {
    id: 3,
    title: "Ishning turi",
    description: "Ish haqida qisqa information, 2 qatordan oshmasligi kerak!",
  },
];

export default function JoinTeamWhyFounders() {
  const scrollItems = [...reasons, ...reasons];

  return (
    <section className="w-full bg-white px-5 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-10 lg:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-4xl font-bold leading-[1.05] text-(--brand-dark) md:text-5xl lg:text-6xl">
            Nega aynan{" "}
            <span className="relative inline-block">
              <span className="relative z-1">Founders School&apos;da</span>
              <Image
                src="/team-2.svg"
                alt=""
                width={640}
                height={24}
                className="absolute left-0 top-full -mt-4 h-auto w-full"
              />
            </span>
            <br />
            ishlash kerak?
          </h2>

          <p className="mt-4 text-sm text-(--brand-dark) sm:text-lg lg:text-2xl">
            text 1-2 qatorga sig&apos;adigan, qatorga sig&apos;adigan, qatorga
            sig&apos;adigan!
          </p>
        </div>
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
                className="w-72.5 shrink-0 rounded-[34px] border border-[#00192D] bg-white px-5 pb-6 pt-5 sm:min-h-55 sm:w-85 sm:rounded-[40px] sm:px-7 sm:pb-7 sm:pt-6 lg:w-90"
              >
                <div className="grid h-12 w-12 place-items-center rounded-full bg-(--brand-dark) text-white sm:h-15 sm:w-15">
                  <UserIcon
                    className="h-6 w-6 sm:h-8 sm:w-8"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 text-[28px] font-bold leading-[1.08] text-(--brand-dark) sm:text-[34px]">
                  {reason.title}
                </h3>

                <p className="mt-2 max-w-[16ch] text-base leading-tight text-(--brand-dark) sm:text-[19px]">
                  {reason.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
