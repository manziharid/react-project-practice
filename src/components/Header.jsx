import { Link } from "react-router-dom";
export default function Header() {
  return (
    <>
    
    <header className="flex items-center justify-between w-full px-10 py-5 h-[85px]">
      <Link to="/" className="font-extrabold text-2xl tracking-tight text-black">
        #VANLIFE
      </Link>
      <nav className="flex items-center gap-6 font-medium text-gray-700">
        <Link to="/host" className="hover:underline hover:text-black">
          Host
        </Link>
        <Link to="/about" className="hover:underline hover:text-black">
          About
        </Link>
        <Link to="/vans" className="hover:underline hover:text-black">
          Vans
        </Link>
      </nav>
    </header>
    </>
  );
}
