"use client";

import Layout from "../../components/Layout";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { syne, plex, robotoCondensed } from "@/fonts";

interface Industry {
  id: string;
  href: string;
  image: string;
  title: string;
  desc: string;
  accent: string;
}

export default function IndustriesPage() {
  const industries: Industry[] = [
    { id: "art", href: "/industries/art", image: "/industries/art-industry-icon.svg", title: "Art", desc: "Elevate the art industry with innovative solutions that connect artists and buyers, streamline operations, and enhance creativity.", accent: "#1e40af" },
    { id: "entertainment", href: "/industries/entertainment", image: "/industries/entertainment-industry-icon.svg", title: "Entertainment", desc: "Transform entertainment with cutting-edge technology, enhancing user experience, content delivery, and audience engagement.", accent: "#ef4444" },
    { id: "healthcare", href: "/industries/healthcare", image: "/industries/healthcare-industry-icon.svg", title: "Healthcare", desc: "Improve healthcare delivery with secure, efficient solutions that connect patients and providers, streamline workflows, and enhance patient care.", accent: "#1e40af" },
    { id: "insurance", href: "/industries/insurance", image: "/industries/insurance-industry-icon.svg", title: "Insurance", desc: "Optimize insurance processes with tailored solutions that improve customer service, streamline claims processing, and enhance data management.", accent: "#ef4444" },
    { id: "legal", href: "/industries/legal", image: "/industries/legal-industry-icon.svg", title: "Legal", desc: "Support the legal industry with technology that improves case management, document automation, and client communication.", accent: "#1e40af" },
    { id: "logistics", href: "/industries/logistics", image: "/industries/logistics-industry-icon.svg", title: "Logistics", desc: "Enhance logistics operations with advanced technology that improves supply chain management, inventory tracking, and delivery efficiency.", accent: "#ef4444" },
    { id: "pharma", href: "/industries/pharma", image: "/industries/pharma-industry-icon.svg", title: "Pharma", desc: "Drive innovation in the pharmaceutical industry with solutions that enhance research, streamline production, and ensure regulatory compliance.", accent: "#1e40af" },
    { id: "real-estate", href: "/industries/real-estate", image: "/industries/real-estate-industry-icon.svg", title: "Real Estate", desc: "Enhance real estate operations with technology that improves property management, client engagement, and transaction processes.", accent: "#ef4444" },
    { id: "retail", href: "/industries/retail", image: "/industries/retail-industry-icon.svg", title: "Retail", desc: "Transform retail with solutions that enhance customer engagement, optimize inventory management, and improve sales processes.", accent: "#1e40af" },
    { id: "tourism", href: "/industries/tourism", image: "/industries/tourism-industry-icon.svg", title: "Tourism", desc: "Revolutionize tourism with technology that enhances customer experiences, streamlines booking processes, and improves destination management.", accent: "#ef4444" },
    { id: "web3", href: "/industries/web3", image: "/industries/web3-industry-icon.svg", title: "Web3", desc: "Leverage Web3 technology to create decentralized applications, enhance security, and drive innovation in various sectors.", accent: "#1e40af" },
    { id: "wellness", href: "/industries/wellness", image: "/industries/wellness-industry-icon.svg", title: "Wellness", desc: "Promote wellness with solutions that enhance patient engagement, streamline service delivery, and improve health outcomes.", accent: "#ef4444" },
  ];

  const [active, setActive] = useState<string>(industries[0].id);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  const handleJump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActive(id);
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            if (id) setActive(id);
          }
        });
      },
      { root: null, rootMargin: "-30% 0px -60% 0px", threshold: 0.1 }
    );

    cardRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <Layout>
      <main className="min-h-screen text-[#4b4b4b] scroll-smooth">
        {/* Hero */}
        <section className="flex flex-col md:flex-row w-full md:min-h-[600px]">
          <div className="md:w-2/5 bg-[#0a0c23] text-white flex flex-col justify-end items-end px-8 lg:px-16 py-16 min-h-[50vh] md:min-h-[600px]">
            <div className="max-w-[345px] text-left">
              <h6 className="uppercase text-3xl sm:text-4xl lg:text-4xl font-bold leading-tight mb-4">
                Industries
              </h6>
              <p className="text-base sm:text-lg lg:text-xl leading-relaxed">
                Our history in diverse industries gives us the needed experience
                to understand your business and create software solutions that
                make your product successful.
              </p>
            </div>
          </div>
          <div className="w-full md:w-3/5 relative flex flex-col items-center justify-start min-h-[50vh] md:min-h-[600px] overflow-hidden">
            <img src="/images/wave.svg" alt="Wave Decoration" className="absolute bg-white inset-0 w-full h-full object-cover" />
            <img src="/images/circle--pink.svg" alt="Circle Decoration" className="absolute top-0 right-0 w-[400px] h-[400px] translate-x-1/3 -translate-y-1/3 object-contain z-10" />
            <div className="absolute bottom-0 left-0 w-full h-[100px] bg-[#00cfff]" />
          </div>
        </section>

        {/* Intro */}
        <section className="bg-white pt-[100px]">
          <div className="max-w-7xl mx-auto bg-white px-4 sm:px-6 lg:px-8">
            <div className="lg:flex bg-white lg:items-start lg:gap-10">
              <div className="text-left lg:mb-0">
                <h2 className="text-xl sm:text-[1.65rem] font-bold text-[#0b0e29] uppercase">
                  Every idea requires a custom solution
                </h2>
                <p className="mt-3 pb-20 bg-white text-base text-[#0b0e29] sm:text-xl leading-relaxed">
                  Learn more about how we help other businesses related to your industry.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="flex flex-col bg-white text-white md:flex-row w-full min-h-screen">
