import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-re-500 flex items-center justify-evenly h-[10%] text-lg capitalize'>
      <div className='pr-10 font-semibold text-2xl'>
        <a href="#">Workout courts</a>
      </div>
      <div className='flex gap-20 items-center font- justify-center'>
        <a href="#" className='px-3 py-1.5 border bg-transparent rounded-full'>About Us</a>
        <a href="#">Services</a>
        <a href="#">coaches</a>
        <a href="#">events</a>
        <a href="#">contacts</a>
        </div>
      <div className='pl-10'>
        <a href="#" className='px-3 py-1.5 bg-black text-white font-light rounded-full'>book now <i class="ri-arrow-right-up-line"></i></a>
      </div>
    </div>
  )
}

export default Navbar
