import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  imageUrl: string;
  credentialUrl?: string;
}

const certificates: CertificateItem[] = [
  {
    id: 'cert-1',
    title: 'Penyerahan Aplikasi SPK Penilaian Kedisiplinan PKL (SMART)',
    issuer: 'PT Seven Inc',
    year: '2026',
    imageUrl: '/certificates/spk-seven-inc-2026.png'
  },
  {
    id: 'cert-2',
    title: 'Sosialisasi Kompetisi Ide Bisnis & Startup Pertamuda 2026',
    issuer: 'Inkubator Bisnis UBSI',
    year: '2026',
    imageUrl: '/certificates/pertamuda-2026.png'
  },
  {
    id: 'cert-3',
    title: 'Pemanfaatan Aplikasi Chat Bagi Wirausahawan Pemula',
    issuer: 'DTS – BLSDM Komdigi',
    year: '2026',
    imageUrl: '/certificates/microskill-chat-komdigi-2026.png'
  },
  {
    id: 'cert-4',
    title: 'Sekretaris 1 UKM Pecinta Alam (Periode 2025)',
    issuer: 'Universitas Bina Sarana Informatika',
    year: '2026',
    imageUrl: '/certificates/sekretaris-mapala-2025.png'
  },
  {
    id: 'cert-5',
    title: 'Pemasaran Digital Dengan Kecerdasan Buatan (AI)',
    issuer: 'DEA – BLSDM Komdigi',
    year: '2025',
    imageUrl: '/certificates/dea-ai-komdigi-2025.png'
  },
  {
    id: 'cert-6',
    title: 'Bendahara UKM Pecinta Alam (Periode 2024)',
    issuer: 'Universitas Bina Sarana Informatika',
    year: '2025',
    imageUrl: '/certificates/bendahara-mapala-2024.png'
  },
  {
    id: 'cert-7',
    title: 'Galang Dana Kemanusiaan Bencana Alam Sumatra',
    issuer: 'Ormawa UBSI Yogyakarta',
    year: '2025',
    imageUrl: '/certificates/dana-bantuan-sumatra-2025.jpeg'
  }
];

export const CertificateMarquee: React.FC = () => {
  // Gandakan 2 set (total 14 kartu) agar selalu penuh dari kiri ke kanan tanpa ruang kosong
  const loopItems = [...certificates, ...certificates];

  return (
    <div className="relative w-full py-3 sm:py-4 overflow-hidden select-none bg-gradient-to-b from-transparent via-[#f9ecd0]/40 to-[#fdf6db]/60">
      {/* Header label */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-12 mb-4 flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-xs font-mono font-black uppercase tracking-wider text-[#0f172a] bg-[#fde047] px-2.5 py-1 rounded-lg border-2 border-[#0f172a] shadow-[2px_2px_0px_#0f172a]">
          <Award className="w-3.5 h-3.5" />
          Sertifikat &amp; Lisensi
        </span>
      </div>

      {/* Wrapper dengan fade gradasi di sisi kiri dan kanan */}
      <div className="relative w-full">
        {/* Fade kiri */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-28 bg-gradient-to-r from-[#f7e8c4] via-[#f7e8c4]/70 to-transparent"
        />

        {/* Fade kanan */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-28 bg-gradient-to-l from-[#f7e8c4] via-[#f7e8c4]/70 to-transparent"
        />

        {/* Track marquee bergerak dari kiri ke kanan tanpa putus */}
        <div className="flex w-max group py-2">
          <motion.div
            className="flex gap-4 sm:gap-5 pr-4 sm:pr-5"
            animate={{ x: ['-50%', '0%'] }}
            transition={{
              repeat: Infinity,
              ease: 'linear',
              duration: 38 // Lebih santai karena ada 7 kartu
            }}
          >
            {loopItems.map((cert, idx) => (
              <div
                key={`${cert.id}-${idx}`}
                className="w-[260px] sm:w-[300px] shrink-0 rounded-2xl bg-gradient-to-b from-[#fffdf5] to-[#fdf6db] border-2 border-[#0f172a] shadow-[4px_4px_0px_#0f172a] p-3 flex flex-col gap-2.5 transition-transform duration-200 hover:-translate-y-1"
              >
                {/* Area Gambar Sertifikat */}
                <div className="w-full h-[150px] rounded-xl overflow-hidden border border-[#0f172a]/25 bg-gradient-to-br from-[#fff9d4] via-[#f9ecd0] to-[#f1e4c6] flex items-center justify-center">
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                </div>

                {/* Info Sertifikat */}
                <div className="flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold text-[#0284c7] bg-[#e0f2fe] px-2 py-0.5 rounded-md border border-[#0284c7]/40 truncate">
                      {cert.issuer}
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#8c6239] shrink-0">
                      {cert.year}
                    </span>
                  </div>

                  <h4 className="text-xs sm:text-sm font-black text-[#0f172a] leading-snug line-clamp-2">
                    {cert.title}
                  </h4>

                  {cert.credentialUrl && cert.credentialUrl !== '#' && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#0284c7] hover:underline w-fit"
                    >
                      Lihat Kredensial
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};