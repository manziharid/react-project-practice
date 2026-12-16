import Image from "/src/image/home-img.png";


export default function Home() {
  return (
    <>
     
    <div
      style={{ backgroundImage: `url(${Image})` }}
      className="h-[483px] w-full bg-cover bg-center bg-no-repeat">
      
    </div>
    <Footer />
    </>
    
  );
}
