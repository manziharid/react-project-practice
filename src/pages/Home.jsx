import Image from "/src/image/home-img.png";
import  Header from "./Header.jsx";
import  Footer from  "./footer.jsx";

export default function Home() {
  return (
    <>
     <Header />
    <div
      style={{ backgroundImage: `url(${Image})` }}
      className="h-[483px] w-full bg-cover bg-center bg-no-repeat">
      
    </div>
    <Footer />
    </>
    
  );
}
