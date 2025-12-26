import { Route, Routes, useLocation } from 'react-router-dom'
import Navbar from './components/navbar'
import Home from './pages/Home'
import Movies from './pages/Movies' 
import MovieDetails from './pages/MovieDetails'
import Seatlayout from './pages/Seatlayout'
import Mybookings from './pages/Mybookings'
import Favorite from './pages/Favorite'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'

const App = () => {

  const isAdminRoute = useLocation().pathname.startsWith('/admin')

  return (
    <>
      <Toaster />
      {!isAdminRoute && <Navbar/>}
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/movies' element={<Movies/>}/>
        <Route path='/movies/:id' element={<MovieDetails/>}/>
        <Route path='/movies/:id/:date' element={<Seatlayout/>}/>
        <Route path='/my-bookings' element={<Mybookings/>}/>
        <Route path='/favorite' element={<Favorite/>}/>
      </Routes>
      {!isAdminRoute && <Footer />}
    </>
  )
}

export default App