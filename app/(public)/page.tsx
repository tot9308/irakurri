"use client";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 text-center">
      <h1 className="text-4xl font-bold text-primary-600 mb-4">Irakurri</h1>
      <p className="text-lg text-neutral-600 mb-8 max-w-xl">
        Irakurketa-jarduerak 6-8 urteko haurrentzat, etxean lasai egiteko.
        Silabak eta hiztegia euskaraz, fonema bakoitza urratsez urrats.
      </p>
      <div className="flex gap-4">
        <button className="btn-primary" onClick={() => (window.location.href = "/invitado")}>
          Probatu gonbidatu gisa
        </button>
        <button className="btn-secondary" onClick={() => (window.location.href = "/login")}>
          Helduek saioa hasi
        </button>
      </div>
    </div>
  );
}
