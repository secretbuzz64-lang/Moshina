  import React, { useState, useEffect, useMemo } from 'react';

const INITIAL_CARS = [
  {
    id: 'malibu-2',
    name: 'Chevrolet Malibu 2',
    category: 'Biznes',
    price: 55,
    year: 2023,
    transmission: 'Avtomat',
    fuel: 'Benzin',
    power: '250 ot kuchi',
    drive: 'Oldi g‘ildirak (FWD)',
    seats: 5,
    winterTires: true,
    silhouette: 'sedan',
    description: 'Shahar va uzoq qishki safarlar uchun qulay, tejamkor va ishonchli biznes-klass sedan.',
  },
  {
    id: 'bmw-m5',
    name: 'BMW M5 Competition',
    category: 'Sport',
    price: 140,
    year: 2024,
    transmission: 'Avtomat',
    fuel: 'Benzin',
    power: '625 ot kuchi',
    drive: 'To‘liq (M xDrive)',
    seats: 5,
    winterTires: true,
    silhouette: 'sport',
    description: 'Qishki yo‘llarda ham yuqori boshqaruvchanlik va dinamikani ta’minlovchi xDrive tizimli sport sedan.',
  },
  {
    id: 'g63-amg',
    name: 'Mercedes-Benz G63 AMG',
    category: 'SUV',
    price: 220,
    year: 2024,
    transmission: 'Avtomat',
    fuel: 'Benzin',
    power: '585 ot kuchi',
    drive: 'To‘liq (4MATIC)',
    seats: 5,
    winterTires: true,
    silhouette: 'suv',
    description: 'Tog‘ va qorli yo‘llar uchun mo‘ljallangan afsonaviy premium yo‘ltanlamas.',
  },
  {
    id: 'hyundai-sonata',
    name: 'Hyundai Sonata',
    category: 'Komfort',
    price: 48,
    year: 2023,
    transmission: 'Avtomat',
    fuel: 'Benzin',
    power: '191 ot kuchi',
    drive: 'Oldi g‘ildirak (FWD)',
    seats: 5,
    winterTires: true,
    silhouette: 'sedan',
    description: 'Kundalik harakat va oilaviy sayohatlar uchun yumshoq yurishga ega zamonaviy sedan.',
  },
  {
    id: 'kia-k5',
    name: 'Kia K5',
    category: 'Komfort',
    price: 52,
    year: 2024,
    transmission: 'Avtomat',
    fuel: 'Benzin',
    power: '194 ot kuchi',
    drive: 'Oldi g‘ildirak (FWD)',
    seats: 5,
    winterTires: true,
    silhouette: 'sedan',
    description: 'Zamonaviy dizayn, keng salon va isitiladigan o‘rindiqlar bilan jihozlangan komfort avtomobil.',
  },
  {
    id: 'zeekr-001',
    name: 'Zeekr 001',
    category: 'Elektro',
    price: 110,
    year: 2024,
    transmission: 'Avtomat',
    fuel: 'Elektro',
    power: '544 ot kuchi',
    drive: 'To‘liq (AWD)',
    seats: 5,
    winterTires: true,
    silhouette: 'sport',
    description: 'Batareyani qishki isitish tizimi va pnevmo-podveskaga ega yuqori texnologiyali elektromobil.',
  },
  {
    id: 'byd-han',
    name: 'BYD Han EV',
    category: 'Elektro',
    price: 85,
    year: 2024,
    transmission: 'Avtomat',
    fuel: 'Elektro',
    power: '517 ot kuchi',
    drive: 'To‘liq (AWD)',
    seats: 5,
    winterTires: true,
    silhouette: 'sedan',
    description: 'Uzoq masofa zaxirasi va sokin yurishi bilan ajralib turadigan zamonaviy elektro-sedan.',
  },
  {
    id: 'lc-300',
    name: 'Toyota Land Cruiser 300',
    category: 'SUV',
    price: 185,
    year: 2024,
    transmission: 'Avtomat',
    fuel: 'Benzin',
    power: '415 ot kuchi',
    drive: 'To‘liq (4WD)',
    seats: 7,
    winterTires: true,
    silhouette: 'suv',
    description: 'Katta oila va tog‘li hududlarga qishki safarlar uchun eng ishonchli 7 o‘rinli yo‘ltanlamas.',
  },
  {
    id: 'porsche-panamera',
    name: 'Porsche Panamera',
    category: 'Sport',
    price: 195,
    year: 2024,
    transmission: 'Avtomat',
    fuel: 'Benzin',
    power: '470 ot kuchi',
    drive: 'To‘liq (AWD)',
    seats: 4,
    winterTires: true,
    silhouette: 'sport',
    description: 'Sport avtomobil dinamikasi va biznes-klass qulayligini birlashtirgan premium fastbek.',
  },
];

const DEFAULT_USERS = [
  { name: 'Admin', email: 'admin@avtoqish.uz', password: 'admin123', role: 'admin' },
  { name: 'Xaridor', email: 'user@avtoqish.uz', password: 'user123', role: 'customer' },
];

const CATEGORIES = ['Barchasi', 'Biznes', 'Sport', 'SUV', 'Komfort', 'Elektro'];

function readStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function CarSilhouette({ type }) {
  let bodyPath =
    'M32 68 L40 53 L72 48 L104 36 L168 36 L202 52 L226 57 L226 70 L198 73 A16 16 0 0 0 166 73 L94 73 A16 16 0 0 0 62 73 L36 72 Z';
  let winPath = 'M106 40 L164 40 L190 52 L82 52 Z';
  let wx1 = 78;
  let wx2 = 182;
  let wy = 73;

  if (type === 'suv') {
    bodyPath =
      'M36 68 L42 40 L52 34 L165 34 L218 52 L226 68 L216 74 L196 74 A16 16 0 0 0 164 74 L96 74 A16 16 0 0 0 64 74 L42 74 Z';
    winPath = 'M56 38 L156 38 L194 52 L54 52 Z';
    wx1 = 80;
    wx2 = 180;
    wy = 74;
  } else if (type === 'sport') {
    bodyPath =
      'M32 68 L44 50 L82 40 L152 36 L204 52 L228 60 L226 70 L198 73 A16 16 0 0 0 166 73 L94 73 A16 16 0 0 0 62 73 L36 72 Z';
    winPath = 'M84 44 L148 40 L186 53 L74 53 Z';
  }

  return (
    <svg viewBox="0 0 260 110" className="w-52 h-24 mx-auto" fill="none">
      <path
        d={bodyPath}
        fill="rgba(56,189,248,0.09)"
        stroke="#7dd3fc"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d={winPath} stroke="#38bdf8" strokeWidth="1.5" opacity="0.6" />
      <circle cx={wx1} cy={wy} r="14" fill="#0b1324" stroke="#bae6fd" strokeWidth="2.6" />
      <circle cx={wx1} cy={wy} r="5" stroke="#38bdf8" strokeWidth="1.5" opacity="0.7" />
      <circle cx={wx2} cy={wy} r="14" fill="#0b1324" stroke="#bae6fd" strokeWidth="2.6" />
      <circle cx={wx2} cy={wy} r="5" stroke="#38bdf8" strokeWidth="1.5" opacity="0.7" />
    </svg>
  );
}

function SnowOverlay({ enabled }) {
  const flakes = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 39) % 100}%`,
        size: 3 + (i % 4) * 1.5,
        duration: `${7 + (i % 7) * 1.6}s`,
        delay: `${-(i % 10) * 1.1}s`,
      })),
    []
  );

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      <style>{`
        @keyframes aqSnowfall {
          0% { transform: translateY(-10vh) translateX(0); opacity: 0; }
          10% { opacity: 0.75; }
          90% { opacity: 0.75; }
          100% { transform: translateY(105vh) translateX(24px); opacity: 0; }
        }
      `}</style>
      {flakes.map((f) => (
        <span
          key={f.id}
          className="fixed top-[-10px] rounded-full bg-slate-200/75"
          style={{
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            animation: `aqSnowfall ${f.duration} linear ${f.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

function AuthModal({ isOpen, onClose, onNavigate, onLogin }) {
  if (!isOpen) return null;

  const goPage = (path) => {
    onClose();
    onNavigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-2xl border border-slate-700/80 bg-[#0d1526] p-6 shadow-2xl space-y-5 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Yopish"
          className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center text-lg leading-none"
        >
          ×
        </button>
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-500/15 text-sky-300 border border-sky-500/30 mb-2">
            AvtoQish Akkaunt
          </span>
          <h2 className="text-xl font-extrabold text-white">Qayerga o‘tishni tanlang</h2>
          <p className="text-xs text-slate-400 mt-1">
            Alohida sahifaga o‘ting yoki tezkor demo akkaunt bilan kiring.
          </p>
        </div>
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => goPage('/register')}
            className="w-full py-3 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-sky-500/20"
          >
            Ro‘yxatdan o‘tish sahifasiga o‘tish →
          </button>
          <button
            type="button"
            onClick={() => goPage('/login')}
            className="w-full py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-sm transition-all"
          >
            Kirish sahifasiga o‘tish →
          </button>
        </div>
        <div className="border-t border-slate-800 pt-4 space-y-2.5">
          <div className="text-[11px] text-slate-400 text-center uppercase tracking-wider">Tezkor kirish</div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onLogin({ name: 'Admin', email: 'admin@avtoqish.uz', role: 'admin' });
                onNavigate('/admin');
              }}
              className="py-2.5 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/40 text-amber-300 text-xs font-semibold"
            >
              Admin (CRUD)
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onLogin({ name: 'Xaridor', email: 'user@avtoqish.uz', role: 'customer' });
                onNavigate('/');
              }}
              className="py-2.5 px-3 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/40 text-emerald-300 text-xs font-semibold"
            >
              Xaridor (Mijoz)
            </button>
          </div>
          <div className="text-[11px] text-slate-500 text-center">Admin: admin@avtoqish.uz / admin123</div>
        </div>
      </div>
    </div>
  );
}

