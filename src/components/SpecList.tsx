export default function SpecList({ rows }: { rows: string[][] }) {
  if (rows.length === 0) return null;
  return (
    <dl className="specs">
      {rows.map(([label, value], index) => (
        <div key={index}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
