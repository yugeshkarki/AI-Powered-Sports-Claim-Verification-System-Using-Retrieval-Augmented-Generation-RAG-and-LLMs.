export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12" role="status">
      <div className="h-8 w-8 animate-spin rounded-full border-3 border-line border-t-green-brand" />
      <p className="text-sm font-medium text-muted">{label}</p>
    </div>
  )
}
