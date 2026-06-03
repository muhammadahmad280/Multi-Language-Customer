import React from 'react'
import Navbar from '../components/Navbar'
import Text from '../components/Text'
// import Ready from '../components/Ready'
import Footer from '../components/Footer'
import Social from '../components/Social'
import Support from '../components/Support'
import Stats from '../components/Stats'
// import Trusted from '../components/Trusted'


import Features from '../page/Features'
import Dashboard from '../page/Dashboard'
import Pricing from '../page/Pricing'


// import Contact from '../page/Contact'





const Home = () => {
  return (
    <div>
      <Navbar/>
      <Text/>
      <Social/>
      <Support/>
      <Stats/>
      {/* <Trusted/> */}
      <Features/>
      <Demo/>
      <Dashboard/>
      <Pricing/>
      {/* <Contact/> */}


      {/* <Ready/> */}
      <Footer/>
    </div>
  )
}

export default Home