
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { SectionHeading } from './StatsSection.jsx'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="panel rounded-xl px-3.5 py-2.5 text-sm shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)]">
      <p className="font-mono text-[10px] uppercase tracking-widest text-faint">{label}</p>
      <p className="mt-0.5 font-mono text-base text-accent-soft">{payload[0].value.toFixed(2)} SPI</p>
    </div>
  )
}

export default function TrendChart({ data }) {
  return (
    <section id="trend" className="mx-auto max-w-6xl px-6 py-16">
      <SectionHeading
        eyebrow="Performance history"
        title="SPI across semesters"
        subtitle="Reconstructed from your CPI and current SPI to show the shape of your trend."
      />
      <div className="panel rounded-2xl p-4 sm:p-6">
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="spiFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2e6fff" stopOpacity={0.55} />
                  <stop offset="100%" stopColor="#2e6fff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#1e2c52" strokeDasharray="4 8" vertical={false} />
              <XAxis
                dataKey="semester"
                stroke="#4c5878"
                tick={{ fill: '#8593b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={{ stroke: '#1e2c52' }}
                tickLine={false}
              />
              <YAxis
                domain={[4, 10]}
                stroke="#4c5878"
                tick={{ fill: '#8593b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
                width={30}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#2e6fff', strokeWidth: 1, strokeDasharray: '4 4' }} />
              <Area
                type="monotone"
                dataKey="spi"
                stroke="#7aa3ff"
                strokeWidth={2.5}
                fill="url(#spiFill)"
                dot={{ r: 3.5, fill: '#0b1530', stroke: '#7aa3ff', strokeWidth: 2 }}
                activeDot={{ r: 6, fill: '#2e6fff', stroke: '#e8eefc', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  )
}
