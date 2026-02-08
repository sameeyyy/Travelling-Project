import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "../Components/Navbar"
import Packages from "../Pages/Packages"
import AboutUs from "../Pages/About"
import Contact from "../Pages/Contact"
import Home from "../Pages/Home"

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      
    
      <Routes>
     
        <Route path="/" element={<Home />} />
        <Route path="/packages" element={<Packages />} />
        
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
