import Image from "next/image";

interface Service {
  title: string;
  description: string;
  duration: string;
  price: string;
  image?: string;
}

const defaultServiceImage = "/services/kids-english.webp";

const resolveServiceImage = (image?: string) => {
  if (!image) return defaultServiceImage;
  if (
    image.startsWith("/") ||
    image.startsWith("http://") ||
    image.startsWith("https://")
  ) {
    return image;
  }

  return defaultServiceImage;
};

const services: Service[] = [
  {
    title: "KIDS ENGLISH",
    description:
      "1-6 darajadan iborat bolib buyuk britaniyaning MACMILLAN nashriyoti darsliklaridan foydalanib o'tiladi",
    duration: "4 oy",
    price: "650 000 UZS",
    image: "/services/kids-english.webp",
  },
  {
    title: "GENERAL ENGLISH",
    description:
      "Beginner - Advanced darajalarini oz ichiga olib, buyuk britaniyaning OXFORD nashriyotining darsliklaridan foydalanib o'tiladi",
    duration: "3 oy",
    price: "850 000 UZS",
    image: "/services/general.webp",
  },
  {
    title: "IELTS PREPARATION",
    description:
      "IELTS imtihoniga maxsus tayyorgarlik kursi. Professional ustozlar yordamida 7+ ball olish uchun to'liq tayyorlov",
    duration: "3 oy",
    price: "1 200 000 UZS",
  },
  {
    title: "BUSINESS ENGLISH",
    description:
      "Biznes muloqoti, professional yozishmalar va korporativ ingliz tilini o'rganish uchun maxsus kurs",
    duration: "2 oy",
    price: "950 000 UZS",
  },
  {
    title: "CONVERSATION CLUB",
    description:
      "Suzuvchi muloqot mahoratini oshirish uchun amaliy mashg'ulotlar. Haftada 2 marotaba uchrashuvlar",
    duration: "1 oy",
    price: "400 000 UZS",
  },
  {
    title: "GRAMMAR COURSE",
    description:
      "Ingliz tili grammatikasini chuqurlashgan o'rganish. Barcha darajalar uchun maxsus dastur",
    duration: "2 oy",
    price: "500 000 UZS",
  },
];

export default function Services() {
  return (
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-360 px-6 sm:px-8">
        <h2 className="mb-10 text-center text-4xl font-bold text-(--brand-dark) md:mb-12 md:text-5xl lg:text-6xl">
          Xizmatlar
        </h2>

        <div className="space-y-6">
          {services.map((service) => (
            <article
              key={service.title}
              className="overflow-hidden rounded-4xl border border-(--brand-dark) bg-white"
            >
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between">
                <div className="flex-1 px-5 pb-5 pt-6 sm:px-6 sm:pb-6 sm:pt-7 lg:px-8 lg:pb-8 lg:pt-8">
                  <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
                    <div>
                      <h3 className="relative inline-block pr-1 text-2xl font-black uppercase tracking-tight text-(--brand-dark) sm:text-3xl lg:text-4xl">
                        {service.title}
                        <Image
                          src="/free-dec.svg"
                          alt=""
                          width={272}
                          height={23}
                          className="absolute left-0 top-full -mt-2 h-auto w-full"
                        />
                      </h3>
                    </div>

                    <p className="shrink-0 text-2xl font-black text-(--brand-dark) sm:text-3xl lg:text-4xl">
                      {service.price}
                    </p>
                  </div>

                  <p className="max-w-3xl text-base leading-relaxed text-(--brand-dark) md:text-lg">
                    {service.description}
                  </p>

                  <p className="mt-4 text-xl text-(--brand-dark) md:text-2xl">
                    Daraja davomiyligi:{" "}
                    <span className="font-bold">{service.duration}</span>
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
                    <button
                      type="button"
                      aria-label={`${service.title} kursi haqida batafsil`}
                      className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-(--brand-red) text-white transition-colors hover:bg-red-600"
                    >
                      <svg
                        className="h-7 w-7"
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
                    </button>

                    <button
                      type="button"
                      className="rounded-full bg-(--brand-red) px-8 py-4 text-xl font-semibold text-white transition-colors hover:bg-red-600"
                    >
                      Birinchi darsga yozilish
                    </button>
                  </div>
                </div>

                <div className="relative mx-auto h-52 w-full max-w-[320px] sm:h-64 lg:mr-5 lg:h-62.5 lg:w-[28%] lg:max-w-none">
                  <Image
                    src={resolveServiceImage(service.image)}
                    alt={`${service.title} illustration`}
                    fill
                    className="origin-bottom object-contain object-bottom scale-[1.2]"
                    sizes="(min-width: 1024px) 30vw, 85vw"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
