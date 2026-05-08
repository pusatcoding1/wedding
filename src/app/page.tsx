"use client";

import React, { useEffect } from "react";

export default function Home() {
  // --- BAGIAN KHUSUS SCROLL (DARI KODE RENTAL) ---
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);
  // ----------------------------------------------

  return (
    <main className="min-h-screen bg-[#faf8f5] text-[#7a524e] scroll-smooth">
      {/* --- NAVBAR STICKY --- */}
      <nav className="fixed top-0 w-full z-50 bg-[#faf8f5]/80 backdrop-blur-md border-b border-[#7a524e]/10">
        <div className="max-w-7xl mx-auto py-4 px-8 flex justify-between items-center">
          <h1 className="text-xl font-serif tracking-[0.3em] uppercase">
            Wedding
          </h1>
          <div className="flex gap-6 text-[10px] md:text-xs font-serif tracking-widest uppercase">
            <a href="#home" className="hover:opacity-60 transition font-serif">Home</a>
            <a href="#story" className="hover:opacity-60 transition font-serif">Story</a>
            <a href="#events" className="hover:opacity-60 transition font-serif">Events</a>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION (KEMBALI KE LAYOUT AWAL) --- */}
      <section id="home" className="min-h-screen flex items-center px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12 w-full pt-16">
          {/* FOTO DI SEBELAH KIRI */}
          <div className="w-full md:w-1/2">
            <div className="aspect-[4/5] overflow-hidden shadow-2xl rounded-t-full border-[10px] border-white max-h-[70vh] mx-auto">
              <img 
                src="/wedding1.jpg" 
                alt="Utama" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* TEKS DI SEBELAH KANAN */}
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className="text-7xl md:text-8xl font-cursive mb-2 leading-tight">
              Wedding
            </h2>
            <p className="font-serif text-xl md:text-2xl tracking-[0.2em] mb-6 uppercase">
              Ucok & Butet
            </p>
            <p className="font-serif text-sm md:text-base max-w-md mb-8 leading-loose opacity-80">
              "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan dari jenismu sendiri..."
            </p>
            <a 
              href="#events" 
              className="border border-[#7a524e] px-10 py-3 font-serif tracking-widest text-[10px] hover:bg-[#7a524e] hover:text-[#faf8f5] transition-all duration-500"
            >
              LIHAT DETAIL ACARA
            </a>
          </div>
        </div>
      </section>

      {/* --- STORY SECTION (3 FOTO) --- */}
      <section id="story" className="py-24 bg-[#f4ecd8]/40">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-6xl md:text-7xl font-cursive mb-12">Our Story</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="border-[8px] border-white shadow-lg transform -rotate-3 hover:rotate-0 transition-all duration-500">
              <img src="/wedding2.jpg" alt="Story 1" className="w-full h-72 object-cover" />
            </div>
            <div className="border-[8px] border-white shadow-xl z-10 scale-105 transition-all duration-500">
              <img src="/wedding3.jpg" alt="Story 2" className="w-full h-72 object-cover" />
            </div>
            <div className="border-[8px] border-white shadow-lg transform rotate-3 hover:rotate-0 transition-all duration-500">
              <img src="/wedding4.jpg" alt="Story 3" className="w-full h-72 object-cover" />
            </div>
          </div>

          <p className="font-serif leading-loose text-sm md:text-lg italic max-w-2xl mx-auto opacity-90 px-4">
            "Berawal dari pertemuan tak terduga, kami menemukan rumah satu sama lain. Kini, kami siap memulai babak baru dalam hidup kami."
          </p>
        </div>
      </section>

      {/* --- EVENTS SECTION --- */}
      <section id="events" className="py-24 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-6xl md:text-7xl font-cursive mb-16">Save The Date</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 border border-[#7a524e]/10">
            <h3 className="font-cursive text-4xl mb-4">Akad Nikah</h3>
            <p className="font-serif text-[11px] tracking-widest leading-relaxed uppercase">
              Sabtu, 24 Mei 2026<br/>
              08:00 WIB<br/><br/>
              Masjid Raya Al-Mashun<br/>
              Medan
            </p>
          </div>

          <div className="p-8 bg-[#7a524e] text-[#faf8f5] shadow-xl">
            <h3 className="font-cursive text-4xl mb-4">Resepsi</h3>
            <p className="font-serif text-[11px] tracking-widest leading-relaxed uppercase">
              Sabtu, 24 Mei 2026<br/>
              11:00 - 15:00 WIB<br/><br/>
              Gedung Serbaguna<br/>
              Medan
            </p>
          </div>

          <div className="p-8 border border-[#7a524e]/10">
            <h3 className="font-cursive text-4xl mb-4">Kehadiran</h3>
            <p className="font-serif text-xs mb-8">Konfirmasi kehadiran Anda melalui tombol di bawah ini.</p>
            <a 
              href="https://wa.me/6285766393692?text=Halo,%20saya%20ingin%20RSVP..." 
              className="inline-block border border-[#7a524e] px-8 py-3 font-serif text-[10px] tracking-widest hover:bg-[#7a524e] hover:text-white transition-all"
            >
              RSVP WHATSAPP
            </a>
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-[#7a524e]/10 text-center opacity-60">
        <p className="font-serif text-[10px] tracking-[0.5em] uppercase">Ucok & Butet • 2026</p>
      </footer>
    </main>
  );
}