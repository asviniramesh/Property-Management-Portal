export default function EmptyState({ title, description }) {
  return (
    <div className="text-center py-space-7 px-space-5 text-nhs-grey-1 border border-dashed border-nhs-grey-3 rounded-md">
      <p className="font-heading text-nhs-text mb-space-1">{title}</p>
      {description && <p className="text-small m-0">{description}</p>}
    </div>
  );
}
