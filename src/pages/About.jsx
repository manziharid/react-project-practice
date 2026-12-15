import Image from "/src/image/home-img.png";
import  Header from "./Header.jsx";
import  Footer from  "./footer.jsx";


export default function About(){
    return(
        <>
        <Header />

           <div
                 style={{ backgroundImage: `url(${Image})` }}
                 className="h-[246px] w-full bg-cover bg-center bg-no-repeat">
                 
               </div>
               <div>
                    <div className="bg-[#FFF7ED] text-[#161616] antialiased">
                    <div className="max-w-xl mx-auto px-6 py-10">

                    <h1 class="text-3xl sm:text-4xl font-bold leading-tight tracking-tight mb-6">
                    Don’t squeeze in a sedan when you could relax in a van.
                    </h1>


                    <div class="space-y-5 text-base font-medium leading-relaxed text-[#161616] mb-12">
                    <p>
                    Our mission is to enliven your road trip with the perfect travel van
                    rental. Our vans are recertified before each trip to ensure your travel
                    plans can go off without a hitch.
                    <br />
                    (Hitch costs extra 😉)
                    </p>

                    <p>
                    Our team is full of vanlife enthusiasts who know firsthand the magic of
                    touring the world on 4 wheels.
                    </p>
                    </div>

                    <section class="bg-[#FFCC8D] rounded-md px-8 py-9">
                    <h2 class="text-2xl font-bold leading-snug mb-6">
                    Your destination is waiting.<br />
                    Your van is ready.
                    </h2>

                    <a
                    href="#vans"
                    class="inline-block bg-[#161616] hover:bg-neutral-800 transition-colors text-white text-sm font-bold px-6 py-3.5 rounded-lg"
                    >
                    Explore our vans
                    </a>
                    </section>
                    </div>
                    </div>
               </div>
               < Footer />
        </>
    )
}