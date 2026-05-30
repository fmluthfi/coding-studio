"use client";

import { useEffect, useRef, useState } from "react";

const portfolios = [
  {
    title: "Website SMA Negeri 1 Bandung",
    category: "Website Sekolah",
    description:
      "Website sekolah modern dengan fitur PPDB online, portal informasi, dan gallery kegiatan sekolah yang interaktif.",
    tags: ["Next.js", "Tailwind CSS", "PostgreSQL"],
    color: "from-blue-500 to-blue-600",
    icon: "🏫",
  },
  {
    title: "Dashboard UMKM Nusantara",
    category: "Dashboard UMKM",
    description:
      "Dashboard manajemen untuk UMKM dengan fitur POS, inventory, laporan keuangan, dan analitik penjualan real-time.",
    tags: ["React", "Node.js", "MongoDB"],
    color: "from-emerald-500 to-emerald-600",
    icon: "📊",
  },
  {
    title: "Landing Page Kopi Kenangan",
    category: "Landing Page Produk",
    description:
      "Landing page produk premium dengan desain modern, animasi smooth, dan optimasi konversi yang tinggi.",
    tags: ["Next.js", "Framer Motion", "Vercel"],
    color: "from-amber-500 to-orange-500",
    icon: "☕",
  },
  {
    title: "SIMPEG Dinas Pendidikan",
    category: "Sistem Administrasi Instansi",
    description:
      "Sistem informasi manajemen pegawai untuk instansi pemerintah dengan fitur absensi, cuti, dan penggajian.",
    tags: ["Laravel", "MySQL", "REST API"],
    color: "from-purple-500 to-purple-600",
    icon: "🏛️",
  },
];

export default function Portfolio() {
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
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-white via-slate-50/50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-2 mb-6">
            <span className="text-sm font-medium text-blue-700">
              Portfolio Kami
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Project yang Telah{" "}
            <span className="text-blue-600">Kami Kerjakan</span>
          </h2>
          <p className="text-lg text-slate-600">
            Beberapa contoh project yang telah kami selesaikan dengan hasil
            memuaskan dan feedback positif dari klien.
          </p>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {portfolios.map((project, index) => (
            <div
              key={project.title}
              className={`group bg-white rounded-2xl border border-slate-100 overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 hover:-translate-y-1 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Project Preview */}
              <div
                className={`bg-gradient-to-br ${project.color} p-8 relative overflow-hidden`}
              >
                {/* Decorative Shapes */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12" />

                <div className="relative z-10">
                  <div className="text-5xl mb-4">{project.icon}</div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      <span className="ml-2 text-white/70 text-xs font-mono">
                        preview.tsx
                      </span>
                    </div>
                    <div className="h-16 flex items-center justify-center">
                      <span className="text-white/90 text-sm font-medium">
                        {project.title}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg">
                    {project.category}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium bg-slate-50 text-slate-500 px-3 py-1.5 rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
