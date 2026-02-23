import Image from "next/image";

interface Testimonial {
  name: string;
  role: string;
  text: string;
  avatar: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Ahmedov Bekzod",
    role: "IELTS Student",
    text: "Founders Schoolning IELTS kurslari juda samarali. 3 oy ichida 6.5 dan 7.5 gacha oshirdim. Ustozlar juda professional va tajribali.",
    avatar: "/avatars/avatar1.jpg",
  },
  {
    name: "Karimova Nilufar",
    role: "General English",
    text: "Ingliz tilini bu yerda o'rganish menga katta yordam berdi. Darslar juda qiziqarli va interaktiv. Endi erkin gaplasha olaman!",
    avatar: "/avatars/avatar2.jpg",
  },
  {
    name: "Yusupov Javohir",
    role: "Kids English Parent",
    text: "Farzandim 6 yoshidan beri bu yerda o'qiydi. 1 yil ichida juda yaxshi natijalar ko'rsatdi. Ustozlar bolalarga juda mehribon.",
    avatar: "/avatars/avatar3.jpg",
  },
  {
    name: "Rahimova Madina",
    role: "Business English",
    text: "Biznes ingliz tilini o'rganish uchun ajoyib markaz. Endi xorijiy hamkorlar bilan bemalol muloqot qila olaman. Tavsiya qilaman!",
    avatar: "/avatars/avatar4.jpg",
  },
  {
    name: "Toshmatov Sardor",
    role: "IELTS Student",
    text: "IELTS 8.0 ball oldim! Bu natija uchun Founders School jamoasiga katta rahmat. Maxsus strategiyalar va mashqlar juda foydali.",
    avatar: "/avatars/avatar5.jpg",
  },
  {
    name: "Nurmatova Zaynab",
    role: "Grammar Course",
    text: "Grammatikani chuqurlashgan o'rganish uchun ajoyib kurs. Endi grammatik xatolarsiz yozishim mumkin. Ustozlar juda sabirli.",
    avatar: "/avatars/avatar6.jpg",
  },
];

export default function Testimonials() {
  // Duplicate testimonials for seamless infinite scroll
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 mb-12">
        {/* Title with decoration */}
        <div className="text-center">
          <h2 className="relative inline-block text-4xl md:text-5xl lg:text-6xl font-bold text-(--brand-dark) mb-4">
            <span className="relative z-10">Mijoz fikri!</span>
            <div className="absolute -bottom-2 left-0 w-full">
              <Image
                src="/free-dec.svg"
                alt=""
                width={272}
                height={23}
                className="h-auto w-full"
              />
            </div>
          </h2>
          <p className="text-(--brand-dark) text-lg md:text-xl">
            text
          </p>
        </div>
      </div>

      {/* Carousel */}
      <div className="relative">
        <div className="flex gap-6 animate-scroll">
          {duplicatedTestimonials.map((testimonial, index) => (
            <div
              key={index}
              className="shrink-0 w-80 md:w-96 bg-white rounded-[40px] border border-(--brand-red) p-8 flex flex-col"
            >
              {/* Avatar */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-full bg-gray-200 overflow-hidden">
                  {/* Placeholder avatar */}
                  <div className="w-full h-full bg-linear-to-br from-red-100 to-red-200 flex items-center justify-center text-(--brand-red) font-bold text-xl">
                    {testimonial.name.charAt(0)}
                  </div>
                  {/* <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={56}
                    height={56}
                    className="w-full h-full object-cover"
                  /> */}
                </div>
                <div>
                  <h3 className="font-bold text-(--brand-dark)">
                    {testimonial.name}
                  </h3>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>

              {/* Testimonial Text */}
              <p className="text-(--brand-dark) text-base leading-relaxed flex-1">
                {testimonial.text}
              </p>

              {/* Rating Stars */}
              <div className="flex gap-1 mt-6">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-(--brand-red)"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
