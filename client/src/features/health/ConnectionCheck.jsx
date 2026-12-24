import { useEffect, useState } from 'react'
import StatusBadge from '../../components/StatusBadge.jsx'
import { check } from './check.js'

const iconStyle = 'fill-none stroke-current stroke-[1.8] [stroke-linejoin:round] [stroke-linecap:round]'
const codeStyle = 'font-[monospace] text-[13px] text-[#59637c]'
const noticeStyle = 'mt-[22px] rounded-[10px] bg-[#f6f7fb] px-4 py-3 text-sm leading-normal text-[#505c74]'

const services = [
  { name: 'API Express', endpoint: '/api/health', icon: 'M3 4h18v6H3zM3 14h18v6H3zM7 7h1M7 17h1' },
  { name: 'MySQL', endpoint: '/api/health/db', icon: 'M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0' },
]

const labels = {
  pending: 'Đang kiểm tra…',
  ok: 'Đã kết nối',
  unavailable: 'Không kết nối được',
  unknown: 'Chưa xác định',
}

export default function ConnectionCheck() {
  const [attempt, setAttempt] = useState(0)
  const [results, setResults] = useState({})
  const pending = services.some(({ endpoint }) => !results[endpoint])

  useEffect(() => {
    let active = true
    for (const { endpoint } of services) {
      check(endpoint).then(status => {
        if (active) setResults(current => ({ ...current, [endpoint]: status }))
      })
    }
    return () => { active = false }
  }, [attempt])

  function retry() {
    setResults({})
    setAttempt(attempt + 1)
  }

  return (
    <section className="rounded-[18px] border border-[#e0e3ed] bg-white p-[clamp(18px,4vw,32px)] shadow-[0_8px_32px_#19213608]">
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <h1 className="text-2xl leading-normal font-bold tracking-[-0.7px] max-[476px]:text-xl">Kiểm tra kết nối</h1>
        <button
          className="flex cursor-pointer items-center gap-2.5 rounded-[9px] bg-brand px-3.5 py-2.5 text-sm leading-[normal] font-semibold text-white hover:bg-[#3530ac] disabled:cursor-wait disabled:opacity-65"
          disabled={pending}
          onClick={retry}
        >
          <svg className={iconStyle} viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M20 10a8 8 0 1 0 0 5M20 4v6h-6" />
          </svg>
          Kiểm tra lại
        </button>
      </div>
      <ul className="pt-6" aria-live="polite">
        {services.map(({ name, endpoint, icon }) => {
          const status = results[endpoint] ?? 'pending'
          return (
            <li
              key={endpoint}
              className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#e8eaf2] py-5 last:pb-0 max-[476px]:flex-col max-[476px]:items-start"
            >
              <div className="flex items-center gap-2.5">
                <svg className={`${iconStyle} box-content rounded-xl bg-[#f1f1ff] p-2.5 text-brand`} viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                  <path d={icon} />
                </svg>
                <div>
                  <h2 className="font-bold">{name}</h2>
                  <code className={codeStyle}>GET {endpoint}</code>
                </div>
              </div>
              <StatusBadge className="max-[476px]:ml-13" tone={status}>{labels[status]}</StatusBadge>
            </li>
          )
        })}
      </ul>
      {Object.values(results).includes('unknown') && (
        <p className={noticeStyle}>Không nhận được phản hồi hợp lệ. Kiểm tra terminal chạy Express rồi thử lại.</p>
      )}
      {results['/api/health/db'] === 'unavailable' && (
        <p className={noticeStyle}>API trả về 503 khi kiểm tra MySQL. Hãy kiểm tra dịch vụ MySQL và cấu hình trong <code className={codeStyle}>server/.env</code>.</p>
      )}
    </section>
  )
}
