import { PRICING } from '../lib/plans.js'

/**
 * Things side by side. A real table, so a screen reader can say which column a
 * tick belongs to. The fixed layout keeps the columns equal whatever their
 * values say. Four columns do not fit a phone, so there the table keeps a minimum
 * width and the wrapper around it scrolls. `columns` are { id, name, featured }, `rows` are { label, values, strong }
 * with one value per column.
 */
export default function CompareTable({ caption, columns, rows, lang = 'en' }) {
  const words = PRICING[lang].compare

  return (
    <table
      className={`w-full table-fixed border-collapse font-sans text-[12px] md:text-[13px] ${
        columns.length > 3 ? 'min-w-[420px]' : ''
      }`}
    >
      <caption className="sr-only">{caption}</caption>
      <colgroup>
        <col className="w-[31%] md:w-[40%]" />
        {columns.map((column) => (
          <col key={column.id} />
        ))}
      </colgroup>
      <thead>
        <tr className="border-b border-ink">
          <th scope="col" className="py-3 text-left">
            <span className="sr-only">{words.feature}</span>
          </th>
          {columns.map((column) => (
            <th key={column.id} scope="col" className="py-3 pl-2 text-right">
              {/* Values sit flush right, so the column name's text has to end
                  on the same edge. The chip's padding is pulled back out
                  with a negative margin; plain names carry none. */}
              <span
                className={`inline-block py-0.5 text-[11px] font-semibold ${
                  column.featured ? '-mr-2 bg-accent px-2' : ''
                }`}
              >
                {column.name}
              </span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <CompareRow key={row.label} {...row} columns={columns} words={words} />
        ))}
      </tbody>
    </table>
  )
}

/** One line of the table: a label, then one cell per plan. */
function CompareRow({ label, values, strong = false, columns, words }) {
  return (
    <tr className="border-t border-rule">
      <th scope="row" className="py-2.5 pr-4 text-left font-normal text-ink-muted">
        {label}
      </th>
      {values.map((value, i) => (
        <td
          key={columns[i].id}
          className={`py-2.5 pl-2 text-right align-top ${
            strong ? 'font-semibold' : 'text-ink-muted'
          }`}
        >
          <CompareValue value={value} words={words} />
        </td>
      ))}
    </tr>
  )
}

/** true is a tick, false a dash, anything else prints as written. */
function CompareValue({ value, words }) {
  if (value === true) {
    return (
      <>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          // Block-level by default, so text-right on the cell does not move
          // it; the auto margin does.
          className="mt-0.5 ml-auto h-3.5 w-3.5 text-ink"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M3 8.5l3 3 7-7" />
        </svg>
        <span className="sr-only">{words.yes}</span>
      </>
    )
  }
  if (value === false) {
    return (
      <>
        <span aria-hidden="true" className="text-ink-faint">
          —
        </span>
        <span className="sr-only">{words.no}</span>
      </>
    )
  }
  return value
}
