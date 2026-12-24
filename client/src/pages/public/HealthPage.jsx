import ConnectionCheck from '../../features/health/ConnectionCheck.jsx'

export default function HealthPage() {
  return (
    <main className="mx-auto my-[clamp(32px,16vh,180px)] w-[92%] max-w-[600px]">
      <header className="mx-0.5 mb-5 flex flex-wrap items-center justify-between gap-2.5 text-xl tracking-[-0.6px]">
        <strong className="flex items-center gap-2.5 font-bold">
          <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="9" className="fill-brand" />
            <path fill="white" d="M9 8h15l-2 4H14v3h6l-2 4h-4v5H9z" />
          </svg>
          Fmovie
        </strong>
        <span className="font-mono text-xs font-semibold tracking-[1.5px] text-[#606981] uppercase">Local</span>
      </header>
      <ConnectionCheck />
    </main>
  )
}