function CatalogPage({ cars, compareIds, onToggleCompare, onNavigate }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Barchasi');

  const filtered = useMemo(
    () =>
      cars.filter(
        (c) =>
          (category === 'Barchasi' || c.category === category) &&
          c.name.toLowerCase().includes(search.trim().toLowerCase())
      ),
    [cars, search, category]
  );

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#101a2f] via-[#0d1526] to-[#0a101d] p-6 sm:p-8 shadow-2xl">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-sky-500/15 text-sky-300 border border-sky-500/25 mb-3">
          Qishki mavsum taklifi
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Qishki sayohatlar uchun ishonchli moshinalar
        </h1>
        <p className="mt-2.5 text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
          Moshinani tanlang, necha kunga kerakligini belgilang va narxni darhol hisoblang. Barcha ma'lumotlar
          brauzeringizda saqlanadi.
        </p>
      </section>

      <section className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Moshina nomi bo'yicha qidirish..."
          className="flex-1 rounded-xl bg-[#0c1322] border border-slate-800 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
        />
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                category === cat
                  ? 'bg-sky-500 text-slate-950 font-semibold shadow-md shadow-sky-500/20'
                  : 'bg-[#0c1322] text-slate-300 border border-slate-800 hover:border-slate-700 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0c1322] p-10 text-center">
          <p className="text-slate-300 font-medium">So‘rov bo‘yicha moshina topilmadi.</p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategory('Barchasi');
            }}
            className="mt-3 px-4 py-2 rounded-xl bg-sky-500/15 text-sky-300 border border-sky-500/30 text-sm"
          >
            Filtrlarni tozalash
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((car) => {
            const compared = compareIds.includes(car.id);
            return (
              <article
                key={car.id}
                className="rounded-2xl border border-slate-800/90 bg-[#0c1322]/95 overflow-hidden flex flex-col justify-between hover:border-sky-500/40 transition-all shadow-lg"
              >
                <div
                  onClick={() => onNavigate(`/car/${car.id}`)}
                  className="cursor-pointer bg-gradient-to-b from-[#131f38] to-[#0d1526] p-5 border-b border-slate-800/80"
                >
                  <span className="inline-block px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-900/80 text-slate-200 border border-slate-700/80 mb-3">
                    {car.category}
                  </span>
                  <div className="py-2">
                    <CarSilhouette type={car.silhouette} />
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/car/${car.id}`)}
                        className="text-left text-base sm:text-lg font-bold text-white hover:text-sky-300"
                      >
                        {car.name}
                      </button>
                      <div className="shrink-0 text-right">
                        <span className="text-lg font-extrabold text-sky-400">${car.price}</span>
                        <span className="text-xs text-slate-400">/kun</span>
                      </div>
                    </div>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
                      {car.year} yil • {car.transmission} • {car.fuel}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate(`/car/${car.id}`);
                      }}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition-all shadow-md shadow-sky-500/20"
                    >
                      Ijaraga olish
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleCompare(car.id);
                      }}
                      className={`py-2.5 px-4 rounded-xl text-sm font-medium border transition-all ${
                        compared
                          ? 'bg-sky-500/15 border-sky-500/60 text-sky-300'
                          : 'bg-slate-900/70 border-slate-700/90 text-slate-300 hover:border-slate-600 hover:text-white'
                      }`}
                    >
                      {compared ? 'Tanlandi' : 'Solishtirish'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
}

function CarDetailPage({ car, user, compareIds, onToggleCompare, onBookCar, onNavigate }) {
  const [days, setDays] = useState(3);
  const [withDriver, setWithDriver] = useState(false);
  const [fullInsurance, setFullInsurance] = useState(true);
  const [customerName, setCustomerName] = useState(user ? user.name : '');
  const [phone, setPhone] = useState('');

  if (!car) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-[#0c1322] p-8 text-center">
        <h2 className="text-xl font-bold text-white">Moshina topilmadi</h2>
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="mt-4 px-5 py-2.5 rounded-xl bg-sky-500 text-slate-950 font-semibold text-sm"
        >
          Katalogga qaytish
        </button>
      </div>
    );
  }

  const total = Math.round(
    (car.price * days + (withDriver ? 25 * days : 0) + (fullInsurance ? 10 * days : 0)) *
      (days >= 7 ? 0.9 : 1)
  );
  const compared = compareIds.includes(car.id);

  const handleSubmit = (e) => {
    e.preventDefault();
    onBookCar({
      id: `bk-${Date.now()}`,
      carId: car.id,
      carName: car.name,
      days,
      withDriver,
      fullInsurance,
      total,
      status: 'Tasdiqlangan',
      customerName: customerName.trim() || (user ? user.name : 'Mehmon'),
      phone: phone.trim() || '+998 90 000 00 00',
      createdAt: new Date().toLocaleDateString('uz-UZ'),
    });
    onNavigate('/bookings');
  };

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="text-sm text-slate-400 hover:text-sky-300"
      >
        ← Katalogga qaytish
      </button>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 rounded-2xl border border-slate-800 bg-[#0c1322] overflow-hidden">
          <div className="bg-gradient-to-b from-[#131f38] to-[#0d1526] p-8 border-b border-slate-800">
            <div className="flex items-center justify-between mb-4">
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-slate-900/80 text-sky-300 border border-slate-700">
                {car.category}
              </span>
              <button
                type="button"
                onClick={() => onToggleCompare(car.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium border ${
                  compared ? 'bg-sky-500/15 border-sky-500 text-sky-300' : 'border-slate-700 text-slate-300'
                }`}
              >
                {compared ? 'Solishtirishda tanlangan' : '+ Solishtirishga qo‘shish'}
              </button>
            </div>
            <div className="py-6">
              <CarSilhouette type={car.silhouette} />
            </div>
          </div>
          <div className="p-6 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h1 className="text-2xl font-extrabold text-white">{car.name}</h1>
              <div>
                <span className="text-2xl font-extrabold text-sky-400">${car.price}</span>
                <span className="text-sm text-slate-400">/kun</span>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{car.description}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              {[
                ['Yili', `${car.year} yil`],
                ['Uzatma', car.transmission],
                ['Yoqilg‘i', car.fuel],
                ['Quvvat', car.power],
                ['Tortish', car.drive],
                ['O‘rindiqlar', `${car.seats} ta`],
              ].map(([label, val]) => (
                <div key={label} className="rounded-xl bg-slate-900/70 border border-slate-800 p-3">
                  <div className="text-xs text-slate-400">{label}</div>
                  <div className="text-sm font-semibold text-white mt-0.5">{val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="lg:col-span-2 rounded-2xl border border-slate-800 bg-[#0c1322] p-6 space-y-5 h-fit"
        >
          <h2 className="text-lg font-bold text-white">Ijara kalkulyatori</h2>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-slate-300">Ijara muddati</span>
              <span className="font-bold text-sky-400">{days} kun</span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              value={days}
              onChange={(e) => setDays(Number(e.target.value))}
              className="w-full accent-sky-500"
            />
            {days >= 7 && (
              <p className="text-xs text-emerald-400 mt-1">7+ kun uchun 10% qishki chegirma qo‘llanildi!</p>
            )}
          </div>
          <div className="space-y-2.5">
            <label className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/50 p-3 cursor-pointer">
              <span className="text-sm text-slate-200">Shaxsiy haydovchi (+$25/kun)</span>
              <input
                type="checkbox"
                checked={withDriver}
                onChange={(e) => setWithDriver(e.target.checked)}
                className="w-4 h-4 accent-sky-500"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/50 p-3 cursor-pointer">
              <span className="text-sm text-slate-200">To‘liq KASKO sug‘urta (+$10/kun)</span>
              <input
                type="checkbox"
                checked={fullInsurance}
                onChange={(e) => setFullInsurance(e.target.checked)}
                className="w-4 h-4 accent-sky-500"
              />
            </label>
          </div>
          <div className="space-y-3">
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Ismingiz"
              className="w-full rounded-xl bg-slate-900/80 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
            />
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Telefon raqamingiz (+998...)"
              className="w-full rounded-xl bg-slate-900/80 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
            />
          </div>
          <div className="border-t border-slate-800 pt-4 flex items-baseline justify-between">
            <span className="text-sm text-slate-400">Jami to‘lov:</span>
            <span className="text-2xl font-extrabold text-sky-400">${total}</span>
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm"
          >
            Buyurtmani tasdiqlash
          </button>
        </form>
      </div>
    </div>
  );
}

function ComparePage({ cars, compareIds, onToggleCompare, onClearCompare, onNavigate }) {
  const selected = cars.filter((c) => compareIds.includes(c.id));
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Moshinalarni solishtirish</h1>
          <p className="text-sm text-slate-400 mt-1">
            Tanlangan avtomobillarning texnik ko‘rsatkichlari va narxlarini yonma-yon ko‘ring.
          </p>
        </div>
        {selected.length > 0 && (
          <button
            type="button"
            onClick={onClearCompare}
            className="px-4 py-2 rounded-xl border border-slate-700 text-sm text-slate-300 hover:text-white hover:bg-slate-800"
          >
            Ro‘yxatni tozalash
          </button>
        )}
      </div>
      {selected.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0c1322] p-10 text-center space-y-3">
          <p className="text-slate-300">Solishtirish uchun hali moshina tanlanmagan.</p>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="px-5 py-2.5 rounded-xl bg-sky-500 text-slate-950 font-semibold text-sm"
          >
            Katalogdan tanlash
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-[#0c1322]">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-800 bg-[#10192d]">
                <th className="p-4 text-xs uppercase tracking-wider text-slate-400 w-44">Ko‘rsatkich</th>
                {selected.map((car) => (
                  <th key={car.id} className="p-4 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onNavigate(`/car/${car.id}`)}
                        className="font-bold text-white hover:text-sky-300 text-left"
                      >
                        {car.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleCompare(car.id)}
                        className="text-xs text-slate-400 hover:text-rose-400"
                      >
                        O‘chirish
                      </button>
                    </div>
                    <div className="text-xs text-sky-400 mt-1">{car.category}</div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-sm">
              {[
                ['Kunlik narx', (c) => `$${c.price}/kun`],
                ['Ishlab chiqarilgan yili', (c) => `${c.year} yil`],
                ['Uzatma qutisi', (c) => c.transmission],
                ['Yoqilg‘i turi', (c) => c.fuel],
                ['Dvigatel quvvati', (c) => c.power],
                ['Tortish tizimi', (c) => c.drive],
                ['Qishki shinalar', (c) => (c.winterTires ? 'Mavjud' : 'Yo‘q')],
              ].map(([label, fn]) => (
                <tr key={label} className="hover:bg-slate-900/40">
                  <td className="p-4 text-slate-400 font-medium">{label}</td>
                  {selected.map((c) => (
                    <td key={c.id} className="p-4 text-slate-200 font-semibold">
                      {fn(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function BookingsPage({ bookings, onDeleteBooking, onNavigate }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Mening ijaralarim</h1>
        <p className="text-sm text-slate-400 mt-1">
          Brauzeringizda saqlangan faol va yakunlangan buyurtmalar.
        </p>
      </div>
      {bookings.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0c1322] p-10 text-center space-y-3">
          <p className="text-slate-300">Hozircha faol ijara buyurtmalari yo‘q.</p>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="px-5 py-2.5 rounded-xl bg-sky-500 text-slate-950 font-semibold text-sm"
          >
            Moshina tanlash
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {bookings.map((bk) => (
            <div
              key={bk.id}
              className="rounded-2xl border border-slate-800 bg-[#0c1322] p-5 flex flex-col justify-between gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 mb-2">
                    {bk.status || 'Tasdiqlangan'}
                  </span>
                  <h3 className="text-lg font-bold text-white">{bk.carName}</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {bk.days} kun • {bk.createdAt} • {bk.customerName}
                  </p>
                </div>
                <div className="text-xl font-extrabold text-sky-400">${bk.total}</div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs text-slate-400">
                <span>
                  {bk.withDriver ? 'Haydovchi bilan' : 'Haydovchisiz'} •{' '}
                  {bk.fullInsurance ? 'To‘liq sug‘urta' : 'Oddiy sug‘urta'}
                </span>
                <button
                  type="button"
                  onClick={() => onDeleteBooking(bk.id)}
                  className="text-rose-400 hover:text-rose-300 font-medium"
                >
                  Bekor qilish
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AdminPage({
  user,
  cars,
  bookings,
  onCreateCar,
  onUpdateCar,
  onDeleteCar,
  onUpdateBookingStatus,
  onDeleteBooking,
  onNavigate,
}) {
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    name: '',
    category: 'Biznes',
    price: 75,
    year: 2024,
    transmission: 'Avtomat',
    fuel: 'Benzin',
    power: '250 ot kuchi',
    silhouette: 'sedan',
    description: '',
  });

  if (!user || user.role !== 'admin') {
    return (
      <div className="max-w-lg mx-auto rounded-2xl border border-rose-500/30 bg-[#0c1322] p-8 text-center space-y-4">
        <h1 className="text-xl font-bold text-white">Faqat admin uchun ruxsat berilgan</h1>
        <p className="text-sm text-slate-400">
          Admin panelga kirish uchun admin akkauntiga (admin@avtoqish.uz / admin123) kiring.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('/login')}
          className="px-5 py-2.5 rounded-xl bg-sky-500 text-slate-950 font-semibold text-sm"
        >
          Kirish sahifasiga o‘tish
        </button>
      </div>
    );
  }

  const resetForm = () => {
    setEditingId(null);
    setForm({
      name: '',
      category: 'Biznes',
      price: 75,
      year: 2024,
      transmission: 'Avtomat',
      fuel: 'Benzin',
      power: '250 ot kuchi',
      silhouette: 'sedan',
      description: '',
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    const payload = {
      ...form,
      name: form.name.trim(),
      price: Number(form.price) || 50,
      year: Number(form.year) || 2024,
      drive: 'To‘liq (AWD)',
      seats: 5,
      winterTires: true,
      description: form.description.trim() || `${form.name.trim()} — qishki safarlar uchun tayyor.`,
    };
    if (editingId) {
      onUpdateCar(editingId, payload);
    } else {
      onCreateCar({ ...payload, id: `car-${Date.now()}` });
    }
    resetForm();
  };

  const revenue = bookings.reduce((s, b) => s + (Number(b.total) || 0), 0);
  const filteredCars = cars.filter((c) => c.name.toLowerCase().includes(search.trim().toLowerCase()));

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Admin panel — CRUD boshqaruvi</h1>
          <p className="text-sm text-slate-400 mt-1">
            Moshinalar qo‘shish, tahrirlash, o‘chirish va buyurtmalarni boshqarish.
          </p>
        </div>
        <span className="px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-semibold">
          Admin: {user.email}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-slate-800 bg-[#0c1322] p-5">
          <div className="text-xs text-slate-400">Jami moshinalar</div>
          <div className="text-2xl font-extrabold mt-1 text-sky-400">{cars.length} ta</div>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-[#0c1322] p-5">
          <div className="text-xs text-slate-400">Jami buyurtmalar</div>
          <div className="text-2xl font-extrabold mt-1 text-emerald-400">{bookings.length} ta</div>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-[#0c1322] p-5">
          <div className="text-xs text-slate-400">Umumiy tushum</div>
          <div className="text-2xl font-extrabold mt-1 text-amber-400">${revenue}</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-800 bg-[#0c1322] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">
            {editingId ? 'Moshinani tahrirlash (Update)' : 'Yangi moshina qo‘shish (Create)'}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-slate-400 hover:text-white px-3 py-1 rounded-lg border border-slate-700"
            >
              Bekor qilish
            </button>
          )}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Moshina nomi (masalan: Audi RS7)"
            className="rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
          />
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
          >
            {['Biznes', 'Sport', 'SUV', 'Komfort', 'Elektro'].map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
          <input
            type="number"
            min="1"
            required
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            placeholder="Narxi ($/kun)"
            className="rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
          />
          <input
            type="number"
            min="1990"
            max="2027"
            value={form.year}
            onChange={(e) => setForm({ ...form, year: e.target.value })}
            placeholder="Yili"
            className="rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
          />
          <select
            value={form.transmission}
            onChange={(e) => setForm({ ...form, transmission: e.target.value })}
            className="rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
          >
            <option value="Avtomat">Avtomat</option>
            <option value="Mexanika">Mexanika</option>
          </select>
          <select
            value={form.fuel}
            onChange={(e) => setForm({ ...form, fuel: e.target.value })}
            className="rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
          >
            <option value="Benzin">Benzin</option>
            <option value="Elektro">Elektro</option>
            <option value="Gibrid">Gibrid</option>
            <option value="Dizel">Dizel</option>
          </select>
          <input
            type="text"
            value={form.power}
            onChange={(e) => setForm({ ...form, power: e.target.value })}
            placeholder="Quvvat"
            className="rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
          />
          <select
            value={form.silhouette}
            onChange={(e) => setForm({ ...form, silhouette: e.target.value })}
            className="rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
          >
            <option value="sedan">Kuzov: Sedan</option>
            <option value="sport">Kuzov: Sport</option>
            <option value="suv">Kuzov: SUV</option>
          </select>
        </div>
        <input
          type="text"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Qisqacha tavsif..."
          className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
        />
        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm"
        >
          {editingId ? 'O‘zgarishlarni saqlash' : 'Moshina qo‘shish'}
        </button>
      </form>

      <div className="rounded-2xl border border-slate-800 bg-[#0c1322] overflow-hidden">
        <div className="p-5 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-white">Moshinalar ro‘yxati ({filteredCars.length})</h2>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Jadvaldan qidirish..."
            className="rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2 text-sm text-white"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-slate-800 bg-[#10192d] text-xs uppercase text-slate-400">
                <th className="p-4">Nomi</th>
                <th className="p-4">Kategoriya</th>
                <th className="p-4">Narx</th>
                <th className="p-4">Yil / Yoqilg‘i</th>
                <th className="p-4 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-sm">
              {filteredCars.map((car) => (
                <tr key={car.id} className="hover:bg-slate-900/40">
                  <td className="p-4 font-bold text-white">{car.name}</td>
                  <td className="p-4 text-sky-300">{car.category}</td>
                  <td className="p-4 font-semibold text-white">${car.price}/kun</td>
                  <td className="p-4 text-slate-400">
                    {car.year} • {car.fuel}
                  </td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(car.id);
                        setForm({
                          name: car.name,
                          category: car.category,
                          price: car.price,
                          year: car.year,
                          transmission: car.transmission,
                          fuel: car.fuel,
                          power: car.power,
                          silhouette: car.silhouette,
                          description: car.description || '',
                        });
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-3 py-1.5 rounded-lg bg-sky-500/15 text-sky-300 border border-sky-500/30 text-xs font-semibold"
                    >
                      Tahrirlash
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteCar(car.id)}
                      className="px-3 py-1.5 rounded-lg bg-rose-500/15 text-rose-300 border border-rose-500/30 text-xs font-semibold"
                    >
                      O‘chirish
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0c1322] overflow-hidden">
        <div className="p-5 border-b border-slate-800">
          <h2 className="text-lg font-bold text-white">Buyurtmalar boshqaruvi ({bookings.length})</h2>
        </div>
        {bookings.length === 0 ? (
          <div className="p-6 text-sm text-slate-400">Hozircha buyurtmalar mavjud emas.</div>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {bookings.map((bk) => (
              <div key={bk.id} className="p-4 flex flex-wrap items-center justify-between gap-3 text-sm">
                <div>
                  <div className="font-bold text-white">
                    {bk.carName} — ${bk.total}
                  </div>
                  <div className="text-xs text-slate-400">
                    {bk.customerName} ({bk.phone}) • {bk.days} kun • {bk.createdAt}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    value={bk.status || 'Tasdiqlangan'}
                    onChange={(e) => onUpdateBookingStatus(bk.id, e.target.value)}
                    className="rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1.5 text-xs text-white"
                  >
                    <option value="Tasdiqlangan">Tasdiqlangan</option>
                    <option value="Yakunlangan">Yakunlangan</option>
                    <option value="Bekor qilingan">Bekor qilingan</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => onDeleteBooking(bk.id)}
                    className="px-2.5 py-1.5 rounded-lg bg-rose-500/15 text-rose-300 text-xs font-semibold"
                  >
                    O‘chirish
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function LoginPage({ users, onLogin, onNavigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const clean = email.trim().toLowerCase();
    const found = users.find((u) => u.email.toLowerCase() === clean);
    if (clean === 'admin@avtoqish.uz') {
      if (password !== 'admin123') {
        setError('Admin paroli noto‘g‘ri (demo: admin123)');
        return;
      }
      onLogin({ name: 'Admin', email: clean, role: 'admin' });
      onNavigate('/admin');
      return;
    }
    if (found && found.password && found.password !== password) {
      setError('Parol noto‘g‘ri!');
      return;
    }
    const role = found ? found.role : 'customer';
    onLogin({ name: found ? found.name : clean.split('@')[0] || 'Xaridor', email: clean, role });
    onNavigate(role === 'admin' ? '/admin' : '/');
  };

  return (
    <div className="max-w-md mx-auto rounded-2xl border border-slate-800 bg-[#0c1322] p-6 sm:p-8 shadow-2xl space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-white">Tizimga kirish</h1>
        <p className="text-xs text-slate-400 mt-1">Mavjud akkauntingiz bilan kiring</p>
      </div>
      {error && (
        <div className="rounded-xl bg-rose-500/15 border border-rose-500/30 px-3.5 py-2.5 text-xs text-rose-300">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Elektron pochta"
          className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
        />
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Parol"
          className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
        />
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm"
        >
          Kirish
        </button>
      </form>
      <div className="text-center text-xs text-slate-400">
        Akkauntingiz yo‘qmi?{' '}
        <button
          type="button"
          onClick={() => onNavigate('/register')}
          className="text-sky-400 font-semibold underline"
        >
          Ro‘yxatdan o‘tish
        </button>
      </div>
      <div className="grid grid-cols-2 gap-2.5 border-t border-slate-800 pt-4">
        <button
          type="button"
          onClick={() => {
            onLogin({ name: 'Admin', email: 'admin@avtoqish.uz', role: 'admin' });
            onNavigate('/admin');
          }}
          className="py-2 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-semibold"
        >
          Admin (CRUD)
        </button>
        <button
          type="button"
          onClick={() => {
            onLogin({ name: 'Xaridor', email: 'user@avtoqish.uz', role: 'customer' });
            onNavigate('/');
          }}
          className="py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-semibold"
        >
          Xaridor (Mijoz)
        </button>
      </div>
    </div>
  );
}

function RegisterPage({ users, onRegister, onNavigate }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const clean = email.trim().toLowerCase();
    if (password.length < 4) {
      setError('Parol kamida 4 ta belgidan iborat bo‘lishi kerak.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Parollar bir-biriga mos kelmadi.');
      return;
    }
    if (users.some((u) => u.email.toLowerCase() === clean)) {
      setError('Bu email bilan akkaunt allaqachon mavjud.');
      return;
    }
    onRegister({ name: name.trim(), phone: phone.trim(), email: clean, password, role: 'customer' });
    onNavigate('/');
  };

  return (
    <div className="max-w-md mx-auto rounded-2xl border border-slate-800 bg-[#0c1322] p-6 sm:p-8 shadow-2xl space-y-5">
      <div>
        <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 mb-1">
          Yangi mijoz
        </span>
        <h1 className="text-2xl font-extrabold text-white">Ro‘yxatdan o‘tish</h1>
        <p className="text-xs text-slate-400 mt-1">Moshina ijaraga olish uchun yangi hisob yarating</p>
      </div>
      {error && (
        <div className="rounded-xl bg-rose-500/15 border border-rose-500/30 px-3.5 py-2.5 text-xs text-rose-300">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-3.5">
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ism va familiya"
          className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
        />
        <input
          type="tel"
          required
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Telefon raqami (+998...)"
          className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
        />
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Elektron pochta"
          className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
        />
        <input
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Parol (kamida 4 ta belgi)"
          className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
        />
        <input
          type="password"
          required
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Parolni tasdiqlang"
          className="w-full rounded-xl bg-slate-900 border border-slate-800 px-3.5 py-2.5 text-sm text-white"
        />
        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm"
        >
          Ro‘yxatdan o‘tish
        </button>
      </form>
      <div className="text-center text-xs text-slate-400">
        Allaqachon akkauntingiz bormi?{' '}
        <button
          type="button"
          onClick={() => onNavigate('/login')}
          className="text-sky-400 font-semibold underline"
        >
          Kirish sahifasiga o‘tish
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState('/');
  const [cars, setCars] = useState(() => readStorage('avtoqish_cars', INITIAL_CARS));
  const [users, setUsers] = useState(() => readStorage('avtoqish_users', DEFAULT_USERS));
  const [compareIds, setCompareIds] = useState(() => readStorage('avtoqish_compare', ['malibu-2']));
  const [bookings, setBookings] = useState(() => readStorage('avtoqish_bookings', []));
  const [user, setUser] = useState(() => readStorage('avtoqish_user', null));
  const [snowEnabled, setSnowEnabled] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => writeStorage('avtoqish_cars', cars), [cars]);
  useEffect(() => writeStorage('avtoqish_users', users), [users]);
  useEffect(() => writeStorage('avtoqish_compare', compareIds), [compareIds]);
  useEffect(() => writeStorage('avtoqish_bookings', bookings), [bookings]);
  useEffect(() => writeStorage('avtoqish_user', user), [user]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(t);
  }, [toast]);

  const navigate = (path) => {
    setRoute(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      const exists = prev.includes(id);
      setToast(exists ? 'Solishtirishdan olib tashlandi' : 'Solishtirishga qo‘shildi!');
      return exists ? prev.filter((x) => x !== id) : [...prev, id];
    });
  };

  const isAdmin = user?.role === 'admin';
  const navBtnCls = (active) =>
    active
      ? 'px-3.5 py-2 rounded-xl text-sm font-medium bg-slate-800/90 text-white border border-slate-700'
      : 'px-3.5 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60';

  const activeCar = route.startsWith('/car/') ? cars.find((c) => c.id === route.slice(5)) : null;

  return (
    <div
      className="min-h-screen text-slate-100"
      style={{ background: 'radial-gradient(circle at 50% 0%, #101b33 0%, #070b14 60%, #05080f 100%)' }}
    >
      <SnowOverlay enabled={snowEnabled} />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onNavigate={navigate}
        onLogin={(u) => {
          setUser(u);
          setToast(u.role === 'admin' ? 'Admin sifatida kirildi!' : 'Xaridor sifatida kirildi!');
        }}
      />

      {toast && (
        <div className="fixed top-20 right-5 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0e172a]/95 border border-emerald-500/40 shadow-2xl">
          <span className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400 text-xs font-bold">
            ✓
          </span>
          <span className="text-sm font-medium text-slate-100">{toast}</span>
        </div>
      )}

      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#080d18]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={() => navigate('/')} className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center font-extrabold text-white text-sm shadow-lg shadow-sky-500/25">
              AQ
            </div>
            <div>
              <div className="font-bold text-white leading-tight">AvtoQish</div>
              <div className="text-xs text-slate-400">Moshina ijarasi</div>
            </div>
          </button>

          <nav className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button type="button" onClick={() => navigate('/')} className={navBtnCls(route === '/')}>
              Katalog
            </button>
            <button
              type="button"
              onClick={() => navigate('/compare')}
              className={`${navBtnCls(route === '/compare')} flex items-center gap-2`}
            >
              <span>Solishtirish</span>
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-sky-500 text-slate-950 text-xs font-bold">
                {compareIds.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/bookings')}
              className={`${navBtnCls(route === '/bookings')} flex items-center gap-1.5`}
            >
              <span>Ijaralar</span>
              {bookings.length > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-semibold">
                  {bookings.length}
                </span>
              )}
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={() => navigate('/admin')}
                className="px-3.5 py-2 rounded-xl text-sm font-semibold text-amber-300 bg-amber-500/15 border border-amber-500/40 hover:bg-amber-500/25"
              >
                Admin panel
              </button>
            )}
            <button
              type="button"
              onClick={() => setSnowEnabled((v) => !v)}
              className="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-800/60 border border-slate-800"
            >
              Qor: {snowEnabled ? 'Yoqilgan' : "O'chirilgan"}
            </button>
            {user ? (
              <div className="flex items-center gap-2">
                <span className="px-3 py-2 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-sky-300 font-medium flex items-center gap-2">
                  <span>{user.name}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${
                      isAdmin
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-sky-500/20 text-sky-300 border border-sky-500/40'
                    }`}
                  >
                    {isAdmin ? 'Admin' : 'Xaridor'}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setUser(null);
                    setToast('Tizimdan chiqildi');
                    navigate('/');
                  }}
                  className="px-3 py-2 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
                >
                  Chiqish
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm shadow-lg shadow-sky-500/20"
              >
                Kirish / Ro'yxatdan o'tish
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 relative z-20">
        {route === '/' && (
          <CatalogPage
            cars={cars}
            compareIds={compareIds}
            onToggleCompare={toggleCompare}
            onNavigate={navigate}
          />
        )}
        {route.startsWith('/car/') && (
          <CarDetailPage
            car={activeCar}
            user={user}
            compareIds={compareIds}
            onToggleCompare={toggleCompare}
            onBookCar={(bk) => {
              setBookings((prev) => [bk, ...prev]);
              setToast('Buyurtma muvaffaqiyatli rasmiylashtirildi!');
            }}
            onNavigate={navigate}
          />
        )}
        {route === '/compare' && (
          <ComparePage
            cars={cars}
            compareIds={compareIds}
            onToggleCompare={toggleCompare}
            onClearCompare={() => {
              setCompareIds([]);
              setToast('Solishtirish ro‘yxati tozalandi');
            }}
            onNavigate={navigate}
          />
        )}
        {route === '/bookings' && (
          <BookingsPage
            bookings={bookings}
            onDeleteBooking={(id) => {
              setBookings((prev) => prev.filter((b) => b.id !== id));
              setToast('Buyurtma bekor qilindi');
            }}
            onNavigate={navigate}
          />
        )}
        {route === '/admin' && (
          <AdminPage
            user={user}
            cars={cars}
            bookings={bookings}
            onCreateCar={(c) => {
              setCars((prev) => [c, ...prev]);
              setToast('Yangi moshina qo‘shildi!');
            }}
            onUpdateCar={(id, upd) => {
              setCars((prev) => prev.map((c) => (c.id === id ? { ...c, ...upd } : c)));
              setToast('Moshina ma’lumotlari yangilandi!');
            }}
            onDeleteCar={(id) => {
              setCars((prev) => prev.filter((c) => c.id !== id));
              setCompareIds((prev) => prev.filter((x) => x !== id));
              setToast('Moshina o‘chirildi');
            }}
            onUpdateBookingStatus={(id, status) => {
              setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
              setToast('Buyurtma holati yangilandi');
            }}
            onDeleteBooking={(id) => {
              setBookings((prev) => prev.filter((b) => b.id !== id));
              setToast('Buyurtma o‘chirildi');
            }}
            onNavigate={navigate}
          />
        )}
        {route === '/login' && (
          <LoginPage
            users={users}
            onLogin={(u) => {
              setUser(u);
              setToast(u.role === 'admin' ? 'Admin sifatida kirildi!' : 'Muvaffaqiyatli kirildi!');
            }}
            onNavigate={navigate}
          />
        )}
        {route === '/register' && (
          <RegisterPage
            users={users}
            onRegister={(newUser) => {
              setUsers((prev) => [...prev, newUser]);
              setUser({ name: newUser.name, email: newUser.email, role: 'customer' });
              setToast('Ro‘yxatdan muvaffaqiyatli o‘tdingiz!');
            }}
            onNavigate={navigate}
          />
        )}
      </main>
    </div>
  );
}