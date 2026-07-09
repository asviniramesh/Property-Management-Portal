/**
 * ============================================================
 * DASHBOARD API — FRONTEND SCAFFOLD ONLY
 * ============================================================
 * Mocked responses shaped to match the OpenAPI spec so swapping
 * to real fetch calls later requires no changes in components.
 *
 * BACKEND INTEGRATION:
 *   getClientDashboard()  -> GET /client/dashboard
 *   getManagerDashboard() -> NOT YET IN SPEC (Manager Dashboard has
 *                            no documented endpoint). Confirm with
 *                            backend — using GET /bookings + GET
 *                            /maintenance-schedules as a stand-in.
 * ============================================================
 */

const MOCK_DELAY = 400;

function delay(data) {
  return new Promise((resolve) => setTimeout(() => resolve(data), MOCK_DELAY));
}

export async function getClientDashboard() {
  // Matches: { total_bookings, active_units, pending_maintenance }
  return delay({
    total_bookings: 12,
    active_units: 3,
    pending_maintenance: 1,
    recent_bookings: [
      { id: 101, booking_reference: 'BMS000145', unit_name: 'Consulting Room 11', booking_date: '2026-07-12', start_time: '10:00', end_time: '11:00', status: 'CONFIRMED' },
      { id: 102, booking_reference: 'BMS000146', unit_name: 'Examination Room 1', booking_date: '2026-07-14', start_time: '14:00', end_time: '15:00', status: 'PENDING' },
      { id: 103, booking_reference: 'BMS000140', unit_name: 'Meeting Room A', booking_date: '2026-07-02', start_time: '09:00', end_time: '10:00', status: 'COMPLETED' },
      { id: 104, booking_reference: 'BMS000138', unit_name: 'Treatment Room 3', booking_date: '2026-06-28', start_time: '13:00', end_time: '14:00', status: 'CANCELLED' },
    ],
    available_amenities: [
      { id: 1, name: 'Consulting Room', description: 'Private clinical consulting space', unit_name: '2 Low Grange Health Village' },
      { id: 2, name: 'Examination Room', description: 'Fully equipped examination suite', unit_name: 'Abercromby Health Centre' },
      { id: 3, name: 'Meeting Room', description: 'Team meeting and training space', unit_name: '2 Low Grange Health Village' },
    ],
  });
}

export async function getManagerDashboard() {
  return delay({
    booking_requests: [
      { id: 201, booking_reference: 'BMS000150', client_name: 'Sarah Johnson', unit_name: 'Consulting Room 11', booking_date: '2026-07-15', start_time: '09:00', end_time: '10:00', status: 'PENDING' },
      { id: 202, booking_reference: 'BMS000151', client_name: 'Michael Chen', unit_name: 'Treatment Room 2', booking_date: '2026-07-15', start_time: '11:00', end_time: '12:00', status: 'PENDING' },
      { id: 203, booking_reference: 'BMS000149', client_name: 'Amara Okafor', unit_name: 'Meeting Room A', booking_date: '2026-07-13', start_time: '15:00', end_time: '16:00', status: 'CONFIRMED' },
    ],
    maintenance_schedules: [
      { id: 301, unit_name: 'Examination Room 10', start_date: '2026-07-11', end_date: '2026-07-11', reason: 'Equipment servicing', status: 'SCHEDULED' },
      { id: 302, unit_name: 'Consulting Room 4', start_date: '2026-07-16', end_date: '2026-07-17', reason: 'Deep cleaning', status: 'SCHEDULED' },
    ],
    operational_summary: {
      total_units: 42,
      active_units: 38,
      units_under_maintenance: 2,
      pending_booking_requests: 5,
      todays_bookings: 9,
    },
  });
}
