/** Marks work for an invented business, so it never passes for a client's. */
export default function ConceptBadge({ children }) {
  return (
    <span
      data-testid="concept-badge"
      className="rounded-full bg-accent px-3 py-1 font-sans text-[11px] font-semibold"
    >
      {children}
    </span>
  )
}
