export default function BookingReq({ bookingId, status, onSetStatus }) {
  if ((status || 'pending') !== 'pending') return null

  return (
    <div className="flex gap-2">
      <button type="button" onClick={() => onSetStatus(bookingId, 'accepted')} className="btn-dark flex-1 px-7 sm:flex-none">وافق</button>
      <button type="button" onClick={() => onSetStatus(bookingId, 'rejected')} className="btn-line flex-1 sm:flex-none">ارفض</button>
    </div>
  )
}
