import React from 'react'
import Firstview from './components/Firstview'
import Secondview from './components/Secondview'
import Thirdview from './components/Thirdview'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className='no-scrollbar h-screen overflow-y-scroll select-none'>
      <Firstview />
      <Secondview/>
      <Thirdview/>
      <Footer/>
    </div>
  )
}

export default App
