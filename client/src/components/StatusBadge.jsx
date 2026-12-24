const tones = {
  ok: 'bg-[#e2f8ef] text-[#09744c]',
  unavailable: 'bg-[#fff0ee] text-[#a32f27]',
  neutral: 'bg-[#eef0f6] text-[#505c74]',
}

export default function StatusBadge({ tone, children, className = '' }) {
  return (
    <span className={`flex items-center gap-[7px] rounded-full px-[11px] py-[5px] text-[13px] font-semibold ${tones[tone] ?? tones.neutral} ${className}`}>
      <span className="size-[7px] rounded-full bg-current" aria-hidden="true" />
      {children}
    </span>
  )
}
