



"use client";
import Image from "next/image";
import Link from "next/link";
import Layout from "../components/Layout";
import { syne, plex } from "@/fonts";
import { useRef, useEffect ,useState, Key} from "react";


export default function HeroSection()



 {
  const industries = [
  {
    href: "/industries/art",
    image: "/industries/art-industry-icon.svg",
    title: "Art",
    text: "Elevate the art industry with innovative solutions that connect artists and buyers, streamline operations, and enhance creativity.",
    hoverColor: "bg-blue-800", 
  },
  {
    href: "/industries/entertainment",
    image: "/industries/entertainment-industry-icon.svg",
    title: "Entertainment",
    text: "Transform entertainment with cutting-edge technology, enhancing user experience, content delivery, and audience engagement.",
    hoverColor: "bg-red-500", 

  },
  {
    href: "/industries/healthcare",
    image: "/industries/healthcare-industry-icon.svg",
    title: "Healthcare",
    text: "Improve healthcare delivery with secure, efficient solutions that connect patients and providers, streamline workflows, and enhance patient care.",
   hoverColor: "bg-blue-800", 
  },
  {
    href: "/industries/insurance",
    image: "/industries/insurance-industry-icon.svg",
    title: "Insurance",
    text: "Optimize insurance processes with tailored solutions that improve customer service, streamline claims processing, and enhance data management.",
          hoverColor: "bg-red-500", 
   
  },
  {
    href: "/industries/legal",
    image: "/industries/legal-industry-icon.svg",
    title: "Legal",
    text: "Support the legal industry with technology that improves case management, document automation, and client communication.",
    hoverColor: "bg-blue-800", 
  },
  {
    href: "/industries/logistics",
    image: "/industries/logistics-industry-icon.svg",
    title: "Logistics",
    text: "Enhance logistics operations with advanced technology that improves supply chain management, inventory tracking, and delivery efficiency.",
           hoverColor: "bg-red-500", 

  },
  {
    href: "/industries/pharma",
    image: "/industries/pharma-industry-icon.svg",
    title: "Pharma",
    text: "Drive innovation in the pharmaceutical industry with solutions that enhance research, streamline production, and ensure regulatory compliance.",
  hoverColor: "bg-blue-800", 
  },
  {
    href: "/industries/real-estate",
    image: "/industries/real-estate-industry-icon.svg",
    title: "Real Estate",
    text: "Enhance real estate operations with technology that improves property management, client engagement, and transaction processes.",
           hoverColor: "bg-red-500", 

  },
  {
    href: "/industries/retail",
    image: "/industries/retail-industry-icon.svg",
    title: "Retail",
    text: "Transform retail with solutions that enhance customer engagement, optimize inventory management, and improve sales processes.",
    hoverColor: "bg-blue-800", 
  },
  {
    href: "/industries/tourism",
    image: "/industries/tourism-industry-icon.svg",
    title: "Tourism",
    text: "Revolutionize tourism with technology that enhances customer experiences, streamlines booking processes, and improves destination management.",
           hoverColor: "bg-red-500", 

  },
  {
    href: "/industries/web3",
    image: "/industries/web3-industry-icon.svg",
    title: "Web3",
    text: "Leverage Web3 technology to create decentralized applications, enhance security, and drive innovation in various sectors.",
  hoverColor: "bg-blue-800", 
  },
  {
    href: "/industries/wellness",
    image: "/industries/wellness-industry-icon.svg",
    title: "Wellness",
    text: "Promote wellness with solutions that enhance patient engagement, streamline service delivery, and improve health outcomes.",
           hoverColor: "bg-red-500", 

  },
  

];  
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (window.innerWidth < 1024) return; 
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



const hoverQueue: number[] = [];
let isAnimating = false;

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
const collaborators = [
  '_0013_cecilia.webp', 'i42.jpg', 'i12.webp', '_0013_cecilia.webp', 'i42.jpg',
  '_0013_cecilia.webp', 'i12.webp', 'i42.jpg', '_0013_cecilia.webp', 'i12.webp', 
   '_0013_cecilia.webp', 'i42.jpg', 'i12.webp',  '_0013_cecilia.webp', 'i42.jpg', 'i12.webp',
     '_0013_cecilia.webp', 'i42.jpg', 'i12.webp',  '_0013_cecilia.webp', 'i42.jpg', 'i12.webp',
      '_0013_cecilia.webp', 'i42.jpg', 'i12.webp',  '_0013_cecilia.webp', 'i42.jpg', 'i12.webp',
];
 


  return (
    <Layout>
      <section className="relative w-full bg-white overflow-hidden">

 <div className="hidden lg:block absolute right-0 top-0 h-full  w-1/2">
  <div className="absolute w-full h-full  flex justify-end z-20 top-0 lg:top-16 md:top-16 xl:top-40 2xl:top-17">
    <Image
      src="/images/dragon-home.svg"
      alt="Hero Dragon"
      fill
      className="object-contain object-center"
      priority
    />
  </div>

  <div className="absolute bg-gradient-to-r from-gray-50 to-gray-100 bottom-0 h-[50%] w-full">
    <Image
      src="/images/triangle-waves--cyan--left.svg"
      alt="Cyan Triangle"
      fill
      className="object-contain object-left"
    />
    <Image
      src="/images/triangle-code--blue--right.svg"
      alt="Blue Triangle"
      fill
      className="object-contain object-right"
    />
  </div>
</div> 



<div className="relative w-full min-h-[820px] bg-white flex flex-col md:flex-row overflow-hidden">
  <div className="w-full md:w-full lg:w-full sm:w-full flex flex-col justify-center px-6 sm:px-10 md:px-12 lg:px-20 py-12 text-[#0b0e29] z-10">

<h1
  className={`${syne.className} uppercase ml-5 mt-30 md:ml-10 lg:ml-10 xl:ml-2 2xl:ml-70 
    text-4xl sm:text-3xl lg:text-5xl font-extrabold 
    leading-[40px] sm:leading-[50px] md:leading-[70px] 
    [font-stretch:110%] [transform:scaleX(1.08)_scaleY(0.95)]`}
>
  We turn <br />
</h1>

<h1
  className={`${syne.className} uppercase ml-5 md:ml-10 lg:ml-10 xl:ml-2 2xl:ml-70 
    text-4xl sm:text-3xl lg:text-5xl font-extrabold 
    leading-[50px] sm:leading-[60px] md:leading-[70px] 
    [font-stretch:110%] [transform:scaleX(1.08)_scaleY(0.95)]`}
>
  your ideas into reality
</h1>


    <p
      className={`${plex.className} text-base text--[#0b0e29] sm:text-lg lg:text-xl leading-relaxed max-w-2xl 
      mb-60 sm:mb-2 md:mb-120 lg:mb-80 ml-2 sm:ml-1 md:ml-5 lg:ml-5 xl:ml-6 2xl:ml-60 sm:pt-2`}
    >
      We are strategic partners with businesses in different industries
      around the world, building innovative software solutions with our
      unique methodology and the most solid technology.
    </p>
  </div>
</div>







 <div className="lg:hidden w-full relative bg-grey-800 h-[500px] sm:h-[600px] md:h-[900px] flex justify-center items-center">

  <div className="absolute bg-gradient-to-r from-gray-50 to-gray-100 inset-0">
    <Image
      src="/images/triangle-waves--cyan--left.svg"
      alt="Cyan Triangle"
      fill
      className="object-contain object-left"
    />
    <Image
      src="/images/triangle-code--blue--right.svg"
      alt="Blue Triangle"
      fill
      className="object-contain object-right"
    />
  </div>

  <div className="relative w-full h-full z-20 flex justify-center items-start">
    <Image
      src="/images/dragon-home.svg"
      alt="Hero Dragon"
      fill
      className="object-cover object-center translate-y-[-50%]" 
      priority
    />
  </div>
</div> 


<div className="flex flex-col lg:flex-row min-h-[500px] md:min-h-[700px]  ">

  <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-10 lg:px-20 py-12 text-white bg-[#0a0c23] z-10">
    <div className="max-w-[375px] md:ml-40 ml-0 sm:ml-0 lg:ml-16 xl:ml-20 2xl:ml-65">
      <h2 className="text-xl sm:text-2xl  ml-3 md:mt-45 sm:mt-20  mt-40 lg:text-3xl font-bold mb-4 uppercase synework">
        Services
      </h2>
      <p className="text-base text-white sm:text-lg lg:text-xl leading-relaxed mb-6">
        As a{" "} 
        <span className="synework sm:text-2xl font-bold text-red-500 uppercase mx-2">
          REAL ALTERNATIVE
        </span>
        to{" "}
        <span className="synework sm:text-2xl font-bold text-[#00cfff] uppercase">
          STAFF-AUGMENTATION
        </span>
        ,{" "}
        <strong>
          we designed services ideal to build custom solutions of any
          level of complexity and timelines with any type of demand.
        </strong>
      </p>
      <Link href="/services">
        <button className="w-full lg:w-[175px] h-[40px] sm:w-full bg-[#ed245d] text-white font-normal text-[14px] leading-[24px] px-[15px] py-[8px] text-center transition hover:bg-[#c91c4a] cursor-pointer">
          See our services
        </button>
      </Link>
    </div>
  </div>
</div>

 
      </section>




<section className="bg-white pt-[160px]">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

    <div className="lg:flex lg:items-start lg:gap-10">
      <div className="text-left mb-6 lg:mb-0 lg:w-1/2">
        <h2 className="synework text-xl lg:ml-5 md:ml-7 ml-3 sm:text-[1.65rem] font-bold text-[#0b0e29] uppercase tracking-wide">
          Technologies
        </h2>
        <p className="mt-10 text-base text-[#0b0e29] sm:text-xl max-w-[460px] leading-relaxed">
          We apply three principles when choosing our technology: Agile, Cloud, and Open-Source.
        </p>
        <p className="mt-5 text-base text-[#0b0e29] sm:text-xl max-w-[460px] leading-relaxed">
          Our technology stack is kept organized and updated by software architects with decades of combined experience.
        </p>
      </div>

    </div>

    <div className="mt-10 grid md:max-w-[57.75rem] lg:max-w-[75%] pb-30 lg:ml-45 mx-auto justify-items-center gap-y-0 md:gap-y-4">
      {(() => {
        const templates = [
                        '". . . . . . a0 a1 a2 . a3 a4 a5 a6"',
          '". . . . a0 a1 a2 a2 . a3 a3 a4 a5 a6"',
          '"a0 a1 a2 . a3 a4 a5 . a6 a7 . a8 a8 a9"',
          '". . . a0 a1 a2 . a3 a4 . a5 a5 a6 a7"',
          '"a0 a1 a1 . a2 a3 a4 a4 a5 a6 a6 a7 a8 a8"',
          '". . . a0 a0 a1 a1 a2 . a3 a3 a4 a4 a5"',
        ];

        const rows = [
                        ["gcloud.svg", "aws.svg", "firebase.svg", "cloudflare.svg", "docker.svg", "kubernetes.svg", "ubuntu.svg"],

          ["rust.svg", "java.svg", "node.svg", "mysql.svg", "mariadb.svg", "postgresql.svg", "mongodb.svg"],
          ["vue.svg","react.svg","svelte.svg","html.svg","css.svg","javascript.svg","typescript.svg","figma.svg","rest.svg","graphql.svg"],
          ["spring.svg","gitlab.svg","github.svg","elasticsearch.svg","kibana.svg","apache-spark.svg","hadoop.svg","kafka.svg"],
          ["nginx.svg","apache.svg","tomcat.svg","gradle.svg","maven.svg","cordova.png","npm.svg","tezos.svg","cosmos.svg"],
          ["confluence.svg","postman.svg","jira.svg","openpay.svg","stripe.svg","shopify.svg"],
        ];

        return rows.map((logos, rowIndex) => (
          <div
            key={`row-${rowIndex}`}
            className="grid w-full items-center justify-items-center"
            style={{
              gridTemplateColumns: "repeat(14, minmax(0, 1fr))",
              gridTemplateAreas: templates[rowIndex],
            }}
          >
            {logos.map((logo, i) => (
              <div key={logo} className="grid place-items-center h-12 lg:h-10" style={{ gridArea: `a${i}` }}>
                <img
                  src={`/technologies/${logo}`}
                  alt={logo.replace(/\.(svg|png|jpg|jpeg)$/i, "")}
                  className="h-full w-auto object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        ));
      })()}
    </div>

  </div>
</section>




<section className="bg-white py-16 lg:pt-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex flex-col md:flex-row items-center justify-between mb-12">
      <div className="text-left">
        <h2 className="synework uppercase text-3xl ml-4 font-bold text-gray-900">Our Work</h2>
        <p className="mt-4 text-xl text-black max-w-[450] md:max-w-[450] lg:max-w-xl">
          From startups to enterprises, we've helped drive growth and innovation through custom software development.
        </p>
      </div>
      <a
        href="/en/work"
        className="mt-6 md:mt-10 inline-block text-base bg-[#ed245d] text-white px-3 py-2 hover:bg-red-700 transition self-start md:self-auto"
      >
        Go to Our Work
      </a>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">

      <a
        href="/en/work/real-state-crm"
        className="relative group block h-98 md:h-[500px] overflow-hidden"
      >
        <img
src="/images/avittat-thumbnail.webp"          alt="Avittat Project"
          className="w-full h-full object-cover group-hover:grayscale transition duration-500"
        />
        <div className="absolute bottom-0  left-0 w-full p-6 text-white group-hover:text-white z-500 transition">
<h3 className="synework uppercase text-xl lg:ml-5 ml-3 md:ml-3 font-bold">Avittat</h3> <p className="text-base mt-2">CRM</p>        </div>
      </a>

      <div className="grid grid-cols-1 gap-5">
        <a
          href="/work/medical-coach"
          className="relative group block md:h-60 h-98 overflow-hidden"
        >
          <img
src="/images/medical-coach-thumbnail.webp"           alt="Medical Coach"
            className="w-full h-full object-cover group-hover:grayscale transition duration-500"
          />
          <div className="absolute bottom-0 left-0 w-full p-6 text-white group-hover:text-white transition z-500">
<h3 className="synework uppercase text-xl lg:ml-5 ml-3 md:ml-3 font-bold">Medical Coach</h3> <p className="text-base mt-2">Telehealth</p>          </div>
        </a>

        <a
          href="/en/work/national-hospital-system" 
          className="relative group block h-98 md:h-60 overflow-hidden"
        >
          <img
src="/images/maypo-insights-logistics-thumbnail.webp"            alt="Maypo Insights Logistics"
            className="w-full h-full object-cover group-hover:grayscale transition duration-500"
          />
          <div className="absolute bottom-0 left-0 w-full p-6 text-white group-hover:text-white z-5000 transition">
            <h3 className="synework uppercase lg:ml-5 ml-3 md:ml-3 text-xl font-bold">Maypo Insights Logistics</h3> <p className="text-base mt-2">Cloud Infrastructure</p>
          </div>
        </a>
      </div>
    </div>
  </div>
</section>






<section className="bg-white lg:py-25 md;py-16 sm:py-16 py-2">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
      
      <div>
        <h2 
          className={`${syne.className} uppercase text-black ml-2 max-w-[490px] md:ml-3 lg:ml-10 xl:ml-2 2xl:ml-5 
    text-3xl sm:text-3xl lg:text-3xl font-extrabold 
    leading-[40px] sm:leading-[60px] md:leading-[40px] 
    [font-stretch:110%] [transform:scaleX(1.08)_scaleY(0.95)]`}
        >
          We drive solutions as Google Cloud partners
        </h2>
        <p className="mt-4 text-[#0b0e29] text-base md:text-lg max-w-lg leading-relaxed">
          We work with the best platforms to ensure quality and compliance. Being a certified Google Cloud partner backs our dedication to offering you the best.
        </p>
      </div>

      <div className="flex justify-center md:justify-end">
        <img
          src="/images/gcloud (1).svg"
          alt="Google Cloud Partner"
          className="w-64 h-64 object-contain"
          loading="lazy"
        />
      </div>

    </div>
  </div>
</section>


<section className="w-full bg-white py-12">
  <div className="container mx-auto px-4">
    <div className="text-center mt-10 ">
            <h2 className={`${syne.className} uppercase  text-2xl text-black md:text-3xl font-bold mb-4`}>

        Industries
      </h2>
      <p className="text-base md:text-lg text-[#0b0e29] max-w-[490] mx-auto ">
        We keep up with evolving trends and technologies that impact digital
        changes and offer opportunities depending on the type of company.
      </p>
    </div>
    </div>




<div className="py-16 bg-white px-4 sm:px-6 lg:px-12 xl:px-20">
  <div className="grid gap-5 max-w-6xl grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 mx-auto">
    {industries.map((industry, index) => (
      <Link key={industry.title} href={industry.href}>
        <div
          ref={(el) => void (cardRefs.current[index] = el)}
          className={`industry-card bg-white border border-gray-200 
            p-6 sm:p-8 flex flex-col items-start text-left 
            transition-all duration-300 cursor-pointer group 
            min-h-[295px] sm:min-h-[325px] lg:min-h-[340px] 
            w-[90%] sm:w-[98%] lg:w-full mx-auto hover:border-transparent ${industry.hoverColor}`}
        >
          <div className="mb-4 sm:mb-5 w-7 h-7">
            <img
              src={industry.image}
              alt={industry.title}
              className="w-full h-full object-contain transition-all duration-300 group-hover:brightness-0 group-hover:invert"
            />
          </div>

          <h3 className="mt-2 synework uppercase text-[#1e1e1e] ml-2 text-2xl sm:text-2xl font-bold mb-3 transition-colors duration-300 group-hover:text-white">
            {industry.title}
          </h3>

          <p className="mt-2 text-sm sm:text-base leading-relaxed flex-1 text-[#0b0e29] transition-colors duration-300  group-hover:text-white">
            {industry.text}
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
    .industry-card.show-hover {
      background-color: rgb(21, 60, 167) !important;
      color: white !important;
    }
    .industry-card.show-hover.bg-red-500 {
          background-color: #ef4444 !important; 

    }
    .industry-card.show-hover h3,
    .industry-card.show-hover p {
      color: white !important;
    }
    .industry-card.show-hover img {
      filter: brightness(0) invert(1);
    }
  `}</style>
</div>




</section>








<section className="relative bg-[#0b0e29] text-white overflow-hidden py-20 sm:py-24">
  <div className="lg:mt-40 mt-10 flex justify-center items-center mb-8">
    <img
      src="/koi-swimming.svg"
      alt="Koi"
      className="max-w-[300px] max-h-[600px] object-contain"
    />
  </div>

  <div className="relative z-10 mt-20 md:max-w-xl max-w-[320px] mx-auto text-center px-4 sm:px-6 lg:px-8">
    <p className="text-lg sm:text-xl md:text-[24px] leading-relaxed font-normal text-white">
      We are a mix between <br className="hidden sm:inline" />
      <strong className="synework uppercase text-[#00d0f6] font-bold uppercase">creatives</strong>
      <span> and </span>
      <strong className="synework uppercase text-[#ff0049] font-bold uppercase">experts</strong>
      <span> in </span>
      <br className="hidden sm:inline" />
      technology. We connect our skills to build robust, flexible,
      scalable and secure software solutions.
    </p>

    <div className="mt-6">
      <Link
        href="/about"
        className="inline-block bg-[#ed245d] text-white text-sm font-medium px-6 py-3 shadow-lg hover:bg-[#ff0049] transition-all"
      >
        Get to know us
      </Link>
    </div>
  </div>
</section>



<section className="bg-[#ebeae8] py-0 px-0">
  <div
    className="
      grid 
      w-full
      grid-cols-6 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-10 xl:grid-cols-11 2xl:grid-cols-12
      gap-0
    "
  >
    {collaborators.map((img: string, idx: number) => (
      <div
        key={idx}
        className="aspect-square w-full overflow-hidden bg-white"
      >
        <Image
          src={`/${img}`}
          alt={`Collaborator ${idx + 1}`}
          width={500}
          height={500}
          className="object-cover w-full h-full"
        />
      </div>
    ))}
  </div>
</section>






    </Layout>
  );
}




 
