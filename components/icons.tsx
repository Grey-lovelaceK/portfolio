/**
 * Iconos dibujados, no glifos Unicode: un ↗ hereda la letra del texto y se ve
 * distinto en cada sistema operativo. Un trazo de 1.5 es el mismo en todos.
 */
export function ArrowUpRight({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 11 11 5" />
      <path d="M6 5h5v5" />
    </svg>
  )
}
