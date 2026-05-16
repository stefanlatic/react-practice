import Dashboard from "./components/Dashboard"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./views/Home"
import Jobs from "./views/Jobs"
import Contact from "./views/Contact"
import About from "./views/About"


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}
export default App