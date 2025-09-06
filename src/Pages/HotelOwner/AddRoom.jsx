import React, { useState } from 'react'
import Title from '../../Components/Title';
import { assets } from '../../assets/assets';

const AddRoom = () => {
  const [Images, setImages] = useState({
    1: null,
    2: null,
    3: null,
    4: null,
  });

  const [Inputs, setInputs] = useState({
    roomType: '',
    pricePerNight: 0,
    amenities: {
      'Free WiFi': false,
      'Free Breakfast': false,
      'Free Service': false,
      'Mountain View': false,
      'Pool Acccess': false,
    }
  });
  return (
    <form>
      <Title align='left' font='outfit' title='Add Room' subTitle='Fill in the details carefully and accurate room details, pricing, and amenities, to enhance the user booking experience.'/>
      {/* Upload Area For Images */}
      <p className='text-gray-800 mt-10'>Images</p>
      <div className='flex gap-4 my-2 flex-wrap justify-items-start'>
        {Object.keys(Images).map((key) =>(
          <label htmlFor={`roomImage${key}`} key={key}>
            <img className='max-h-10 cursor-pointer opacity-80'
            src={Images[key] ? URL.createObjectURL(Images[key]) : assets.uploadArea} alt="" />
            <input type="file" accept='image/*' id={`roomImage${key}`} hidden onChange={e=> setImages({...Images, [key]: e.target.files[0]})}/>
          </label>
        ))}
      </div>

      <div className='w-full flex flex-wrap gap-4 mt-4'>
          <div className='flex-1 min-w-[150px]'>
              <p className='text-gray-800 mt-4'>Room Type</p>
              <select className='border opacity-70 border-gray-300 mt-1 rounded p-2 w-full' value={Inputs.roomType} onChange={e=> setInputs({...Inputs, roomType: e.target.value})} >
               
                <option value="">Select Room Type</option>
                <option value="Sigle Bed">Sigle Bed</option>
                <option value="Double Bed">Double Bed</option>
                <option value="Luxury Room">Luxury Room</option>
                <option value="Family Suite">Family Suite</option>
              </select>
          </div>
          
          <div className='min-w-[120px]'>
              <p className='mt-4 text-gray-800'>
                Price <span className='text-xs'>/night</span>
              </p>

              <input type="number" placeholder='0' className='border border-gray-300 mt-1 rounded p-2 w-full ' value={Inputs.pricePerNight} onChange={e => setInputs({...Inputs, pricePerNight: e.target.value})}/>
          </div>
      </div>

      <p className='text-gray-800 mt-4'>Amenities</p>
      <div className='flex flex-col flex-wrap mt-1 text-gray-400 max-w-sm '>
          {Object.keys(Inputs.amenities).map((amenity, index)=>(
            <div key={index}>
                <input type="checkbox" className='' id={`amenities${index+1}`} checked={Inputs.amenities[amenity]} onChange={()=>setInputs({...Inputs, amenities: {...Inputs.amenities, [amenity]: !Inputs.amenities [amenity]}})}/>
                <label htmlFor={`amenities${index+1}`}>{amenity}</label>
            </div>
          ))}
      </div>

      <button className='bg-primary text-white px-8 py-2 rounded mt-2 lg:mt-0 cursor-pointer'>
        Add Room
      </button>
    </form>
  )
}

export default AddRoom
