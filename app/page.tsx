import Image from "next/image";
import { Camera, Instagram, Phone, Heart, GraduationCap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl">
        {/* Carte principale */}
        <div className="rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-950 via-slate-950 to-black shadow-[0_20px_60px_rgba(0,0,0,0.7)] overflow-hidden">
          {/* Barre gold en haut */}
          <div className="h-1.5 w-full bg-gradient-to-r from-transparent via-[#F4D03F] to-transparent" />

          <div className="px-6 py-7 md:px-8 md:py-9 space-y-7">
            {/* HEADER avec photo profil */}
            <header className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex justify-center md:block">
                <div className="relative w-24 h-24 md:w-28 md:h-28 rounded-full overflow-hidden border-2 border-[#F4D03F]/80 shadow-[0_0_30px_rgba(244,208,63,0.3)]">
                  <Image
                    src="/Goat.JPG" // mets ici le bon nom de fichier dans /public
                    alt="Portrait de Goat side"
                    fill
                    priority
                    sizes="112px"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="flex-1 space-y-3 text-center md:text-left">
                <div className="space-y-1">
                  <p className="text-[11px] tracking-[0.25em] uppercase text-slate-400">
                    Photographe • France & déplacements
                  </p>
                  <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
                    Goat side
                  </h1>
                </div>

                <div className="flex flex-wrap justify-center md:justify-start gap-2 text-[11px] uppercase tracking-wide text-slate-200">
                  <span className="border border-[#F4D03F]/50 rounded-full px-3 py-1 flex items-center gap-1.5 bg-black/40">
                    <Camera className="w-3 h-3" />
                    Photographe
                  </span>
                  <span className="border border-slate-700 rounded-full px-3 py-1 flex items-center gap-1.5">
                    <Heart className="w-3 h-3 text-[#F4D03F]" />
                    Mariages & Événements
                  </span>
                  <span className="border border-slate-700 rounded-full px-3 py-1 flex items-center gap-1.5">
                    <GraduationCap className="w-3 h-3" />
                    Formations photo
                  </span>
                </div>
              </div>
            </header>

            {/* INTRO */}
            <section className="space-y-3 text-sm md:text-[15px] leading-relaxed text-slate-200">
              <p>
                Photographe spécialisé en{" "}
                <span className="font-medium text-slate-50">
                  portraits, mariages et contenu créatif
                </span>
                . Je crée des images propres, ciné, avec une vraie ambiance, pour des
                personnes et des projets qui veulent un rendu pro et authentique.
              </p>
            </section>

            {/* BOUTONS PRINCIPAUX */}
            <section className="space-y-3">
              {/* Séance photo / projets */}
              <a
                href="https://wa.me/33624637237"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between w-full px-5 py-3.5 rounded-2xl bg-[#F4D03F] text-slate-950 font-medium shadow-[0_16px_40px_rgba(244,208,63,0.4)] hover:shadow-[0_18px_50px_rgba(244,208,63,0.6)] transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center rounded-full bg-black/10 p-1.5">
                    <Camera className="w-5 h-5" />
                  </span>
                  <div className="flex flex-col text-left">
                    <span>Réserve ta séance photo</span>
                    <span className="text-xs text-slate-800">
                      WhatsApp • 06 24 63 72 37
                    </span>
                  </div>
                </div>
                <span className="text-[11px] uppercase tracking-[0.18em] text-slate-900/70 group-hover:text-slate-900">
                  Écrire
                </span>
              </a>

              {/* Mariages & événements */}
              <a
                href="https://wa.me/33624637237"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between w-full px-5 py-3.5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-[#F4D03F]/60 hover:bg-slate-900 transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center rounded-full bg-slate-900 p-1.5 border border-slate-700">
                    <Heart className="w-5 h-5 text-[#F4D03F]" />
                  </span>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-medium">Mariages & événements</span>
                    <span className="text-xs text-slate-400">
                      Dis-moi la date, le lieu et le style d’images que tu veux
                    </span>
                  </div>
                </div>
                <span className="text-[11px] uppercase tracking-[0.18em] text-slate-500 group-hover:text-slate-200">
                  Brief
                </span>
              </a>

              {/* Formations photo */}
              <a
                href="https://wa.me/33624637237"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between w-full px-5 py-3.5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-[#F4D03F]/60 hover:bg-slate-900 transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center rounded-full bg-slate-900 p-1.5 border border-slate-700">
                    <GraduationCap className="w-5 h-5" />
                  </span>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-medium">Formations photo</span>
                    <span className="text-xs text-slate-400">
                      Coaching 1:1 ou petit groupe • prise de vue, lumière, composition…
                    </span>
                  </div>
                </div>
                <span className="text-[11px] uppercase tracking-[0.18em] text-slate-500 group-hover:text-slate-200">
                  Infos
                </span>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/goat_sidesoff?igsh=MXgweWZzdzdwcDRqYw%3D%3D&utm_source=qr"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between w-full px-5 py-3.5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-[#F4D03F]/60 hover:bg-slate-900 transition-all"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center justify-center rounded-full bg-slate-900 p-1.5 border border-slate-700">
                    <Instagram className="w-5 h-5" />
                  </span>
                  <div className="flex flex-col text-left">
                    <span className="text-sm font-medium">Instagram</span>
                    <span className="text-xs text-slate-400">
                      @goat_sidesoff • derniers shoots & projets
                    </span>
                  </div>
                </div>
                <span className="text-[11px] uppercase tracking-[0.18em] text-slate-500 group-hover:text-slate-200">
                  Voir
                </span>
              </a>
            </section>

            {/* LIGNE SÉPARATRICE */}
            <div className="pt-4 border-t border-slate-800" />

            {/* SECTIONS TEXTE */}
            <section className="space-y-4 text-sm md:text-[15px] leading-relaxed text-slate-200">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Ce que je fais
                  </p>
                  <p>
                    Portraits, photographie culinaire, street, mariages, événements, contenu réseaux sociaux, covers
                    et visuels pour artistes & marques.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Pour qui
                  </p>
                  <p>
                    Couples, artistes, créateurs de contenu, entrepreneurs, collectifs, et
                    toute personne qui veut des images propres avec une vraie ambiance.
                  </p>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                  Formations photo
                </p>
                <p>
                  Je forme aussi à la photographie : maîtrise de ton appareil, lumière
                  naturelle, cadrage, direction de modèle, workflow pour le contenu réseaux.
                  On adapte selon ton niveau et tes objectifs.
                </p>
              </div>
            </section>

            {/* FOOTER */}
            <footer className="pt-2">
              <p className="text-[11px] text-slate-500 text-center">
                Goat side • Photographie • WhatsApp : 06 24 63 72 37
              </p>
            </footer>
          </div>
        </div>
      </div>
    </main>
  );
}