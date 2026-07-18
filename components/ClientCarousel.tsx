'use client';

const CLIENTS = [
  'Maharashtra State Electricity Board',
  'L&T Construction',
  'Tata Power',
  'MahaMetro',
  'CPWD',
  'MIDC',
  'Adani Power',
  'JSW Energy',
  'Reliance Infrastructure',
  'Bajaj Electricals',
  'Siemens India',
  'ABB India',
];

export default function ClientCarousel() {
  const doubled = [...CLIENTS, ...CLIENTS];
  return (
    <div className="overflow-hidden relative">
      <div className="flex animate-scroll-logos gap-8 w-max">
        {doubled.map((client, i) => (
          <div
            key={i}
            className="flex items-center justify-center px-8 py-4 bg-[#161616] border border-gold/15 rounded-xl min-w-[220px] shrink-0"
          >
            <span className="text-gray-400 font-semibold text-sm whitespace-nowrap">{client}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
