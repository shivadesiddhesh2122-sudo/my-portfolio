import { useState } from 'react';
import { ArrowRight, Database, KeyRound, Table2 } from 'lucide-react';

type SchemaTab = 'schema' | 'query';

interface TableNode {
  name: string;
  columns: { name: string; keyType?: 'PK' | 'FK' }[];
}

const SCHEMA_TABLES: TableNode[] = [
  {
    name: 'Passengers',
    columns: [
      { name: 'passenger_id', keyType: 'PK' },
      { name: 'full_name' },
      { name: 'email' },
    ],
  },
  {
    name: 'Flights',
    columns: [
      { name: 'flight_id', keyType: 'PK' },
      { name: 'flight_code' },
      { name: 'route_origin_dest' },
    ],
  },
  {
    name: 'Bookings',
    columns: [
      { name: 'booking_id', keyType: 'PK' },
      { name: 'passenger_id', keyType: 'FK' },
      { name: 'flight_id', keyType: 'FK' },
    ],
  },
  {
    name: 'Seats',
    columns: [
      { name: 'seat_id', keyType: 'PK' },
      { name: 'flight_id', keyType: 'FK' },
      { name: 'cabin_class' },
    ],
  },
  {
    name: 'Payments',
    columns: [
      { name: 'payment_id', keyType: 'PK' },
      { name: 'booking_id', keyType: 'FK' },
      { name: 'amount_paid' },
    ],
  },
];

const SAMPLE_SQL = `WITH flight_occupancy AS (
  SELECT f.flight_code,
         COUNT(b.booking_id) AS confirmed_bookings,
         SUM(p.amount_paid) AS total_revenue
  FROM Flights f
  JOIN Bookings b ON f.flight_id = b.flight_id
  JOIN Payments p ON b.booking_id = p.booking_id
  GROUP BY f.flight_id, f.flight_code
  HAVING COUNT(b.booking_id) > 0
)
SELECT flight_code, confirmed_bookings, total_revenue
FROM flight_occupancy
ORDER BY total_revenue DESC;`;

interface AirlineDatabasePreviewProps {
  compact?: boolean;
}

export function AirlineDatabasePreview({ compact = false }: AirlineDatabasePreviewProps) {
  const [activeTab, setActiveTab] = useState<SchemaTab>('schema');
  const [selectedTable, setSelectedTable] = useState<string>('Bookings');

  return (
    <div className="flex flex-col rounded-xl border border-zinc-800/90 bg-[#0c0c10] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 pb-3">
        <div>
          <div className="font-mono text-[11px] text-blue-400">
            airline_reservation_db.sql
          </div>
          <div className="text-xs text-zinc-500">
            Normalized 3NF schema &amp; reservation workflow
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-zinc-900 p-1">
          <button
            type="button"
            onClick={() => setActiveTab('schema')}
            className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'schema'
                ? 'bg-zinc-800 text-zinc-100'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            Schema Map
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('query')}
            className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'query'
                ? 'bg-zinc-800 text-zinc-100'
                : 'text-zinc-400 hover:text-zinc-200'
            }`}
          >
            CTE &amp; JOIN Query
          </button>
        </div>
      </div>

      {activeTab === 'schema' ? (
        <div className={`flex flex-col justify-between gap-3 ${compact ? 'min-h-[12rem]' : 'min-h-[16rem]'}`}>
          {/* Reservation Flow Strip */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-lg bg-zinc-900/70 px-3 py-2 text-[11px] font-medium text-zinc-300">
            <span className="text-blue-400">Passenger</span>
            <ArrowRight className="h-3 w-3 text-zinc-600" />
            <span>Booking</span>
            <ArrowRight className="h-3 w-3 text-zinc-600" />
            <span>Seat Allocation</span>
            <ArrowRight className="h-3 w-3 text-zinc-600" />
            <span className="text-zinc-100">Payment &amp; Report</span>
          </div>

          {/* Interconnected Table Grid */}
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {SCHEMA_TABLES.map((table) => {
              const isSelected = selectedTable === table.name;
              return (
                <button
                  key={table.name}
                  type="button"
                  onClick={() => setSelectedTable(table.name)}
                  className={`rounded-lg border p-2.5 text-left transition-colors ${
                    isSelected
                      ? 'border-blue-500/70 bg-blue-500/10'
                      : 'border-zinc-800 bg-zinc-900/60 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-center gap-1.5 border-b border-zinc-800/80 pb-1.5">
                    <Table2 className="h-3 w-3 text-blue-400 shrink-0" />
                    <span className="font-mono text-[11px] font-semibold text-zinc-100 truncate">
                      {table.name}
                    </span>
                  </div>
                  <div className="mt-1.5 space-y-1">
                    {table.columns.map((col) => (
                      <div
                        key={col.name}
                        className="flex items-center justify-between gap-1 font-mono text-[10px] text-zinc-400"
                      >
                        <span className="truncate">{col.name}</span>
                        {col.keyType && (
                          <span
                            className={`inline-flex items-center gap-0.5 shrink-0 ${
                              col.keyType === 'PK' ? 'text-blue-400' : 'text-zinc-500'
                            }`}
                          >
                            <KeyRound className="h-2.5 w-2.5" />
                            {col.keyType}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className={`overflow-x-auto rounded-lg bg-[#09090b] p-3 font-mono text-[11px] leading-relaxed text-zinc-300 ${compact ? 'h-48' : 'h-64'}`}>
          <div className="mb-2 flex items-center gap-1.5 text-[10px] text-zinc-500">
            <Database className="h-3 w-3 text-blue-400" />
            <span>MySQL Revenue &amp; Occupancy Report Query</span>
          </div>
          <pre className="whitespace-pre text-zinc-300">{SAMPLE_SQL}</pre>
        </div>
      )}
    </div>
  );
}
