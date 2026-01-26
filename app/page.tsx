"use client";

import Image from "next/image";
import { useState } from "react";
import { Camera, Instagram, Phone, Video, Sparkles, X, ChevronLeft, ChevronRight } from "lucide-react";

const photos = [
  "/A7402276.jpg",
  "/A7401194.jpg", 
  "/A7401945.jpg",
  "/A7402137.jpg",
  "/A7402176.jpg",
  "/A7307656.jpg",
  "/A7401150.jpg",
  "/A7401899.jpg",
];

export default function Home() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const photosLink = "https://adobe.ly/3Z1vlX7";
  const instagramLink = "https://www.instagram.com/goat_sidesoff?igsh=MXgweWZzdzdwcDRqYw%3D%3D&utm_source=qr";
  const whatsappLink = "https://wa.me/33624637237?text=Bonjour%2C%20je%20suis%20interesse%20par%20vos%20services%20pour%20mon%20evenement";

  return (
    <>
      <main className="min-h-screen bg-slate-950 text-slate-50">
        {/* HERO */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/A7402276.jpg"
              alt="Defile Defi Style"
              fill
              priority
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/60 to-slate-950" />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center px-6 py-20 max-w-4xl mx-auto">
            {/* Badge */}
            <div className="inline-block mb-6">
              <span className="px-5 py-2 text-sm font-semibold tracking-wider uppercase bg-white/10 backdrop-blur-md border border-white/20 rounded-full">
                Defile Defi'Style 2026
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 drop-shadow-2xl">
              Capturer l elegance <br />
              <span className="text-[#F4D03F]">Sublimer vos evenements</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-slate-200 mb-4 tracking-wide">
              Photographie - Video - Post-production
            </p>

            <p className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto mb-10">
              Nous immortalisons vos defiles, evenements et moments forts avec un rendu professionnel et artistique.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={photosLink}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 bg-[#F4D03F] text-slate-950 font-semibold rounded-2xl shadow-[0_16px_40px_rgba(244,208,63,0.4)] hover:shadow-[0_20px_50px_rgba(244,208,63,0.6)] hover:scale-105 transition-all flex items-center justify-center gap-2"
              >
                <Camera className="w-5 h-5" />
                Acceder aux photos du defile
              </a>
              <a
                href={instagramLink}
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 bg-transparent border-2 border-white/40 text-white font-semibold rounded-2xl hover:bg-white/10 hover:border-white/60 transition-all flex items-center justify-center gap-2"
              >
                <Instagram className="w-5 h-5" />
                Voir nos realisations
              </a>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-2">
              <div className="w-1.5 h-3 bg-white/60 rounded-full" />
            </div>
          </div>
        </section>

        {/* DEFI STYLE */}
        <section className="py-20 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Defile <span className="text-[#F4D03F]">Defi Style</span>
            </h2>
            <p className="text-slate-400 mb-10">
              Retour en images sur ce magnifique evenement.
            </p>

            <div className="text-slate-300 space-y-4 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
              <p>
                Nous avons eu le plaisir de couvrir le defile <strong className="text-white">Defi'Style</strong>, 
                un evenement mode ou creativite et elegance etaient au rendez-vous.
              </p>
              <p>
                De la captation a la post-production, chaque photo a ete soigneusement 
                retouchee pour mettre en valeur les creations et les mannequins.
              </p>
            </div>

            <a
              href={photosLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#F4D03F] text-slate-950 font-semibold rounded-xl hover:scale-105 transition-transform"
            >
              <Camera className="w-5 h-5" />
              Voir toutes les photos
            </a>
          </div>
        </section>

        {/* PHOTOS GRID */}
        <section className="py-20 px-6 bg-slate-900/50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Apercu des <span className="text-[#F4D03F]">photos</span>
              </h2>
              <p className="text-slate-400">
                Quelques cliches du defile Defi Style.
              </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {photos.map((photo, index) => (
                <div
                  key={index}
                  className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer group"
                  onClick={() => openLightbox(index)}
                >
                  <Image
                    src={photo}
                    alt={`Photo defile ${index + 1}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-white font-medium">
                      Voir
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center mt-12">
              <a
                href={photosLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#F4D03F] text-slate-950 font-semibold rounded-2xl shadow-[0_16px_40px_rgba(244,208,63,0.3)] hover:shadow-[0_20px_50px_rgba(244,208,63,0.5)] hover:scale-105 transition-all"
              >
                <Camera className="w-5 h-5" />
                Voir toutes les photos sur Adobe Lightroom
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Mes services <span className="text-[#F4D03F]">evenementiels</span>
              </h2>
              <p className="text-slate-400">
                Besoin d un photographe / videaste pour votre evenement ?
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {/* Photographie */}
              <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-[#F4D03F]/40 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-[#F4D03F]/10 flex items-center justify-center mb-5">
                  <Camera className="w-7 h-7 text-[#F4D03F]" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Photographie evenementielle</h3>
                <p className="text-slate-400 text-sm mb-4">
                  Defiles, soirees, lancements, mariages...
                </p>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li>• Photos HD professionnelles</li>
                  <li>• Retouches soignees</li>
                  <li>• Livraison rapide</li>
                  <li>• Galerie en ligne</li>
                </ul>
              </div>

              {/* Video */}
              <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-[#F4D03F]/40 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-[#F4D03F]/10 flex items-center justify-center mb-5">
                  <Video className="w-7 h-7 text-[#F4D03F]" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Video et aftermovie</h3>
                <p className="text-slate-400 text-sm mb-4">
                  Des souvenirs en mouvement.
                </p>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li>• Captation multi-angles</li>
                  <li>• Montage dynamique</li>
                  <li>• Format reseaux sociaux</li>
                  <li>• Aftermovie complet</li>
                </ul>
              </div>

              {/* Post-prod */}
              <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 hover:border-[#F4D03F]/40 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-[#F4D03F]/10 flex items-center justify-center mb-5">
                  <Sparkles className="w-7 h-7 text-[#F4D03F]" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Post-production</h3>
                <p className="text-slate-400 text-sm mb-4">
                  La touche finale qui fait la difference.
                </p>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li>• Color grading</li>
                  <li>• Retouches professionnelles</li>
                  <li>• Galerie privee</li>
                  <li>• Formats adaptes</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="py-20 px-6 bg-slate-900/50">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              <span className="text-[#F4D03F]">Contact</span>
            </h2>
            <p className="text-slate-400 mb-10">
              Envie de travailler ensemble sur votre prochain evenement ?
            </p>

            {/* Contact Links */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <a
                href={instagramLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:scale-105 transition-transform"
              >
                <Instagram className="w-5 h-5" />
                @goat_sidesoff
              </a>
              <a
                href={instagramLink}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-green-600 text-white font-semibold hover:scale-105 transition-transform"
              >
                <Instagram className="w-5 h-5" />
                +33 6 24 63 72 37
              </a>
            </div>

            <p className="text-slate-500 text-sm">
              Disponible sur Lyon et alentours - Deplacement possible
            </p>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="py-8 px-6 border-t border-slate-800">
          <p className="text-center text-slate-500 text-sm">
            2026 GOAT SIDE - Tous droits reserves
          </p>
        </footer>
      </main>

      {/* LIGHTBOX */}
      {lightboxOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close button */}
          <button
            className="absolute top-6 right-6 p-2 text-white/70 hover:text-white transition-colors"
            onClick={closeLightbox}
          >
            <X className="w-8 h-8" />
          </button>

          {/* Prev button */}
          <button
            className="absolute left-4 md:left-8 p-3 text-white/70 hover:text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
          >
            <ChevronLeft className="w-10 h-10" />
          </button>

          {/* Image */}
          <div 
            className="relative w-full h-full max-w-5xl max-h-[90vh] mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={photos[currentIndex]}
              alt={`Photo ${currentIndex + 1}`}
              fill
              className="object-contain"
            />
          </div>

          {/* Next button */}
          <button
            className="absolute right-4 md:right-8 p-3 text-white/70 hover:text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
          >
            <ChevronRight className="w-10 h-10" />
          </button>

          {/* Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-sm">
            {currentIndex + 1} / {photos.length}
          </div>
        </div>
      )}
    </>
  );
}
