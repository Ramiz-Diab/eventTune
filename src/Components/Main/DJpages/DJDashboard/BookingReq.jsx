export default function BookingReq({ bookingId, status, onSetStatus }) {
  if (status !== 'pending') return null

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onSetStatus(bookingId, 'accepted')}
        className="liquid-glass-strong rounded-full px-4 py-1.5 text-xs font-medium text-white hover:opacity-90 transition-all"
      >
        Accept
      </button>
      <button
        onClick={() => onSetStatus(bookingId, 'rejected')}
        className="liquid-glass rounded-full px-4 py-1.5 text-xs text-white/60 hover:text-white transition-colors"
      >
        Deny
      </button>
    </div>
  )
}
