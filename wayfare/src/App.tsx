import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Explore } from './pages/Explore'
import { Home } from './pages/Home'
import { Place } from './pages/Place'
import { Plan } from './pages/Plan'
import { TripDetail } from './pages/TripDetail'
import { Trips } from './pages/Trips'
import { TripsProvider } from './state/TripsProvider'

export default function App() {
  return (
    <TripsProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explore />} />
            <Route path="/places/:id" element={<Place />} />
            <Route path="/plan/:id" element={<Plan />} />
            <Route path="/trips" element={<Trips />} />
            <Route path="/trips/:id" element={<TripDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TripsProvider>
  )
}
