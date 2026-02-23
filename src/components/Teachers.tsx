import Image from "next/image";

export default function Teachers() {
  const teachers = [
    {
      name: "MUHABBAT",
      surname: "TADJIBAEVA",
      ielts: "8.0",
      experience: "24 YIL",
      students: "300+ IELTS",
      image: "/teachers/teacher1.webp",
    },
    {
      name: "MAKHLIYO",
      surname: "AZIMOVA",
      ielts: "8.0",
      experience: "3+ YIL",
      students: "20+ IELTS",
      image: "/teachers/teacher2.webp",
    },
    {
      name: "MUHAMEDOV",
      surname: "ABDULLOH",
      ielts: "8.0",
      experience: "3+ YIL",
      students: "20+ IELTS",
      image: "/teachers/teacher3.webp",
    },
    {
      name: "RAHIMOVA",
      surname: "MADINA",
      specialty: "Webster MA TESOL",
      experience: "23+ YIL",
      students: "500+ IELTS",
      image: "/teachers/teacher4.webp",
    },
    {
      name: "RAHMATULLAEVA",
      surname: " GAVKHARSHODBEGIM",
      ielts: "8.0",
      experience: "4+ YIL",
      students: "300+ IELTS",
      image: "/teachers/teacher5.webp",
    },
    {
      name: "ABDUGAFFOR",
      surname: "SHUKUROV",
      ielts: "8.5",
      experience: "4+ YIL",
      students: "100+ IELTS",
      image: "/teachers/teacher6.webp",
    },
    {
      name: "ABDUMALIKOVA",
      surname: "PARIZODA",
      speciality: "TESOL",
      experience: "8+ YIL",
      students: "400+ IELTS",
      image: "/teachers/teacher7.webp",
    },
    {
      name: "ASLAMXON",
      surname: "JAMOLOV",
      ielts: "7.0",
      experience: "2+ YIL",
      students: "150+ IELTS",
      image: "/teachers/teacher8.webp",
    },
    {
      name: "ERKINOVA",
      surname: "MUBINA",
      ielts: "7.5",
      experience: "2+ YIL",
      students: "200+ IELTS",
      image: "/teachers/teacher9.webp",
    },
    {
      name: "SARVINOZ",
      surname: "ZIKRULLAYEVA",
      ielts: "7.5",
      experience: "3+ YIL",
      students: "250+ IELTS",
      image: "/teachers/teacher10.webp",
    },
    {
      name: "YUSUPOVA",
      surname: "LEYLA",
      specialty: "TESOL",
      experience: "8+ YIL",
      students: "500+ IELTS",
      image: "/teachers/teacher11.webp",
    },
  ];

  const splitIndex = Math.ceil(teachers.length / 2);
  const topRow = teachers.slice(0, splitIndex);
  const bottomRow = teachers.slice(splitIndex);

  const TeacherCard = ({ teacher }: { teacher: (typeof teachers)[number] }) => (
    <div className="relative shrink-0 w-md bg-white rounded-[60px] border border-(--brand-dark) p-8">
      {/* Arrow Icon - Top Left */}
      <div className="absolute top-8 left-8 w-14 h-14 bg-(--brand-dark) rounded-full flex items-center justify-center cursor-pointer hover:bg-[#2a2a3e] transition-colors">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth={2.5}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 17L17 7M17 7H7M17 7V17"
          />
        </svg>
      </div>

      {/* Profile Image - Top Right */}
      <div className="absolute top-12 right-6">
        <div className="w-36 h-36 rounded-full bg-[#ffc9c9] overflow-hidden">
          <Image
            src={teacher.image}
            alt={`${teacher.name} ${teacher.surname}`}
            width={144}
            height={144}
            sizes="(min-width: 768px) 144px, 36vw"
            quality={70}
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>

      {/* Teacher Info - Bottom Left */}
      <div className="mt-28 space-y-1">
        <h3 className="text-2xl font-extrabold text-(--brand-dark) uppercase leading-tight tracking-tight">
          {teacher.name}
        </h3>
        <h4 className="text-2xl font-extrabold text-(--brand-dark) uppercase leading-tight tracking-tight mb-4">
          {teacher.surname}
        </h4>

        {teacher.specialty && (
          <p className="text-sm  leading-relaxed">
            <span className=" text-black">CERTIFICATE:</span>{" "}
            <span className="font-bold text-(--brand-dark)">
              {teacher.specialty}
            </span>
          </p>
        )}

        {teacher.ielts && (
          <p className="text-sm  leading-relaxed">
            <span className="text-black">IELTS BALI:</span>{" "}
            <span className="font-bold text-(--brand-dark)">
              {teacher.ielts}
            </span>
          </p>
        )}

        <p className="text-sm  leading-relaxed">
          <span className="text-black">TAJRIBA:</span>{" "}
          <span className="font-bold text-(--brand-dark)">
            {teacher.experience}
          </span>
        </p>

        <p className="text-sm  leading-relaxed">
          <span className=" text-black">NATIJALARI:</span>{" "}
          <span className="font-bold text-(--brand-dark)">
            {teacher.students}
          </span>
        </p>
      </div>
    </div>
  );

  return (
    <section
      className="py-16 bg-white overflow-hidden"
      style={{ contentVisibility: "auto", containIntrinsicSize: "1200px" }}
    >
      <div className="container mx-auto px-4 mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-[#1a1a2e] text-center">
          Ustozlar:
        </h2>
      </div>

      <div className="space-y-6">
        {/* Top Row - Scrolling Left */}
        <div className="relative overflow-hidden">
          <div className="animate-teachers-scroll flex w-max">
            {[0, 1].map((copyIndex) => (
              <div key={`top-copy-${copyIndex}`} className="flex gap-6 pr-6">
                {topRow.map((teacher) => (
                  <TeacherCard
                    key={`top-${copyIndex}-${teacher.name}-${teacher.surname}`}
                    teacher={teacher}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row - Scrolling Right */}
        <div className="relative overflow-hidden">
          <div className="animate-teachers-scroll-reverse flex w-max">
            {[0, 1].map((copyIndex) => (
              <div key={`bottom-copy-${copyIndex}`} className="flex gap-6 pr-6">
                {bottomRow.map((teacher) => (
                  <TeacherCard
                    key={`bottom-${copyIndex}-${teacher.name}-${teacher.surname}`}
                    teacher={teacher}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
