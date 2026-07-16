export default function StatusBar({ assets }) {
  const total = assets.length
  const live = assets.filter((a) => a.ok).length
  return (
    <footer className="mt-6 flex items-center justify-between border-t border-nova-border pt-4 text-xs text-nova-muted">
      <span>
        {live}/{total} streams active
      </span>
      <span>NOVA · free-stack market intelligence · data from public APIs</span>
    </footer>
  )
}
