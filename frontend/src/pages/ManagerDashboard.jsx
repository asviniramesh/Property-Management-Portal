import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/PageShell';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import EmptyState from '../components/EmptyState';
import Button from '../components/Button';
import { useAuth } from '../context/AuthContext';
import { getManagerDashboard } from '../api/dashboardApi';

/**
 * FR-07: Property Manager Dashboard — booking requests, maintenance
 * schedules, real-time operational data.
 *
 * BACKEND INTEGRATION: no dedicated dashboard endpoint in the current
 * OpenAPI spec. This screen is built against GET /bookings (filtered
 * to PENDING/CONFIRMED) and GET /maintenance-schedules as a stand-in.
 * Swap getManagerDashboard() in src/api/dashboardApi.js once the
 * backend team confirms the real shape.
 */
export default function ManagerDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getManagerDashboard().then((res) => {
      if (active) {
        setData(res);
        setLoading(false);
      }
    });
    return () => { active = false; };
  }, []);

  return (
    <PageShell>
      <div>
        <div className="flex flex-wrap items-start justify-between gap-space-4 mb-space-7">
          <div>
            <h1 className="text-h1 font-heading">Manager Dashboard</h1>
            <p className="text-nhs-grey-1 font-light m-0">
              Welcome back, {user?.name?.split(' ')[0]}. Here's today's operational overview.
            </p>
          </div>
          <div className="flex gap-space-3">
            <Link to="/units"><Button variant="secondary">Manage units</Button></Link>
            <Link to="/maintenance"><Button>Schedule maintenance</Button></Link>
          </div>
        </div>

        {loading ? (
          <p className="text-nhs-grey-1 py-space-6">Loading dashboard…</p>
        ) : (
          <>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-space-4 mb-space-7">
              <StatCard label="Total units" value={data.operational_summary.total_units} />
              <StatCard label="Active units" value={data.operational_summary.active_units} tone="success" />
              <StatCard label="Under maintenance" value={data.operational_summary.units_under_maintenance} tone="warning" />
              <StatCard label="Pending requests" value={data.operational_summary.pending_booking_requests} tone="warning" />
              <StatCard label="Today's bookings" value={data.operational_summary.todays_bookings} />
            </div>

            <section className="mb-space-7">
              <div className="flex items-baseline justify-between mb-space-4">
                <h2 className="text-h2 font-heading">Booking requests</h2>
                <Link to="/bookings" className="text-small font-heading">View all bookings</Link>
              </div>

              {data.booking_requests.length === 0 ? (
                <EmptyState title="No booking requests" description="New requests will appear here for approval." />
              ) : (
                <div className="border border-nhs-grey-3 rounded-md overflow-hidden" role="table">
                  <div className="hidden bg-nhs-grey-4 px-space-5 py-space-3 text-caption font-heading text-nhs-grey-1 uppercase tracking-wider min-[900px]:grid min-[900px]:grid-cols-[1.1fr_1.2fr_1.2fr_1.6fr_0.9fr_220px] min-[900px]:items-center" role="row">
                    <span role="columnheader">Reference</span>
                    <span role="columnheader">Client</span>
                    <span role="columnheader">Unit</span>
                    <span role="columnheader">Date &amp; time</span>
                    <span role="columnheader">Status</span>
                    <span role="columnheader" className="text-right">Actions</span>
                  </div>
                  {data.booking_requests.map((r) => (
                    <div className="grid gap-space-2 px-space-5 py-space-4 border-b border-nhs-grey-4 last:border-b-0 min-[900px]:grid-cols-[1.1fr_1.2fr_1.2fr_1.6fr_0.9fr_220px] min-[900px]:items-center min-[900px]:min-h-[80px]" role="row" key={r.id}>
                      <span role="cell" className="flex flex-col min-[900px]:block">
                        <span className="min-[900px]:hidden font-heading text-nhs-grey-1 text-caption block">Reference:</span>
                        {r.booking_reference}
                      </span>
                      <span role="cell" className="flex flex-col min-[900px]:block">
                        <span className="min-[900px]:hidden font-heading text-nhs-grey-1 text-caption block">Client:</span>
                        {r.client_name}
                      </span>
                      <span role="cell" className="flex flex-col min-[900px]:block">
                        <span className="min-[900px]:hidden font-heading text-nhs-grey-1 text-caption block">Unit:</span>
                        {r.unit_name}
                      </span>
                      <span role="cell" className="flex flex-col min-[900px]:block">
                        <span className="min-[900px]:hidden font-heading text-nhs-grey-1 text-caption block">Date &amp; time:</span>
                        {formatDate(r.booking_date)}, {r.start_time}–{r.end_time}
                      </span>
                      <span role="cell" className="flex flex-col min-[900px]:block">
                        <span className="min-[900px]:hidden font-heading text-nhs-grey-1 text-caption block mb-1">Status:</span>
                        <div><StatusBadge status={r.status} /></div>
                      </span>
                      <span role="cell" className="flex items-center gap-space-2 mt-space-2 min-[900px]:mt-0 min-[900px]:justify-end">
                        {r.status === 'PENDING' ? (
                          <>
                            <Button variant="secondary">Reject</Button>
                            <Button>Approve</Button>
                          </>
                        ) : (
                          <Link to={`/bookings/${r.id}`} className="text-small font-heading">View</Link>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="mb-space-7">
              <div className="flex items-baseline justify-between mb-space-4">
                <h2 className="text-h2 font-heading">Maintenance schedules</h2>
                <Link to="/maintenance" className="text-small font-heading">Manage schedules</Link>
              </div>

              {data.maintenance_schedules.length === 0 ? (
                <EmptyState title="No maintenance scheduled" />
              ) : (
                <div className="flex flex-col border border-nhs-grey-3 rounded-md overflow-hidden">
                  {data.maintenance_schedules.map((m) => (
                    <div className="flex items-center justify-between gap-space-4 px-space-5 py-space-4 border-b border-nhs-grey-4 last:border-b-0" key={m.id}>
                      <div>
                        <p className="font-heading m-0 mb-0.5">{m.unit_name}</p>
                        <p className="text-small text-nhs-grey-1 m-0">
                          {formatDate(m.start_date)}
                          {m.end_date !== m.start_date ? ` – ${formatDate(m.end_date)}` : ''} · {m.reason}
                        </p>
                      </div>
                      <StatusBadge status="MAINTENANCE" />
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
