export default function ProductSpecs({ specs, keyed }) {
  return (
    <div className="mt-10">
      <h2 className="font-display font-semibold text-2xl md:text-3xl tracking-tight">
        Technical specifications
      </h2>
      {keyed ? (
        <table className="spec-table mt-4">
          <tbody>
            {specs.map(([key, value]) => (
              <tr key={key} className="spec-row" style={{ "--i": specs.findIndex(([k]) => k === key) }}>
                <td className="w-2/5">{key}</td>
                <td>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <ul className="mt-4 space-y-3">
          {specs.map(([, value]) => (
            <li key={value} className="spec-row flex items-start gap-3 pb-3 border-b border-linelight" style={{ "--i": specs.findIndex(([, v]) => v === value) }}>
              <span aria-hidden="true" className="w-1.5 h-1.5 mt-2.5 bg-volt rotate-45 shrink-0" />
              <span className="text-sm md:text-[15px] font-light text-mistlight">{value}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
