import React from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './Pages/Home'
import Footer from './Components/Footer'
import AllRooms from './Pages/AllRooms'
import RoomDetails from './Pages/RoomDetails'
import MyBooking from './Pages/MyBooking'
import NotFound from './Pages/NotFound';
import HotelRegister from './Components/HotelRegister'
import Layout from './Pages/HotelOwner/Layout'
import Dashboard from './Pages/HotelOwner/Dashboard'
import AddRoom from './Pages/HotelOwner/AddRoom';
import ListRoom from './Pages/HotelOwner/ListRoom';

const App = () => {
  const isOwnerPath = useLocation().pathname.includes('owner') 
  return (
    <div >
      {!isOwnerPath && <Navbar/>}

      {false && <HotelRegister/>}
      
      <div className='min-h-[70vh]'>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/rooms' element={<AllRooms/>}/>
            <Route path='/rooms/:id' element={<RoomDetails/>}/>
            <Route path='/my-bookings' element={<MyBooking/>}/>
            
            <Route path='/owner' element={<Layout/>}>
            
              <Route index element={<Dashboard/>} />
              <Route path='add-room' element={<AddRoom/>} />
              <Route path='list-room' element={<ListRoom/>} />

            </Route>


            {/* <Route path='*' element={<NotFound/>}/> */}
          </Routes>
      </div>
      <Footer/>
    </div>
  )
}

export default App
