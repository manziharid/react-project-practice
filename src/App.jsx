import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Vans from "./pages/Vans.jsx";
import VansDetail from "./pages/vansDetail.jsx";
import Dashboard from "./pages/Host/Dashboard.jsx";
import Income from "./pages/Host/Income.jsx";
import Reviews from "./pages/Host/Reviews.jsx";
import HostLayout from "./components/HostLayout.jsx";


export default function App() {
  return (
    <BrowserRouter>
  
      
      <main>
        <Routes>
          <Route path="/" element={<Layout />} >
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/vans" element={<Vans />} />            
            <Route path="/vans/:id" element ={<VansDetail />} />
            <Route path="/host" element={<HostLayout/>}>
                <Route index element={<Dashboard/>}/>
                <Route path="/host/income" element={<Income/>} />
                <Route path="/host/reviews" element={<Reviews />} />
            </Route>
          </Route> 
        </Routes>
      </main>
    </BrowserRouter>
  );
}
