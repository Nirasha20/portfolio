export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-8">
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-gray-900">{title}</h2>
      {subtitle ? (
        <p className="mt-1 text-sm text-gray-600">{subtitle}</p>
      ) : null}
    </div>
  );
}