import {
  BookOpenIcon,
  EditIcon,
  type SvgIconComponent,
  VolumeUpIcon,
} from "@/components/InlineIcons";

const HeadphonesIcon: SvgIconComponent = ({ className, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    {...props}
  >
    <path d="M4 12a8 8 0 0116 0" />
    <rect x="3" y="12" width="4" height="7" rx="2" />
    <rect x="17" y="12" width="4" height="7" rx="2" />
  </svg>
);

type SolutionTrait = {
  title: string;
  description: string;
  icon: SvgIconComponent;
};

const solutionTraits: SolutionTrait[] = [
  {
    title: "So'zlashish",
    description: "Inglizlar kabi sof gapirish",
    icon: VolumeUpIcon,
  },
  {
    title: "Tinglash",
    description: "IELTS Listeningni 9.0 darajada tushunish",
    icon: HeadphonesIcon,
  },
  {
    title: "O'qish",
    description: "Hatto Shekspir asarlari sodda tuyula boshlaydi",
    icon: BookOpenIcon,
  },
  {
    title: "Yozish",
    description: "Ingliz tilida maqola yoza olish darajasiga chiqish",
    icon: EditIcon,
  },
];

export default function ParentsSolutionsSolution() {
  return (
    <section className="w-full bg-white px-5 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-8 lg:pb-24">
      <div className="mx-auto w-full max-w-7xl rounded-[30px] bg-[#ff4d4f] px-5 pb-8 pt-8 sm:rounded-[40px] sm:px-8 sm:pb-12 sm:pt-11 lg:px-12 lg:pb-13 lg:pt-10">
        <div className="text-center text-white">
          <h2 className="text-3xl font-extrabold leading-[1.06] md:text-4xl lg:text-5xl">
            Biz qanday yechim beramiz!
          </h2>
          <p className="mt-4 text-sm sm:text-base lg:text-base">
            Biz aynan sizning muammolaringizga yechim beramiz!
          </p>
        </div>

        <div className="mt-8 grid w-full grid-cols-1 gap-5 px-8 sm:mt-10 sm:grid-cols-2 sm:gap-6 sm:px-14 lg:mt-12 lg:gap-8 lg:px-24">
          {solutionTraits.map((trait) => {
            const Icon = trait.icon;

            return (
              <article
                key={trait.title}
                className="w-full min-h-42.5 rounded-[28px] bg-white px-5 pb-6 pt-5 sm:min-h-50 sm:rounded-[36px] sm:px-6 sm:pb-7 sm:pt-6 lg:px-7"
              >
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-(--brand-red) text-white sm:h-13.5 sm:w-13.5">
                    <Icon
                      className="h-6 w-6 sm:h-7 sm:w-7"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="text-xl font-bold leading-none text-(--brand-red) sm:text-2xl lg:text-[32px]">
                    {trait.title}
                  </h3>
                </div>

                <p className="mt-4 max-w-[20ch] text-base font-semibold leading-[1.2] text-(--brand-dark) sm:text-lg lg:text-[20px]">
                  {trait.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-8 flex w-full max-w-7xl flex-col gap-5 rounded-[28px] border border-[#00192D] bg-white px-6 py-6 sm:mt-10 sm:flex-row sm:items-center sm:gap-8 sm:px-8 sm:py-7 lg:px-10">
        <div className="sm:basis-1/2">
          <p className="text-xl font-medium leading-[1.15] text-(--brand-dark) sm:text-2xl lg:text-[32px]">
            Sizning ham farzandingizda shunday muammolar bormi?
          </p>
        </div>

        <div className="sm:flex sm:basis-1/2 sm:justify-end">
          <button
            type="button"
            className="inline-flex h-12 w-full items-center justify-center rounded-full bg-(--brand-red) px-6 text-lg font-semibold text-white transition-all hover:scale-[1.01] active:scale-[0.99] sm:w-auto sm:min-w-[320px] sm:px-10"
          >
            To&apos;liq ma&apos;lumot olish uchun
          </button>
        </div>
      </div>
    </section>
  );
}
