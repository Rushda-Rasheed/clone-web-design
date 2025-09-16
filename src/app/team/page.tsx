"use client";

import Layout from '../../components/Layout';
import { syne } from "@/fonts";
import Image from "next/image";
const collaborators = [
  "_0013_cecilia.webp", "i42.jpg", "i12.webp", "_0013_cecilia.webp", "i42.jpg",
  "_0013_cecilia.webp", "i12.webp", "i42.jpg", "_0013_cecilia.webp", "i12.webp", 
  "_0013_cecilia.webp", "i42.jpg", "i12.webp", "_0013_cecilia.webp", "i42.jpg", "i12.webp",
  "_0013_cecilia.webp", "i42.jpg", "i12.webp", "_0013_cecilia.webp", "i42.jpg", "i12.webp",
  "_0013_cecilia.webp", "i42.jpg", "i12.webp", "_0013_cecilia.webp", "i42.jpg", "i12.webp",
];

const sections = [
  {
    title: "ANALYSIS",
    text: "They are in charge of orchestrating the capturing methodology, analyzing the requirements and communicating to the production areas of the company.",
  },
  {
    title: "DESIGN",
    text: "They create and standardize digital artifacts according to best practices that collaborate in the collection methodology and requirements analysis.",
  },
  {
    title: "DEVELOPMENT",
    text: "They apply software engineering techniques to create advanced technology effectively and efficiently.",
  },
  {
    title: "QUALITY",
    text: "They ensure that software features meet defined specifications or exceed expectations.",
  },
];
function buildRepeatedArray(base: string[], size: number) {
  const out: string[] = [];
  for (let i = 0; i < size; i++) {
    out.push(base[i % base.length]);
  }
  return out;
}


export default function TeamPage() {
  return (
    <Layout>
      <main className="min-h-screen text-[#4b4b4b] scroll-smooth">
        {/* HERO */}
        <section className="flex flex-col md:flex-row w-full min-h-screen md:min-h-[600px] z-30 relative">
          <div className="md:w-2/5 bg-[#0a0c23] text-white flex flex-col justify-end items-end px-8 lg:px-16 py-16 min-h-[50vh] md:min-h-[600px] relative z-30">
            <div className="max-w-[345px] text-left">
              <h6 className="uppercase synework text-3xl sm:text-4xl ml-3 lg:text-4xl font-bold leading-tight mb-8">
                OUR TEAM
              </h6>

<p className="mt-4 text-base sm:text-lg lg:text-xl leading-relaxed">
  We are a mix between {" "}
  <span
    className={`${syne.className} sm:text-2xl font-bold text-[#00cfff] uppercase`}
  >
    creatives
  </span>{" "}
  and{" "}
  <span
    className={`${syne.className} sm:text-2xl font-bold text-red-500 uppercase`}
  >
    experts
  </span>{" "}
in technology. We connect our skills to build robust, flexible, scalable and secure software solutions.

</p>

            </div>
          </div>

          <div
            aria-hidden
            className="hidden md:block absolute bottom-0 left-[40%] bg-[#0a0c23] z-70"
            style={{
              width: "12%",
              height: "100%",
              clipPath: "polygon(0 0, 100% 0, 15% 100%, 0% 100%)",
            }}
          />

          <div className="w-full md:w-3/5 relative flex flex-col items-center justify-start min-h-[50vh] md:h-[600px] bg-white lg:h-[600px] overflow-hidden">
               <img
                src="/menu-triangle.svg"
                alt="Pattern"
                        className="md:hidden md:block absolute bottom-0 right-0 max-w-[100] bg-white h-[900] lg:z-7 object-cover"


              /> 
                          <img
              src="/code--blue-bg.svg"
              alt="Code background"
                className="absolute right-0 inset-0 w-full h-full bg-red-500 z-5 object-cover right-190"

            />

                                    <div
              aria-hidden
              className="absolute top-0 right-[10%] h-full bottom-0 bg-[#1324a0] z-10 "
              style={{
                width: "100%",
                                height: "100%",

                                clipPath: "polygon(0 0, 80% 0, 100% 100%, 0% 100%)",

              }}
            />
                <img
      src="/koi-swimming.svg"
      alt="Koi"
      className="max-w-[300px] max-h-[600px] object-contain z-30 relative mt-20"
    />

          </div>
        </section>

     <section className="bg-white py-16 px-4">
  <div className="max-w-2xl mx-auto text-left md:text-center">
    <h2 className={`${syne.className}  md:text-center uppercase text-[#1324a0] text-xl md:text-2xl font-bold  leading-snug`}>
      A SUM OF{" "}
      <span className={`${syne.className} uppercase text-[#e6007a]`}>ENGINEERS</span>,{" "}
      <span className={`${syne.className} uppercase  text-[#e6007a]`}>ARTISTS</span>,{" "}
      <span className={`${syne.className} uppercase  text-[#e6007a] `}>ANALYSTS</span>{" "}
      AND{" "}
      <span className={`${syne.className} uppercase text-[#1324a0]`}>VISIONARIES</span>{" "}
      MAKE UP OUR TEAM.
    </h2>
    <p className="text-lg text-black-500 max-w-3xl mx-auto md:text-center text-left md:mx-auto">
      Divided by areas, but interconnected through well-defined processes, we integrate a robust
      engineering team capable of operating at breakneck speeds.
    </p>
  </div>
</section>




    <section className="bg-white py-16 px-4">
      <div className="max-w-7xl bg-gradient-to-r from-gray-50 to-gray-100 bg-grey-800 mx-auto flex flex-col gap-0">
        {sections.map((section, idx) => {
          const isReversed = idx % 2 !== 0;
          const imgs = buildRepeatedArray(collaborators, 12);

          return (
            <div
              key={idx}
              className={`flex flex-col md:flex-row gap-8 items-stretch ${
                isReversed ? "md:flex-row-reverse" : ""
              }`}
            >
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-0">
  {imgs.map((img, i) => (
    <div
      key={i}
      className={`
        aspect-square overflow-hidden bg-white     w-28 h-28 sm:w-32 sm:h-32 md:w-45 md:h-45 lg:w-58 lg:h-48

        ${(i % 2 === 0 || i % 2 === 1) ? "translate-y-8" : ""} 
      `}
    >
      <div className="w-full h-full group">
        <Image
          src={`/${img}`}
          alt={`collab-${i}`}
          width={600}
          height={600}
          className="w-full h-full object-cover transform transition duration-300 grayscale group-hover:grayscale-0 group-hover:scale-105"
          priority={false}
        />
      </div>
    </div>
  ))}
</div>

              <div className="flex flex-col justify-center w-full md:w-1/2 px-6">
                <h3 className="uppercase synework ml-5 text-[#1324a0] font-bold uppercase text-3xl mb-4">
                  {section.title}
                </h3>
                <p className="text-[#4b4b4b] text-lg leading-relaxed">
                  {section.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section> 
      </main>
    </Layout>
  );
}





