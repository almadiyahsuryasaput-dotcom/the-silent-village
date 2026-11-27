import {
  ArrowLeft,
  BookOpen,
  Heart,
  Layers,
  Users,
} from 'lucide-react';
import { BISINDO_ENTRIES } from '../game/bisindoData';
import { LEVELS, WARDROBE_ITEMS } from '../game/data';
import { soundEngine } from '../game/sound';

interface DeveloperScreenProps {
  onBack: () => void;
}

interface DeveloperMember {
  name: string;
  role: string;
  shirtColor: string;
  hijabOrHairColor: string;
  accentColor: string;
}

const DEVELOPER_TEAM: DeveloperMember[] = [
  {
    name: 'Almadiyah Surya Saputri',
    role: 'Pengembang Game',
    shirtColor: '#e86f9c',
    hijabOrHairColor: '#3a2619',
    accentColor: '#fde7ef',
  },
  {
    name: 'Ulliya Dewi Andriyani',
    role: 'Tim Pengembang Game',
    shirtColor: '#3f915c',
    hijabOrHairColor: '#2b1d14',
    accentColor: '#e7f5ec',
  },
  {
    name: 'Septia Nabilah Zain',
    role: 'Tim Pengembang Game',
    shirtColor: '#b85042',
    hijabOrHairColor: '#332218',
    accentColor: '#fceae7',
  },
];

function DeveloperPixelAvatar({ member }: { member: DeveloperMember }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className="w-10 h-10"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect width="16" height="16" fill={member.accentColor} />
      {/* Hair / Hijab frame */}
      <rect x="4" y="1" width="8" height="2" fill={member.hijabOrHairColor} />
      <rect x="3" y="2" width="10" height="3" fill={member.hijabOrHairColor} />
      <rect x="3" y="5" width="2" height="5" fill={member.hijabOrHairColor} />
      <rect x="11" y="5" width="2" height="5" fill={member.hijabOrHairColor} />
      {/* Face */}
      <rect x="5" y="4" width="6" height="5" fill="#efc196" />
      <rect x="6" y="5" width="1" height="2" fill="#24170f" />
      <rect x="9" y="5" width="1" height="2" fill="#24170f" />
      <rect x="7" y="8" width="2" height="1" fill="#9c513e" />
      {/* Outfit */}
      <rect x="3" y="10" width="10" height="6" fill={member.shirtColor} />
      <rect x="5" y="9" width="6" height="2" fill={member.hijabOrHairColor} />
      <rect x="7" y="11" width="2" height="5" fill="#fff9ec" opacity="0.45" />
    </svg>
  );
}

export function DeveloperScreen({ onBack }: DeveloperScreenProps) {
  return (
    <div className="relative z-10 w-full h-full flex flex-col p-4 md:p-8 overflow-y-auto custom-scroll">
      <div className="max-w-4xl w-full mx-auto flex flex-col gap-5 pb-8 my-auto">
        {/* Header */}
        <div className="pixel-box-tight p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onBack();
              }}
              className="pixel-btn-cream inline-flex items-center gap-2 px-4 py-2 text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 text-[#8f4a07]" />
              Kembali ke Menu
            </button>
            <div>
              <h1 className="font-display font-bold text-sm md:text-base text-[#24170f]">
                Pengembang Game
              </h1>
              <p className="text-xs font-semibold text-[#593f2b] mt-0.5">
                Tim pengembang The Silent Village
              </p>
            </div>
          </div>
        </div>

        {/* Highlight Banner */}
        <div className="pixel-box p-5 md:p-6 flex items-start gap-4">
          <div className="w-12 h-12 bg-[#f0b840] pixel-icon-frame text-[#24170f] flex items-center justify-center shrink-0">
            <Users className="w-6 h-6" />
          </div>
          <div className="space-y-1.5">
            <div className="text-xs font-bold text-[#8f4a07]">
              The Silent Village · Edisi Nusantara
            </div>
            <h2 className="font-display font-bold text-base md:text-lg text-[#24170f]">
              &ldquo;When the world is quiet, hands tell the story.&rdquo;
            </h2>
            <p className="text-xs md:text-sm text-[#4a3323] leading-relaxed font-medium max-w-2xl">
              Game ini dikembangkan untuk mengenalkan kekayaan budaya Nusantara sekaligus mengajak pemain belajar berkomunikasi menggunakan Bahasa Isyarat Indonesia (BISINDO).
            </p>
          </div>
        </div>

        {/* Team Members Grid (3 Creators) */}
        <div className="pixel-box p-5 space-y-4">
          <div className="border-b-2 border-[#c9b07e] pb-2">
            <h2 className="font-display font-bold text-sm md:text-base text-[#24170f]">
              Tim Pengembang
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DEVELOPER_TEAM.map((member, index) => (
              <div
                key={member.name}
                className="pixel-card p-4 flex flex-col items-center text-center gap-3"
              >
                <div className="w-14 h-14 pixel-icon-frame bg-[#f7ebd0] flex items-center justify-center">
                  <DeveloperPixelAvatar member={member} />
                </div>
                <div className="space-y-1">
                  <div className="text-[11px] font-bold text-[#8f4a07]">
                    Anggota {index + 1} · {member.role}
                  </div>
                  <h3 className="font-bold text-sm md:text-base text-[#24170f] leading-snug">
                    {member.name}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content Summary Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="pixel-box-tight p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-[#ead7ad] pixel-icon-frame text-[#8f4a07] flex items-center justify-center shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="font-mono-tabular font-bold text-base text-[#24170f]">
                {LEVELS.length} Wilayah
              </div>
              <div className="text-xs font-semibold text-[#593f2b]">
                Jawa, Minangkabau &amp; Bali
              </div>
            </div>
          </div>

          <div className="pixel-box-tight p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-[#ead7ad] pixel-icon-frame text-[#8f4a07] flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <div className="font-mono-tabular font-bold text-base text-[#24170f]">
                {BISINDO_ENTRIES.length} Kosakata
              </div>
              <div className="text-xs font-semibold text-[#593f2b]">
                Peragaan gerak tangan 3D BISINDO
              </div>
            </div>
          </div>

          <div className="pixel-box-tight p-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-[#ead7ad] pixel-icon-frame text-[#8f4a07] flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5" />
            </div>
            <div>
              <div className="font-mono-tabular font-bold text-base text-[#24170f]">
                {WARDROBE_ITEMS.length} Busana Adat
              </div>
              <div className="text-xs font-semibold text-[#593f2b]">
                Koleksi pakaian &amp; aksesori Alex
              </div>
            </div>
          </div>
        </div>

        {/* Footer Back CTA */}
        <div className="pixel-box-inner p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs font-semibold text-[#4a3323] leading-relaxed">
            Terima kasih kepada komunitas Tuli Indonesia, pelestari budaya daerah, dan seluruh pemain The Silent Village.
          </p>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onBack();
            }}
            className="pixel-btn-primary px-5 py-2.5 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
          >
            Kembali ke Menu Utama
          </button>
        </div>
      </div>
    </div>
  );
}
