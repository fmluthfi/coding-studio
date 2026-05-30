"use client";

import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    name: "Ahmad Rizky",
    role: "CEO, PT Maju Bersama",
    content:
      "Coding Studio benar-benar membantu bisnis kami go digital. Website company profile yang mereka buat sangat profesional dan loading-nya cepat. Tim mereka sangat responsif dan komunikatif selama proses pengerjaan.",
    rating: 5,
    avatar: "AR",
  },
  {
    name: "Siti Nurhaliza",
    role: "Kepala Sekolah, SMK Negeri 3",
    content:
      "Sistem informasi sekolah yang dibuat Coding Studio sangat memudahkan administrasi kami. Dari PPDB online hingga manajemen nilai siswa, semuanya terintegrasi dengan baik. Sangat recommended!",
    rating: 5,
    avatar: "SN",
  },
  {
    name: "Budi Santoso",
    role: "Owner, Warung Kopi Nusantara",
    content:
      "Sebagai pemilik UMKM, saya sangat terbantu dengan dashboard POS yang dibuat Coding Studio. Harganya terjangkau, fiturnya lengkap, dan after sales support-nya sangat baik. Terima kasih Coding Studio!",
    rating: 5,
    avatar: "BS",
  },
  {
    name: "Diana Putri",
    role: "Marketing Manager, Startup Fintech",
    content:
      "Landing page yang dibuat Coding Studio berhasil meningkatkan conversion rate kami hingga 40%. Desainnya modern, SEO-nya bagus, dan performanya sangat cepat. Pasti akan kerja sama lagi!",
    rating: 5,
    avatar: "DP",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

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
    <section id="testimoni" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-medium text-blue-700">
              Testimoni Klien
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Apa Kata{" "}
            <span className="text-blue-600">Klien Kami</span>?
          </h2>
          <p className="text-lg text-slate-600">
            Kepuasan klien adalah prioritas utama kami. Berikut testimoni dari
            beberapa klien yang telah bekerja sama dengan Coding Studio.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`bg-white rounded-2xl border border-slate-100 p-8 hover:shadow-xl hover:shadow-blue-500/5 hover:border-blue-100 transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-amber-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <p className="text-slate-600 leading-relaxed mb-6 italic">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-sm">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-slate-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-slate-500">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
