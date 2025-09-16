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
  { id: "ai-agent", href: "/solutions/ai-agent", image: "/solutions/headset.svg", title: "AI Agent", desc: "Developing AI agents that automate tasks, enhance customer experiences, and improve operational efficiency.", accent: "#1e40af" },
  { id: "art-marketplace", href: "/solutions/art-marketplace", image: "/solutions/palette.svg", title: "Art Marketplace", desc: "Creating digital platforms for artists and buyers, integrating blockchain for secure transactions and promoting creativity.", accent: "#ef4444" },
  { id: "auction-app", href: "/solutions/auction-app", image: "/solutions/gavel.svg", title: "Auction App", desc: "Developing secure, efficient auction applications that handle transactions in conventional and cryptocurrency.", accent: "#1e40af" },
  { id: "booking-system", href: "/solutions/booking-system", image: "/solutions/bed.svg", title: "Booking System", desc: "Creating custom booking systems to enhance scheduling, accessibility, and reservation management for various sectors.", accent: "#ef4444" },
  { id: "crm", href: "/solutions/crm", image: "/solutions/book-marked.svg", title: "CRM", desc: "Designing customized CRM solutions to manage customer relationships, improve service, and boost sales.", accent: "#1e40af" },
  { id: "cloud-infrastructure", href: "/solutions/cloud-infrastructure", image: "/solutions/cloud.svg", title: "Cloud Infrastructure", desc: "Building robust cloud infrastructure to ensure scalability, reliability, and security for modern applications and services.", accent: "#ef4444" },
  { id: "data-platform", href: "/solutions/data-platform", image: "/solutions/chart-bar.svg", title: "Data Platform", desc: "Building data analytics platforms to transform large data volumes into actionable insights using advanced technologies.", accent: "#1e40af" },
  { id: "digital-brand", href: "/solutions/digital-brand", image: "/solutions/stamp.svg", title: "Digital Brand", desc: "Providing comprehensive digital branding solutions to strengthen your brand’s identity, enhance online presence, and drive customer engagement.", accent: "#ef4444" },
  { id: "document-manager", href: "/solutions/document-manager", image: "/solutions/file.svg", title: "Document Manager", desc: "Implementing customized document management systems to optimize organization, improve accessibility, and ensure regulatory compliance.", accent: "#1e40af" },
  { id: "ecommerce", href: "/solutions/ecommerce", image: "/solutions/shopping-cart.svg", title: "E-Commerce", desc: "Developing custom e-commerce platforms to increase sales, expand markets, and improve user shopping experiences.", accent: "#ef4444" },
  { id: "erp-integrations", href: "/solutions/erp-integrations", image: "/solutions/binoculars.svg", title: "ERP Integrations", desc: "Implementing ERP integrations to streamline operations, enhance efficiency, and support strategic business goals.", accent: "#1e40af" },
  { id: "engineering-team", href: "/solutions/engineering-team", image: "/solutions/users.svg", title: "Engineering Team", desc: "Enhance tech capabilities with our Engineering Teams, ensuring you have the best talent on board.", accent: "#ef4444" },
  { id: "hr-system", href: "/solutions/hr-system", image: "/solutions/briefcase.svg", title: "HR System", desc: "Developing customized HR systems to simplify personnel administration, improve efficiency, and ensure regulatory compliance.", accent: "#1e40af" },
  { id: "mobile-app", href: "/solutions/mobile-app", image: "/solutions/tablet-smartphone.svg", title: "Mobile App", desc: "Crafting intuitive and high-performance mobile applications tailored to meet diverse user needs and drive engagement.", accent: "#ef4444" },
  { id: "saas-unicorn", href: "/solutions/saas-unicorn", image: "/solutions/star.svg", title: "SaaS Unicorn", desc: "Creating scalable SaaS platforms for entrepreneurs, integrating advanced technologies, reducing costs, and ensuring rapid time-to-market.", accent: "#1e40af" },
  { id: "social-network", href: "/solutions/social-network", image: "/solutions/message-circle.svg", title: "Social Network", desc: "Creating secure, visually appealing social media platforms with advanced features to effectively connect and engage users.", accent: "#ef4444" },
  { id: "telehealth", href: "/solutions/telehealth", image: "/solutions/heart-pulse.svg", title: "Telehealth Solutions", desc: "Designing and delivering cutting-edge telehealth solutions to enhance patient care, streamline workflows, and improve accessibility.", accent: "#1e40af" },
  { id: "web3-project", href: "/solutions/web3-project", image: "/industries/web3-industry-icon.svg", title: "Web3 Project", desc: "Developing innovative Web3 projects that leverage blockchain technology to create decentralized and secure digital solutions.", accent: "#ef4444" },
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
              <h6 className="uppercase synework text-3xl sm:text-4xl ml-3 lg:text-4xl font-bold leading-tight mb-8">
                Solutions
              </h6>
              <p className="text-base sm:text-lg lg:text-xl leading-relaxed">
                Our diverse solutions leverage the latest technologies to help your business succeed in the digital era. From AI agents and blockchain marketplaces to cloud infrastructure and mobile apps, we have the expertise to bring your ideas to life and drive growth.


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
                <p className="mt-3 bg-white pb-20 text-base text-[#0b0e29] sm:text-xl max-w-4xl leading-relaxed">
We stay at the forefront of emerging trends and innovations to create opportunities aligned with your company's unique 
needs. Explore how we've empowered businesses across industries to achieve their goals.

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

