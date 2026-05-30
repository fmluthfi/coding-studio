"use client";

import { useEffect, useRef, useState } from "react";

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="tentang" ref={sectionRef} className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Visual */}
          <div className={`relative transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-10 text-white space-y-6">
                <div className="w-16 h-16 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center">
                  <span className="text-3xl font-bold">&lt;/&gt;</span>
                </div>
                <h3 className="text-2xl font-bold">Coding Studio Software House</h3>
                <p className="text-blue-100 leading-relaxed">
                  Kami adalah tim developer berpengalaman yang berkomitmen menghadirkan solusi digital terbaik. Dengan pendekatan yang terstruktur dan modern, kami membantu bisnis Anda tumbuh di era digital.
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4">
                  {[
                    { number: "50+", text: "Project Selesai" },
                    { number: "30+", text: "Klien Aktif" },
                    { number: "99%", text: "Tingkat Kepuasan" },
                    { number: "24/7", text: "Support" },
                  ].map((item) => (
                    <div key={item.text} className="bg-white/10 backdrop-blur rounded-xl p-4">
                      <div className="text-2xl font-bold">{item.number}</div>
                      <div className="text-sm text-blue-200">{item.text}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute -top-4 -left-4 w-full h-full bg-blue-100 rounded-3xl -z-10" />
            </div>
          </div>

          {/* Right Content */}
          <div className={`space-y-6 transition-all duration-700 delay-200 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-2">
              <span className="text-sm font-medium text-blue-700">Tentang Kami</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Partner Digital yang <span className="text-blue-600">Dapat Diandalkan</span>
            </h2>

            <p className="text-slate-600 leading-relaxed text-lg">
              Coding Studio Software House hadir sebagai mitra transformasi digital untuk berbagai jenis bisnis dan instansi. Kami memahami bahwa setiap klien memiliki kebutuhan yang unik, sehingga kami selalu memberikan solusi yang personal dan tepat sasaran.
            </p>

            <div className="space-y-4 pt-2">
              {[
                {
                  title: "Visi Kami",
                  description: "Menjadi software house terdepan yang menghadirkan solusi digital berkualitas tinggi dan terjangkau untuk semua kalangan bisnis di Indonesia.",
                },
                {
                  title: "Fokus Layanan",
                  description: "Kami berfokus pada pembuatan website, aplikasi, dan sistem informasi yang profesional untuk UMKM, instansi pendidikan, pemerintah, hingga startup.",
                },
                {
                  title: "Target Klien",
                  description: "Mulai dari pelaku UMKM, sekolah & universitas, instansi pemerintah, perusahaan swasta, hingga startup yang ingin go digital.",
                },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 p-4 rounded-xl hover:bg-blue-50/50 transition-colors duration-300">
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-900">{item.title}</h4>
                    <p className="text-slate-600 text-sm mt-1">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
