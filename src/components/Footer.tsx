import Image from "next/image";

const navLinks = [
  "Bosh sahifa",
  "Biz haqimizda",
  "Ustozlar",
  "Ota-onalar uchun",
  "Xizmatlar",
  "Mijoz fikri",
  "Materiallar",
  "Vakansiyalar",
];

export default function Footer() {
  return (
    <footer className="bg-(--brand-red) py-10 md:py-16 rounded-t-[40px] md:rounded-t-[60px]">
      <div className="container mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-10 gap-8 md:gap-12">
          {/* Left Column - Logo & Contact */}
          <div className="space-y-6 md:col-span-3">
            {/* Logo */}
            <Image
              src="/logo.svg"
              alt="Founders School"
              width={200}
              height={48}
              className="h-14 md:h-16 lg:h-20 w-auto"
            />

            {/* Phone */}
            <div className="flex items-center gap-2 pt-0 sm:pt-10 text-white">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
              </svg>
              <span className="text-base font-medium md:text-lg">
                71 205-03-33 / 71 205-53-33
              </span>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {[
                {
                  name: "telegram",
                  icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z",
                },
                {
                  name: "instagram",
                  icon: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z",
                },
                {
                  name: "linkedin",
                  icon: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z",
                },
                {
                  name: "tiktok",
                  icon: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-.88-.07A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z",
                },
                {
                  name: "youtube",
                  icon: "M10 15l5.19-3L10 9v6m11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z",
                },
              ].map((social) => (
                <button
                  key={social.name}
                  type="button"
                  aria-label={`${social.name} sahifasiga o'tish`}
                  className="w-10 h-10 bg-white rounded-lg flex items-center justify-center hover:bg-white/90 transition-colors"
                >
                  <svg
                    className="w-5 h-5 text-(--brand-red)"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d={social.icon} />
                  </svg>
                </button>
              ))}
            </div>

            {/* CTA Button */}
            <button
              type="button"
              className="bg-white text-(--brand-red) px-6 py-3 rounded-full font-semibold text-base md:text-lg hover:bg-white/90 transition-colors"
            >
              Darajangizni aniqlang
            </button>
          </div>

          {/* Middle Column - Navigation */}
          <div className="md:col-span-2">
            <h3 className="text-white font-bold text-3xl mb-6">Aloqa uchun</h3>
            <nav className="space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="block text-white hover:text-white/90 transition-colors text-base"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Right Column - Map */}
          <div className="md:col-span-5">
            <div className="bg-[#00192dcc] rounded-3xl h-48 md:h-full min-h-50 flex items-center justify-center">
              <span className="text-white text-3xl font-medium">Karta</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
