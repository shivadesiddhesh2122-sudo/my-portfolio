import { useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

type ChartTab = 'pricing' | 'routes' | 'bookings';

const PRICING_TREND_DATA = [
  { window: '30d+', avgFare: 42, bookings: 28 },
  { window: '21d', avgFare: 48, bookings: 39 },
  { window: '14d', avgFare: 56, bookings: 54 },
  { window: '7d', avgFare: 71, bookings: 68 },
  { window: '3d', avgFare: 86, bookings: 79 },
  { window: '1d', avgFare: 96, bookings: 62 },
];

const ROUTE_DEMAND_DATA = [
  { route: 'DEL–BOM', volume: 92 },
  { route: 'BLR–DEL', volume: 81 },
  { route: 'BOM–BLR', volume: 74 },
  { route: 'DEL–HYD', volume: 63 },
  { route: 'BOM–GOI', volume: 58 },
];

const BOOKING_CHANNEL_DATA = [
  { segment: 'Morning', economy: 64, business: 24 },
  { segment: 'Afternoon', economy: 52, business: 18 },
  { segment: 'Evening', economy: 78, business: 31 },
  { segment: 'Red-Eye', economy: 34, business: 9 },
];

interface AirlineAnalyticsPreviewProps {
  compact?: boolean;
}

export function AirlineAnalyticsPreview({ compact = false }: AirlineAnalyticsPreviewProps) {
  const [activeTab, setActiveTab] = useState<ChartTab>('pricing');

  return (
    <div className="flex flex-col rounded-xl border border-zinc-800/90 bg-[#0c0c10] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 pb-3">
        <div>
          <div className="font-mono text-[11px] text-blue-400">
            eda_airline_notebook.ipynb
          </div>
          <div className="text-xs text-zinc-500">
            300,153 flight records · Illustrative EDA curve preview
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-zinc-900 p-1">
          {[
            { id: 'pricing', label: 'Pricing' },
            { id: 'routes', label: 'Routes' },
            { id: 'bookings', label: 'Time Slots' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as ChartTab)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                activeTab === tab.id
                  ? 'bg-zinc-800 text-zinc-100'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className={compact ? 'h-48 w-full' : 'h-64 w-full'}>
        <ResponsiveContainer width="100%" height="100%">
          {activeTab === 'pricing' ? (
            <AreaChart data={PRICING_TREND_DATA} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <defs>
                <linearGradient id="fareGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
              <XAxis
                dataKey="window"
                tick={{ fill: '#71717A', fontSize: 11 }}
                axisLine={{ stroke: '#27272A' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#71717A', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111115',
                  borderColor: '#27272A',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#F4F4F5',
                }}
              />
              <Area
                type="monotone"
                dataKey="avgFare"
                name="Relative Fare Index"
                stroke="#60A5FA"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#fareGradient)"
              />
            </AreaChart>
          ) : activeTab === 'routes' ? (
            <BarChart data={ROUTE_DEMAND_DATA} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
              <XAxis
                dataKey="route"
                tick={{ fill: '#71717A', fontSize: 11 }}
                axisLine={{ stroke: '#27272A' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#71717A', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111115',
                  borderColor: '#27272A',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#F4F4F5',
                }}
              />
              <Bar dataKey="volume" name="Demand Index" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          ) : (
            <BarChart data={BOOKING_CHANNEL_DATA} margin={{ top: 8, right: 8, left: -24, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
              <XAxis
                dataKey="segment"
                tick={{ fill: '#71717A', fontSize: 11 }}
                axisLine={{ stroke: '#27272A' }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: '#71717A', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#111115',
                  borderColor: '#27272A',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: '#F4F4F5',
                }}
              />
              <Bar dataKey="economy" name="Economy Share" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="business" name="Business Share" fill="#6366F1" radius={[4, 4, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
