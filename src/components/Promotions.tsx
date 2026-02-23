const promotions = [
  {
    title: "F Coin Cashbacks",
    description:
      "About F coin cashback About F coin cashback About F coin cashback About F coin cashback",
    photoBg: "bg-[#f1f5f9]", // Placeholder gray
  },
  {
    title: "F Coin Cashbacks",
    description:
      "About F coin cashback About F coin cashback About F coin cashback About F coin cashback",
    photoBg: "bg-[#f1f5f9]",
  },
  {
    title: "F Coin Cashbacks",
    description:
      "About F coin cashback About F coin cashback About F coin cashback About F coin cashback",
    photoBg: "bg-[#f1f5f9]",
  },
];

export default function Promotions() {
  return (
    <section
      className="py-20 -mt-10"
      style={{
        background:
          "linear-gradient(to bottom, #FFFFFF 0%, #FFE6EB 16%, #FFE6EB 100%)",
      }}
    >
      {" "}
      {/* Soft pink background from image */}
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold text-[#011627] mb-6">
            Aksiyalar:
          </h2>
          <p className="text-[#011627] text-lg max-w-2xl mx-auto leading-tight opacity-90">
            Cashbacklarni qanday olish mumkin shular haqida qisqa ma&apos;lumot!
            Va yana ma&apos;lumot! Cashbacklarni qanday olish mumkin shular
            haqida qisqa ma&apos;lumot!
          </p>
        </div>

        {/* Grid */}
        <div className="flex flex-wrap justify-center gap-15">
          {promotions.map((promo, index) => (
            <PromotionCard key={index} {...promo} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface PromotionCardProps {
  title: string;
  description: string;
  photoBg: string;
}

function PromotionCard({ title, description, photoBg }: PromotionCardProps) {
  return (
    <div className="bg-white rounded-[1000px] w-75 pt-10 pb-20 px-10 flex flex-col items-center">
      {/* Photo Circle */}
      <div
        className={`w-60 h-60 rounded-full ${photoBg} mb-10 flex items-center justify-center relative overflow-hidden`}
      >
        <span className="text-(--brand-red) text-2xl font-bold">Photo</span>
        {/* <Image src="/your-image.jpg" fill className="object-cover" alt={title} /> */}
      </div>

      {/* Text Content */}
      <div className="text-center">
        <h3 className="text-2xl font-bold text-(--brand-red) mb-4 leading-tight">
          {title}
        </h3>
        <p className="text-[#011627] text-base leading-relaxed font-medium">
          {description}
        </p>
      </div>
    </div>
  );
}
