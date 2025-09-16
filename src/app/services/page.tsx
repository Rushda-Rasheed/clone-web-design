"use client"; 

import Layout from "../../components/Layout";
import Link from "next/link";
import { useRef, useEffect ,useState} from "react";
import Image from "next/image";


export default function ServicesPage() {
  const services = [
    {
      href: "/services/consulting",
      image: "/images/consulting-icon.svg", 
      title: "Consulting",
      text: "Unlock your project's potential with strategic guidance. Our advanced techniques clarify business objectives before any development investment.",
    },
    {
      href: "/services/engineering",
      image: "/images/engineering-icon.svg", 
      title: "Engineering",
      text: "Empower your business with innovative engineering solutions, from initial concept to ongoing support, ensuring scalability and reliability.",
    },
    {
      href: "/services/teams",
      image: "/images/teams-icon.svg", 
      title: "Teams",
      text: "Our Teams services offer flexible, efficient technical staffing with highly skilled professionals, ensuring technical expertise and adaptability to your needs.",
    },

    
  ];
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const hoverQueue: number[] = [];
  let isAnimating = false;

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (window.innerWidth < 1024) return; // desktop only
      cardRefs.current.forEach((card) => {
        if (card) {
          const rect = card.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          const dx = event.clientX - centerX;
          const dy = event.clientY - centerY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const maxDistance = 200;
          const intensity = Math.max(0, (maxDistance - distance) / maxDistance);

          if (intensity > 0) {
            card.classList.add("show-hover");
          } else {
            card.classList.remove("show-hover");
          }
        }
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Mobile/iPad sequential hover
  useEffect(() => {
    if (window.innerWidth >= 1024) return; 

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = cardRefs.current.indexOf(entry.target as HTMLDivElement);
          if (entry.isIntersecting && !hoverQueue.includes(index)) {
            hoverQueue.push(index);
            runQueue();
          }
        });
      },
      { threshold: 0.5 }
    );

    cardRefs.current.forEach((card) => card && observer.observe(card));

    return () => observer.disconnect();
  }, []);

  function runQueue() {
    if (isAnimating || hoverQueue.length === 0) return;
    isAnimating = true;

    const currentIndex = hoverQueue.shift();
    const currentCard = cardRefs.current[currentIndex!];

    if (currentCard) {
      currentCard.classList.add("show-hover");
      setTimeout(() => {
        currentCard.classList.remove("show-hover");
        isAnimating = false;
        runQueue(); 
      }, 800);
    }
  }


  return (
    <Layout>

      <main className="min-h-screen text-[#4b4b4b]">
        
        <section className="flex flex-col md:flex-row w-full min-h-screen md:min-h-[600px]">
          <div className=" md:w-2/5 bg-[#0a0c23] text-white flex flex-col justify-end items-end px-8 sm:px-8 lg:px-16 py-16 md:px-16 py-10 md:py-16 min-h-[50vh] md:min-h-[600px]">
          
                  <div className="max-w-[345px] text-left">

              <div className="max-w-xl">

              <h6 className="synework text-3xl sm:text-4xl lg:text-4xl font-bold leading-tight ml-2 mb-4">
                SERVICES
              </h6>
              <p className="text-base sm:text-lg lg:text-xl leading-relaxed">
                As a{" "}
                <span className="synework sm:text-2xl font-bold text-red-500 uppercase">
                  REAL ALTERNATIVE
                </span>{" "}
                to{" "}
                <span className="synework sm:text-2xl font-bold text-[#00cfff] uppercase">
                  STAFF-AUGMENTATION
                </span>
                , we design custom software development services for companies with
                technology needs of any degree of complexity and timelines of any
                demand.
              </p>
            </div>
                </div>
                    </div>



          <div className="w-full md:w-3/5 relative flex flex-col items-center justify-start bg-[#00cfff] min-h-[50vh] md:min-h-[600px] p-0">
            <div className="absolute inset-0 bg-[#00cfff]"></div>

          <div className="md:basis-[60%] bg-[#00cfff] flex items-center justify-center relative">
            <img
              src="/dragonServices.svg"
              alt="Dragon Illustration"
              className="w-full h-full object-contain md:object-cover"
            />


            <div className="absolute bg-[#ff3366] rounded-full blur-3xl opacity-70 -z-10
              w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px]">
            </div>
              </div>

          </div>
        </section>




        <section className="px-6 lg:px-20 py-16  text-center bg-white">

          <p className="text-base sm:text-lg mt-20 mb-2 text-black">
            We specialize in building
          </p>
          <h3
            className="synework text-xl sm:text-2xl font-bold uppercase text-[#0a0c23] mb-3"
         >
            SOFTWARE SOLUTIONS FROM SCRATCH,
          </h3>
          <p className="text-sm sm:text-base max-w-2xl mb-15 mx-auto text-black leading-relaxed">
            so our services cover all phases of the software life cycle.
            <br />
            Our methodologies provide the greatest possible flexibility while
            keeping deliverables, timelines and costs under control.
          </p>
        </section> 



<section> 
<div className="py-3 bg-white px-0">
  <div className="grid gap-5 max-w-6xl grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 mx-auto">
    {services.map((service, index) => (
      <Link key={service.title} href={service.href}> 
<div
  ref={(el) => void (cardRefs.current[index] = el)}
  className={`services-card bg-white border border-gray-200 
    p-6 sm:p-8 flex flex-col items-start text-left 
    transition-all duration-300 cursor-pointer
    min-h-[295px] sm:min-h-[325px] lg:min-h-[340px] 
    w-[90%] sm:w-[98%] lg:w-full mx-auto`}
>

          <div className="mb-4 sm:mb-5 w-7 h-7">
<img
  src={service.image}
  alt={service.title}
  className="w-full h-full object-contain transition-all duration-300"
/>
          </div>

          <h3 className="mt-2 synework uppercase text-[#1e1e1e] ml-2 text-2xl sm:text-2xl font-bold mb-3 transition-colors duration-300 group-hover:text-white">
            {service.title}
          </h3>

          <p className="mt-2 text-sm sm:text-base leading-relaxed flex-1 text-[#0b0e29] transition-colors duration-300  group-hover:text-white">
            {service.text}
          </p>

          <div className=" w-5 h-5 sm:w-6 sm:h-6 transition-all duration-300 group-hover:brightness-0 group-hover:invert">
            <img
              src="/images/arrow-right--pink.svg"
              alt="Arrow Right"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </Link>
    ))}
  </div>

<style jsx>{`
  .services-card.show-hover {
    background-color: #ef4444 !important; /* Pink hover */
    border-color: #ef4444 !important;
  }
  .services-card.show-hover h3,
  .services-card.show-hover p {
    color: white !important;
  }
  .services-card.show-hover img {
    filter: brightness(0) invert(1); /* White icons */
  }
`}</style>
</div>

</section> 

      </main>
    </Layout>
  );
}






