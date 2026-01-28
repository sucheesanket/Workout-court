import { Drum, Dumbbell } from 'lucide-react'
import React from 'react'

const Thirdview = () => {
  return (
    <div>
      <div className='bg-pik-500 flex justify-between px-5 py-5'>
        <div className='h-80 w-100 bg-blue-400 rounded-2xl text-xl '>
            <p className='p-5'> <Dumbbell/></p>
            <p className='pl-5'>Professional hard courts with tournament-grade lighting & climate control - play in perfect conditions, in any season.</p>
            <p className='p-5 flex gap-4 items-center '><Drum/> <h6>Game Mode</h6></p>
        </div>
        <div className='h-80 w-100 bg-ble-800 rounded-2xl relative'>
            <img src="https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHdvcmtvdXR8ZW58MHwwfDB8fHww" alt="" className='h-full w-full object-cover rounded-2xl' />
            <p className='absolute top-2/3 left-30  text-white px-5 py-2 cursor-pointer text-sm bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6'>private & group lessons</p>
        </div>
        <div className='h-80 w-100 bg-gray-100 rounded-2xl text-xl'>
            <h1 className='font-semibold text-xl p-5'>100+ <br />Pro coaches</h1>
            <h6 className='pl-5 text-lg'>Certifies Professionals ready to boost your game from first serve to tournament level</h6>
            <p className='p-5 capitalize'>
                begginer- 55 <br /> intermediate - 40 <br /> advanced - 35
            </p>
        </div>
      </div>
    </div>
  )
}

export default Thirdview
