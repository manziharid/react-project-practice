import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./pages/Header.jsx";
import Home from "./pages/Home.jsx";
import Footer from "./pages/footer.jsx";
import About from "./pages/About.jsx";
import Vans from "./pages/Vans.jsx";


export default function App() {
  return (
    <BrowserRouter>
  
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/vans" element={<Vans />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
