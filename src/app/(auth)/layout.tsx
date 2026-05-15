import Image from 'next/image';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex">
      {/* Decorative left panel — hidden on mobile */}
      <div className="hidden lg:flex lg:w-[45%] relative flex-col justify-between p-12 bg-stone-900 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80"
          alt="Car on a road"
          fill
          className="object-cover opacity-30"
          unoptimized
          priority
        />
        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#f97316"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="flex-shrink-0"
          >
            <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v3" />
            <rect x="9" y="11" width="14" height="10" rx="2" />
            <circle cx="12" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
          </svg>
          <span className="font-bold text-white text-lg tracking-tight">DriveEasy</span>
        </div>
        {/* Tagline */}
        <div className="relative z-10">
          <p className="font-serif text-4xl font-bold text-white leading-tight mb-4">
            The road starts
            <br />
            <span className="text-orange-400">here.</span>
          </p>
          <p className="text-stone-300 text-sm max-w-xs leading-relaxed">
            Search, book, and drive. Affordable car rentals for every journey.
          </p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center bg-[#FFF7ED] px-6 py-12">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
