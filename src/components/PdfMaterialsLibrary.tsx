"use client";

import { DownloadIcon } from "@/components/InlineIcons";
import { useState } from "react";

const levels = [
  "BEGINNER",
  "ELEMENTARY",
  "INTERMEDIATE",
  "UPPER-INTERMEDIATE",
  "ADVANCED",
];

const books = ["STUDENT BOOKS", "WORK BOOKS"];

const pdfRows = ["PDF Name", "PDF Name", "PDF Name", "PDF Name", "PDF Name"];

export default function PdfMaterialsLibrary() {
  const [selectedLevel, setSelectedLevel] = useState(levels[1]);
  const [selectedBook, setSelectedBook] = useState(books[0]);

  return (
    <section className="w-full bg-white px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-10 lg:pb-24">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-(--brand-dark) md:text-5xl lg:text-6xl">
            PDF Materiallar
          </h1>
          <p className="mt-3 text-base text-(--brand-dark) md:text-lg">
            Bepul va foydali materillar!
          </p>
        </div>

        <div className="mt-8 rounded-[24px] bg-(--brand-red) px-5 py-6 sm:px-7 sm:py-7 lg:px-10">
          <h2 className="text-center text-3xl font-bold text-white sm:text-4xl lg:text-6xl">
            Darajangizni tanlang!
          </h2>

          <div className="mt-5 flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {levels.map((level) => {
              const isActive = selectedLevel === level;

              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedLevel(level)}
                  className={`inline-flex h-10 items-center rounded-full px-5 text-sm font-bold transition-colors sm:h-11 sm:px-6 sm:text-2xl ${
                    isActive
                      ? "bg-(--brand-dark) text-white"
                      : "bg-white text-(--brand-dark)"
                  }`}
                >
                  {level}
                  <span className="ml-2">→</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-2.5 rounded-[22px] bg-(--brand-red) px-5 py-4 sm:px-7 sm:py-5 lg:px-10">
          <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
            {books.map((book) => {
              const isActive = selectedBook === book;

              return (
                <button
                  key={book}
                  type="button"
                  onClick={() => setSelectedBook(book)}
                  className={`inline-flex h-10 items-center rounded-full px-5 text-sm font-bold transition-colors sm:h-11 sm:px-6 sm:text-2xl ${
                    isActive
                      ? "bg-(--brand-dark) text-white"
                      : "bg-white text-(--brand-dark)"
                  }`}
                >
                  {book}
                  <span className="ml-2">→</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-7 space-y-2.5 sm:mt-8 sm:space-y-3">
          {pdfRows.map((name, index) => (
            <article
              key={`${name}-${index}`}
              className="flex items-center justify-between gap-4 rounded-[12px] bg-[#e8d8db] px-4 py-3 sm:px-5 sm:py-3.5"
            >
              <p className="text-lg font-semibold text-(--brand-dark) sm:text-[32px]">
                {name}
              </p>

              <button
                type="button"
                aria-label={`${name} yuklab olish`}
                className="grid h-7 w-7 place-items-center rounded-full bg-(--brand-dark) text-white"
              >
                <DownloadIcon className="h-3.5 w-3.5" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
