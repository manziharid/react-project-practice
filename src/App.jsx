import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./pages/Header.jsx";
import Home from "./pages/Home.jsx";
import Footer from "./pages/footer.jsx";


export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Home />
      <Footer />
      <main>
        <Routes>
          <Route path="/" element={<h1>Home Page</h1>} />
          <Route path="/about" element={<h1>About Page</h1>} />
          {/* <Route path="/vans" element={<h1>Vans Page</h1>} /> */}
        </Routes>
      </main>
    </BrowserRouter>
  );
}
