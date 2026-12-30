import DestinationsTop from '../../components/DestinationsTop'
import DestinationsGrid from '../../components/DestinationsGrid'

export const metadata = {
  title: 'Destinations | Sri Lanka Travels',
}

export default function DestinationsPage() {
  return (
    <main>
      <DestinationsTop />
      <DestinationsGrid />
    </main>
  )
}
