import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { getClientDashboard } from '../api/dashboardApi';

/**
 * FR-06: Client Dashboard — search bar, recent bookings/history,
 * available amenities. Data scoped to the logged-in client only.
 *
 * BACKEND INTEGRATION: GET /client/dashboard
 * Current spec only returns { total_bookings, active_units,
 * pending_maintenance }. recent_bookings / available_amenities used
 * here are anticipated fields — confirm with backend or fetch
 * separately via GET /bookings and GET /amenities.
 */
export default function ClientDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let active = true;
    getClientDashboard().then((res) => {
      if (active) {
        setData(res);
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, []);

  const inputClass = "p-[12px_14px] border-2 border-nhs-grey-3 rounded-sm bg-nhs-white text-nhs-text flex-1 min-w-[200px] focus-visible:outline-3 focus-visible:outline-nhs-bright-blue focus-visible:outline-offset-1 focus-visible:border-nhs-bright-blue";

  return (
    <PageShell>
      <div>
        <div className="flex flex-wrap items-start justify-between gap-space-4 mb-space-6">
          <div>
            <h1 className="text-h1 font-heading">Welcome back, {user?.name?.split(' ')[0]}</h1>
            <p className="text-nhs-grey-1 font-light m-0">Here's what's happening with your bookings.</p>
          </div>
          <Link to="/amenities">
            <Button>Book an amenity</Button>
          </Link>
        </div>

        {/* Search bar — FR-06, feeds into FR-12 search/filter */}
        <form
          className="flex flex-wrap gap-space-3 bg-nhs-grey-4 p-space-4 rounded-md mb-space-7"
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <select className={inputClass} aria-label="Select room type">
            <option value="">Select room type</option>
            <option value="consulting">Consulting Room</option>
            <option value="examination">Examination Room</option>
            <option value="treatment">Treatment Room</option>
            <option value="meeting">Meeting Room</option>
          </select>
          <input
            type="text"
            className={inputClass}
            placeholder="Enter town, postcode or property"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Enter town, postcode or property"
          />
          <Button type="submit">Find a room</Button>
        </form>

        {loading ? (
          <p className="text-nhs-grey-1 py-space-6">Loading your dashboard…</p>
        ) : (
          <>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-space-4 mb-space-7">
              <StatCard label="Total bookings" value={data.total_bookings} />
              <StatCard label="Active units" value={data.active_units} tone="success" />
              <StatCard label="Pending maintenance" value={data.pending_maintenance} tone="warning" />
            </div>

            <section className="mb-space-7">
              <div className="flex items-baseline justify-between mb-space-4">
                <h2 className="text-h2 font-heading">Recent bookings</h2>
                <Link to="/bookings" className="text-small font-heading">See all bookings</Link>
              </div>

              {data.recent_bookings.length === 0 ? (
                <EmptyState
                  title="No bookings yet"
                  description="When you book an amenity, it will show up here."
                />
              ) : (
                <div className="flex flex-col border border-nhs-grey-3 rounded-md overflow-hidden">
                  {data.recent_bookings.map((b) => (
                    <div className="flex items-center justify-between gap-space-4 p-space-4 px-space-5 border-b border-nhs-grey-4 last:border-b-0" key={b.id}>
                      <div>
                        <p className="font-heading m-0 mb-0.5">{b.unit_name}</p>
                        <p className="text-small text-nhs-grey-1 m-0">
                          {formatDate(b.booking_date)} · {b.start_time}–{b.end_time} · Ref {b.booking_reference}
                        </p>
                      </div>
                      <StatusBadge status={b.status} />
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="mb-space-7">
              <div className="flex items-baseline justify-between mb-space-4">
                <h2 className="text-h2 font-heading">Available amenities</h2>
                <Link to="/amenities" className="text-small font-heading">Browse all</Link>
              </div>

              {data.available_amenities.length === 0 ? (
                <EmptyState title="No amenities available right now" />
              ) : (
                <div className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-space-5">
                  {data.available_amenities.map((a) => (
                    <div className="border border-nhs-grey-3 rounded-md overflow-hidden shadow-card flex flex-col" key={a.id}>
                      <div className="h-[120px] bg-gradient-to-br from-nhs-light-blue to-nhs-blue" aria-hidden="true" />
                      <div className="p-space-4 flex flex-col gap-space-1">
                        <h3 className="text-body font-heading m-0">{a.name}</h3>
                        <p className="text-nhs-grey-1 text-caption m-0">{a.unit_name}</p>
                        <p className="text-small text-nhs-text m-0 mt-space-1 mb-space-3">{a.description}</p>
                        <Button variant="secondary">Add to booking</Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </PageShell>
  );
}

function formatDate(isoDate) {
  const d = new Date(isoDate);
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
