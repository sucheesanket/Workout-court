import React from 'react'

const Fcontentt = () => {
  return (
    <div className='h-[90%] bg-ble-500 relative'>
      <img src="https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzR8fHNwb3J0c3xlbnwwfDB8MHx8fDA%3D" alt="" className='h-full w-full object-cover rounded-4xl p-6' />
      <div className='absolute top-60 left-80 text-white text-center'>
      <h5 className='font-normal text-6xl capitalize'>unleash your inner champion today. <br />all in one place.</h5>
      <p className='text-xl font-light mt-6'>join the ultimate women weightlifting experience - where passion meets performance. <br /> and every swing brings you closer to victory.</p>
      <h6 className='w-fit px-3 py-2 mt-4 absolute left-100 text-white font-light bg-white/20 backdrop-blur-md border border-white/30 rounded-full cursor-pointer p-6'>start your own journey</h6>
      </div>
      <div className='absolute flex items-center justify-center top-150 left-280 capitalize text-white'>
        <a className='px-3 py-2 rounded-full ' href="#">instagram<i class="ri-arrow-right-up-line"></i></a>
        <a className='px-3 py-2 rounded-full ' href="#">linkedIn<i class="ri-arrow-right-up-line"></i></a>
        <a className='px-3 py-2 rounded-full ' href="#">facebook<i class="ri-arrow-right-up-line"></i></a>
      </div>
      
    </div>
  )
}

export default Fcontentt
