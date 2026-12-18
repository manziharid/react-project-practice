import { NavLink, Link } from "react-router-dom";
export default function Header() {
  return (
    <>
    
    <header className="flex items-center justify-between w-full px-10 py-5 h-[85px]">
      <Link to="/" className="font-extrabold text-2xl tracking-tight text-black}">
        #VANLIFE
      </Link>
      <nav className="flex items-center gap-6 font-medium text-gray-700">
        <NavLink to="/host" className={({isActive})=> isActive ? "font-bold text-red-700 tracking-tight" : "hover:underline hover:text-black"}>
          Host
        </NavLink>
        <NavLink to="/about" className={({isActive})=> isActive ? "font-bold text-red-700 tracking-tight" : "hover:underline hover:text-black"}>
          About
        </NavLink>
        <NavLink to="/vans" className={({isActive})=> isActive ? "font-bold text-red-700 tracking-tight" : "hover:underline hover:text-black"}>
          Vans
        </NavLink>
      </nav>
    </header>
    </>
  );
}
