/**
 * Maps backend status enums to NHS status colours.
 * Booking: PENDING | CONFIRMED | CANCELLED | COMPLETED
 * Unit: ACTIVE | BOOKED | MAINTENANCE | INACTIVE
 */
const STATUS_MAP = {
  PENDING: { label: 'Pending', tone: 'pending' },
  CONFIRMED: { label: 'Confirmed', tone: 'confirmed' },
  CANCELLED: { label: 'Cancelled', tone: 'cancelled' },
  COMPLETED: { label: 'Completed', tone: 'completed' },
  ACTIVE: { label: 'Active', tone: 'confirmed' },
  BOOKED: { label: 'Booked', tone: 'pending' },
  MAINTENANCE: { label: 'Under maintenance', tone: 'maintenance' },
  INACTIVE: { label: 'Inactive', tone: 'maintenance' },
};

export default function StatusBadge({ status }) {
  const entry = STATUS_MAP[status?.toUpperCase()] || { label: status, tone: 'maintenance' };
  
  const toneClasses = {
    confirmed: 'bg-status-confirmed-bg text-status-confirmed',
    pending: 'bg-status-pending-bg text-status-pending',
    cancelled: 'bg-status-cancelled-bg text-status-cancelled',
    completed: 'bg-status-completed-bg text-status-completed',
    maintenance: 'bg-status-maintenance-bg text-status-maintenance'
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-caption font-heading whitespace-nowrap ${toneClasses[entry.tone] || toneClasses.maintenance}`}>
      {entry.label}
    </span>
  );
}
