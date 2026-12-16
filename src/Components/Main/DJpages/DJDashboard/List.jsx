import { Empty } from '../../../shared/ui'
import ViewPackage from './ViewPackage'

export default function List({ bookings = [], error, setStatus }) {
  if (bookings.length === 0) return error ? null : <Empty>ما في طلبات هون هلق.</Empty>

  return (
    <div className="space-y-4">
      {bookings.map((b) => <ViewPackage key={b.id} b={b} setStatus={setStatus} />)}
    </div>
  )
}
