import { useState } from "react"
import { Routes, Route } from "react-router-dom"
import { Homepage } from "./Homepage"
import { About } from "./About"
import { ContactUs } from "./ContactUs"

function App() {

  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
      <Route path="about" element={<About />} />
      <Route path="contact-us" element={<ContactUs />} />
    </Routes>
  )
}

export default App
