import { useId } from 'react'

export default function ProjectSearch({ value, onChange }) {
  const inputId = useId()

  return (
    <div className="min-w-0 flex-1">
      <label htmlFor={inputId} className="sr-only">
        Search projects by name, location or client
      </label>
      <input
        id={inputId}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search projects, locations or clients"
        className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
      />
    </div>
  )
}
