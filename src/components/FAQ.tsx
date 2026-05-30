"use client";

import { useEffect, useRef, useState } from "react";

const faqs = [
  {
    question: "Berapa lama proses pengerjaan?",
    answer:
      "Waktu pengerjaan bervariasi tergantung kompleksitas project. Untuk landing page biasanya 1-2 minggu, website company profile 2-3 minggu, dan sistem informasi custom bisa 1-3 bulan. Kami akan memberikan estimasi waktu yang jelas di awal project setelah analisis kebutuhan.",
  },
  {
    question: "Apakah bisa revisi?",
    answer:
      "Tentu! Kami memberikan kesempatan revisi untuk memastikan hasil sesuai harapan Anda. Setiap paket layanan kami sudah termasuk 2-3 kali revisi. Revisi tambahan bisa dibicarakan lebih lanjut sesuai kebutuhan.",
  },
  {
    question: "Apakah menerima proyek dari luar kota?",
    answer:
      "Ya, kami melayani klien dari seluruh Indonesia. Komunikasi dan koordinasi dilakukan secara online melalui WhatsApp, Zoom, Google Meet, atau tools kolaborasi lainnya. Kami sudah terbiasa bekerja remote dengan klien dari berbagai kota.",
  },
  {
    question: "Apakah menyediakan maintenance?",
    answer:
      "Ya, kami menyediakan layanan maintenance bulanan atau tahunan. Layanan ini mencakup update sistem, backup data, monitoring performa, perbaikan bug, dan minor update fitur. Kami juga menyediakan support teknis via WhatsApp.",
  },
  {
    question: "Berapa biaya pembuatan website?",
    answer:
      "Biaya bervariasi tergantung jenis dan kompleksitas website. Landing page mulai dari Rp 1,5 juta, website company profile mulai dari Rp 3 juta, dan sistem informasi custom mulai dari Rp 5 juta. Hubungi kami untuk mendapatkan penawaran yang sesuai kebutuhan Anda.",
  },
  {
    question: "Teknologi apa yang digunakan?",
    answer:
      "Kami menggunakan teknologi modern dan terkini seperti Next.js, React, Laravel, Node.js, Tailwind CSS, dan berbagai database seperti MySQL, PostgreSQL, dan MongoDB. Pemilihan tech stack disesuaikan dengan kebutuhan project Anda.",
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="faq"
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-white via-slate-50/50 to-white"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-medium text-blue-700">FAQ</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Pertanyaan yang{" "}
            <span className="text-blue-600">Sering Ditanyakan</span>
          </h2>
          <p className="text-lg text-slate-600">
            Temukan jawaban untuk pertanyaan umum seputar layanan Coding Studio
            Software House.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div
          className={`space-y-4 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl border transition-all duration-300 ${
                openIndex === index
                  ? "border-blue-200 shadow-lg shadow-blue-500/5"
                  : "border-slate-100 hover:border-slate-200"
              }`}
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span
                  className={`font-semibold pr-4 transition-colors duration-200 ${
                    openIndex === index ? "text-blue-600" : "text-slate-900"
                  }`}
                >
                  {faq.question}
                </span>
                <div
                  className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                    openIndex === index
                      ? "bg-blue-600 text-white rotate-180"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="px-6 pb-6">
                  <div className="w-12 h-0.5 bg-blue-100 mb-4" />
                  <p className="text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
