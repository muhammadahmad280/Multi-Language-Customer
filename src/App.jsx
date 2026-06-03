import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Text from './components/Text'
import Social from './components/Social'
import Support from './components/Support'
import Stats from './components/Stats'
import Features from './page/Features'
import Dashboard from './page/Dashboard'
import Pricing from './page/Pricing'
import Login from './page/Login'
import Contact from './page/Contact'
import ChatWidget from './components/ChatWidget'

// ── Protected Route: صرف logged-in users کے لیے ──
function ProtectedRoute({ children }) {
  const auth = localStorage.getItem('aether_auth');
  if (!auth) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

function App() {
  const location = useLocation();

  return (
    <div className='min-h-screen bg-[#020B2D] text-white'>

      <Routes>
        {/* Public routes — Navbar + Footer کے ساتھ */}
        <Route path="/" element={
          <>
            <Navbar />
            <Text />
            <Social />
            <Support />
            <Stats />
            <Footer />
          </>
        } />

        <Route path="/features" element={<><Navbar /><Features /><Footer /></>} />
        <Route path="/pricing"  element={<><Navbar /><Pricing /><Footer /></>} />
        <Route path="/contact"  element={<><Navbar /><Contact /><Footer /></>} />

        {/* Login page — بغیر Navbar/Footer */}
        <Route path="/login" element={<Login />} />

        {/* Protected Dashboard — صرف logged-in users */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

      </Routes>

      {location.pathname !== '/dashboard' && <ChatWidget />}

    </div>
  )
}

export default App

















// import React from 'react'
// import { Routes, Route, Outlet } from 'react-router-dom'

// import Navbar from './components/Navbar'
// import Footer from './components/Footer'

// import Text from './components/Text'
// import Social from './components/Social'
// import Support from './components/Support'
// import Stats from './components/Stats'
// import Features from './page/Features'
// import Dashboard from './page/Dashboard'
// import Contact from './page/Contact'


// const WebsiteLayout = () => {
//   return (
//     <>
//       <Navbar />
//       {/* <Outlet />  */}
//       <Footer />
//     </>
//   )
// }

// function App() {
//   return (
//     <div className='min-h-screen bg-[#020B2D] text-white'>
//       <Routes>
        
//         <Route element={<WebsiteLayout />}>
          
//           <Route
//             path="/"
//             element={
//               <>
//                 <Text />
//                 <Social />
//                 <Support />
//                 <Stats />
//               </>
//             }
//           />
          
         
//           <Route path="/features" element={<Features />} />
          
//         </Route>

       
//         <Route path="/dashboard" element={<Dashboard />} />

//         <Route path="/contact" element={<Contact />} />


//       </Routes>
//     </div>
//   )
// }

// export default App
