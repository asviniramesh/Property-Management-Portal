export default function StatCard({ label, value, tone = 'default' }) {
  const toneClasses = {
    default: 'border-nhs-blue',
    warning: 'border-status-pending',
    success: 'border-status-confirmed',
    neutral: 'border-nhs-grey-5'
  };

  return (
    <div className={`bg-nhs-grey-4 rounded-md p-space-5 border-l-4 ${toneClasses[tone] || toneClasses.default}`}>
      <p className="text-[2rem] font-heading text-nhs-text m-0 mb-space-1 leading-none">{value}</p>
      <p className="text-small text-nhs-grey-1 m-0">{label}</p>
    </div>
  );
}