<nav className="hidden lg:block uppercase lg:w-1/3 text-white bg-white text-gray-700 p-5 sticky top-5 h-[calc(100vh-2rem)] overflow-y-auto border-r">
  <ul className="space-y-1.5 text-right">
    {industries.map((item) => (
      <li key={item.id}>
        <a
          href={`#${item.id}`}
          onClick={handleJump(item.id)}
          className={`block rounded-lg px-3.5 py-1.5 text-[16px] text-black font-medium leading-snug transition-all duration-200 ease-in-out cursor-pointer ${
            active === item.id
              ? "text-black"
              : "text-gray-400 hover:text-blue-900"
          }`}
        >
          {item.title}
        </a>
      </li>
    ))}
  </ul>
</nav>

 <div className="w-full lg:w-3/4 p-4 pt-25 md:pt-0 lg:p-6 bg-white space-y-10">
  {industries.map((item, index) => (
    <div key={item.id}>
      <section
        id={item.id}
        ref={(el) => { cardRefs.current[index] = el; }}
        className="group scroll-mt-28 lg:p-6 bg-white duration-200"
      >
        <div className="bg-white">
                    <div className="flex flex-col sm:flex-row items-left gap-4 flex md:items-center sm:gap-9 bg-white">

            <div className="w-10 h-10 flex-shrink-0 relative">
              <img
                src={item.image}
                alt={item.title}
                className="object-contain w-full h-full"
              />
            </div>
            <h3 className="text-2xl synework ml-4 md:ml-2 uppercase font-bold text-[#0b0e29]">
              {item.title}
            </h3>
          </div>

          <div className="mt-3 md:ml-20  bg-white flex flex-col gap-3">
  <p className="text-gray-600 lg:max-w-xl w-full">{item.desc}</p>



          <Link
            href={item.href}
            className={` inline-fle items-center font-medium   ${
              index === 0 ? "text-blue-900" : "text-black"
            } hover:text-blue-600 underline transition-colors`}
          >
            Learn more
          </Link>
        </div>
                </div>

      </section>

      {index !== industries.length - 1 && (
        <div className="h-px bg-gray-200 my-8"></div>
      )}
    </div>
  ))}
</div> 




                </div>

      </main>
    </Layout>
  );
}

