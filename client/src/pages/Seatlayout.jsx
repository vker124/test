import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { dummyDateTimeData, dummyShowsData } from '../assets/assets'
import Loading from '../components/Loading'

const Seatlayout = () => {

  const {id, date} = useParams()
  const [selectedSeats, setselectedSeats] = useState([])
  const [selectedTime, setselectedTime] = useState(null)
  const [show, setShow] = useState(null)

  const navigate = useNavigate()

  const getShow = async()=>{
    const show = dummyShowsData.find(show=> show._id ===id)
    if(show){
      setShow({
        movie: show,
        dateTime: dummyDateTimeData
      })
    }
  }

  useEffect(()=>{
    getShow()
  },[])

  return show? (
    <div className='flex flex-col md:flex-row px-6 md:px-16 lg:px-40 py-30 md:pt-50'>
      <div className=''>

      </div>
      <div></div>
    </div>
  ):(
    <Loading />
  )
}

export default Seatlayout