import { useEffect, useState } from 'react'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

function pad(n) {
  return String(n).padStart(2, '0')
}

// A small remark that changes with the hour — keeps the face from feeling mechanical.
function salutation(hour) {
  if (hour < 5) return 'The small hours'
  if (hour < 9) return 'Early light'
  if (hour < 12) return 'Late morning'
  if (hour < 14) return 'Midday'
  if (hour < 18) return 'Afternoon'
  if (hour < 22) return 'Evening'
  return 'Nightfall'
}

export default function App() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const hours = now.getHours()
  const minutes = now.getMinutes()
  const seconds = now.getSeconds()
  const meridiem = hours < 12 ? 'AM' : 'PM'

  // 60 ticks, one per second — the active one bleeds into the accent colour.
  const ticks = Array.from({ length: 60 }, (_, i) => i)

  return (
    <main className="stage">
      <div className="frame">
        <header className="masthead">
          <span className="wordmark">Hours</span>
          <span className="rule" aria-hidden="true" />
          <span className="meta">Local time · {Intl.DateTimeFormat().resolvedOptions().timeZone}</span>
        </header>

        <section className="face" aria-label="Current time">
          <p className="phase">{salutation(hours)}</p>

          <div className="readout">
            <span className="unit">{pad(hours)}</span>
            <span className="colon" aria-hidden="true">:</span>
            <span className="unit">{pad(minutes)}</span>
            <span className="seconds">
              <span className="sec-num">{pad(seconds)}</span>
              <span className="meridiem">{meridiem}</span>
            </span>
          </div>

          <div className="ticks" aria-hidden="true">
            {ticks.map((t) => (
              <span
                key={t}
                className={'tick' + (t <= seconds ? ' tick--past' : '') + (t === seconds ? ' tick--now' : '')}
              />
            ))}
          </div>
        </section>

        <footer className="dateline">
          <span className="day">{DAYS[now.getDay()]}</span>
          <span className="date">
            {MONTHS[now.getMonth()]} {now.getDate()}, {now.getFullYear()}
          </span>
        </footer>
      </div>
    </main>
  )
}
