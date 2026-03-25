export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-8 py-20 bg-[#fafafa] text-zinc-900">
      <div className="flex flex-col items-center text-center max-w-3xl gap-10 sm:gap-12">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-zinc-950">
          Nancy Le
        </h1>
        <p className="text-xl sm:text-2xl font-normal text-zinc-700 leading-snug max-w-xl">
          I&apos;m ready to build something great.
        </p>
        <p className="text-sm sm:text-base text-zinc-500 tracking-wide">
          BUSI-371 · Rice University · 2026
        </p>
      </div>
    </main>
  );
}
