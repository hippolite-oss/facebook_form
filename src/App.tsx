
import './App.css'
import {Routes, Route } from 'react-router-dom';
import ConnexFacebook from './pages/connexfacebook';
import InscrFacebook from './pages/inscrfacebook';


function App() {
  

  return (
    <Routes>
      <Route path="/inscription" element={<InscrFacebook />} />
      <Route path="/" element={<ConnexFacebook />} />
    </Routes>
   
  )
}

export default App
