"use client";

import Layout from "../../../components/Layout";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    FaArrowRight,
    FaProjectDiagram,
    FaLaptopCode,
    FaTools,

} from "react-icons/fa";
import { syne } from "@/fonts";



export default function EngineeringPage() {
    const router = useRouter();
    const subServices = [
        {
            href: "/services/engineering/proof-of-concept",
            icon: <FaProjectDiagram className="w-12 h-12 text-red-500 group-hover:text-white transition-colors duration-300" />,
            title: "Proof of Concept",
            text: "Validate your ideas quickly and effectively. This service tests feasibility and functionality, reducing risks before full-scale development.",
        },
        {
            href: "/services/engineering/software-development",
            icon: <FaLaptopCode className="w-12 h-12 text-red-500 group-hover:text-white transition-colors duration-300" />,
            title: "Software Development",
            text: "Deliver scalable, high-performance software solutions tailored to unique business requirements, ensuring growth and operational excellence.",
        },
        {
            href: "/services/engineering/maintenance-and-support",
            icon: <FaTools className="w-12 h-12 text-red-500 group-hover:text-white transition-colors duration-300" />,
            title: "Maintenance and Support",
            text: "Provide ongoing updates, troubleshooting, and enhancements to keep software systems robust, secure, and up-to-date.",
        },
    ];

    return (
        // <Layout>
        //     <Head>
        //         <link
        //             href="https://fonts.googleapis.com/css2?family=Syne:wght@700&display=swap"
        //             rel="stylesheet"
        //         />
        //     </Head>

        //     <main className="font-['Inter'] text-[#4b4b4b] bg-white">

        //         <section className="bg-black">
        //             <div className="px-5 sm:px-6 mt-6 lg:px-10 py-3 max-w-6xl pt-4 mx-auto">
        //                 <button
        //                     onClick={() => router.back()}
        //                     className="inline-flex items-center gap-3 group cursor-pointer"
        //                     aria-label="Go back"
        //                     title="Go back"
        //                     style={{ paddingTop: '4px', paddingBottom: '4px' }}
        //                 >
        //                     <span className="relative inline-flex h-6 w-8 items-center justify-center rounded-md bg-[#101010] transition-transform group-hover:scale-105">
        //                         <svg
        //                             xmlns="http://www.w3.org/2000/svg"
        //                             className="h-5 w-5 text-white"
        //                             fill="none"
        //                             viewBox="0 0 24 24"
        //                             stroke="currentColor"
        //                             strokeWidth={2}
        //                         >
        //                             <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        //                         </svg>
        //                     </span>
        //                     <span
        //                         className="text-sm font-bold text-white"
        //                         style={{
        //                             fontFamily: "'Syne', sans-serif",
        //                             fontVariationSettings: "'wght' 700, 'wdth' 150",
        //                         }}
        //                     >
        //                         Go Back
        //                     </span>
        //                 </button>
        //             </div>
        //         </section>


        //         {/* Hero Section */}
        //         <section className="bg-white text-black px-5 sm:px-6 lg:px-10">
        //             <div className="max-w-6xl mx-auto rounded-2xl overflow-hidden">
        //                 <div className="px-6 sm:px-8 lg:px-12 py-10 sm:py-14">
        //                     <div className="max-w-5xl">
        //                         <span
        //                             className="block text-lg md:text-xl text-red-700 opacity-90 font-bold"
        //                             style={{
        //                                 fontFamily: "'Syne', sans-serif",
        //                                 fontVariationSettings: "'wght' 700, 'wdth' 150",
        //                             }}
        //                         >
        //                             Services
        //                         </span>
        //                         <h1
        //                             className="mt-2 text-4xl sm:text-5xl lg:text-6xl tracking-tight uppercase font-bold"
        //                             style={{
        //                                 fontFamily: "'Syne', sans-serif",
        //                                 fontVariationSettings: "'wght' 700, 'wdth' 150",
        //                             }}
        //                         >
        //                             Engineering
        //                         </h1>
        //                     </div>
        //                 </div>

        //                 <div className="relative h-[250px] sm:h-[320px] bg-[#e6f5ff]">
        // <img
        //     src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80"
        //     alt="Engineering cover"
        //     className="absolute inset-0 h-full w-full object-cover"
        // />
        //                 </div>
        //             </div>
        //         </section>



        //         {/* Content Section */}
        //         <section
        //             className="px-5 sm:px-6 lg:px-10 pt-12 lg:pt-16"
        //             style={{
        //                 fontFamily: "'Syne', sans-serif",
        //                 fontVariationSettings: "'wght' 400, 'wdth' 120",
        //             }}
        //         >
        //             <div className="max-w-6xl mx-auto grid grid-cols-12 gap-6">
        //                 <div className="col-span-12 md:col-span-2" />
        //                 <div className="col-span-12 md:col-span-9 pr-16">
        //                     <p className="text-lg leading-8 text-[#4b4b4b]">
        //                         Empower your business with innovative engineering solutions, from initial concept to ongoing support, ensuring scalability and reliability.
        //                     </p>
        //                 </div>
        //                 <div className="hidden md:block col-span-1" />
        //             </div>

        //             {/* What We Offer */}
        //             <div className="max-w-6xl mx-auto grid grid-cols-12 gap-6 mt-16">
        //                 <div className="col-span-12 md:col-span-2" />
        //                 <div className="col-span-12 md:col-span-9 pr-16">
        //                     <h2 className="mb-4 text-[28px] font-bold text-black leading-[36px] uppercase">
        //                         What We Offer
        //                     </h2>
        //                     <div className="h-[2px] w-full bg-gray-200 mb-8" />

        //                     <div className="space-y-10">
        //                         <div>
        //                             <h3 className="text-xl font-semibold text-black">Proof of Concept</h3>
        //                             <p className="mt-2 text-lg leading-8 text-[#4b4b4b]">
        //                                 Validate your ideas quickly and effectively. This service tests feasibility and functionality, reducing risks before full-scale development.
        //                             </p>
        //                         </div>

        //                         <div>
        //                             <h3 className="text-xl font-semibold text-black">Epic Development</h3>
        //                             <p className="mt-2 text-lg leading-8 text-[#4b4b4b]">
        //                                 Deliver scalable, high-performance software solutions tailored to unique business requirements, ensuring growth and operational excellence.
        //                             </p>
        //                         </div>

        //                         <div>
        //                             <h3 className="text-xl font-semibold text-black">Maintenance and Support</h3>
        //                             <p className="mt-2 text-lg leading-8 text-[#4b4b4b]">
        //                                 Provide ongoing updates, troubleshooting, and enhancements to keep software systems robust, secure, and up-to-date.
        //                             </p>
        //                         </div>
        //                     </div>
        //                 </div>
        //                 <div className="hidden md:block col-span-1" />
        //             </div>

        //             {/* Key Benefits */}
        //             <div className="max-w-6xl mx-auto grid grid-cols-12 gap-6 mt-16">
        //                 <div className="col-span-12 md:col-span-2" />
        //                 <div className="col-span-12 md:col-span-9 pr-16">
        //                     <h2 className="mb-4 text-[28px] font-bold text-black leading-[36px] uppercase">
        //                         Key Benefits
        //                     </h2>
        //                     <div className="h-[2px] w-full bg-gray-200 mb-8" />

        //                     <div className="space-y-10">
        //                         <div>
        //                             <h3 className="text-xl font-semibold text-black">Accelerated Development</h3>
        //                             <p className="mt-2 text-lg leading-8 text-[#4b4b4b]">
        //                                 Speed up the development process with agile methodologies and rapid prototyping, reducing time-to-market for your solutions.
        //                             </p>
        //                         </div>

        //                         <div>
        //                             <h3 className="text-xl font-semibold text-black">High-Quality Solutions</h3>
        //                             <p className="mt-2 text-lg leading-8 text-[#4b4b4b]">
        //                                 Ensure robust, scalable, and high-performance software solutions that meet your specific business requirements.
        //                             </p>
        //                         </div>

        //                         <div>
        //                             <h3 className="text-xl font-semibold text-black">Continuous Improvement</h3>
        //                             <p className="mt-2 text-lg leading-8 text-[#4b4b4b]">
        //                                 Benefit from ongoing support and maintenance to keep your software up-to-date, secure, and performing at its best.
        //                             </p>
        //                         </div>

        //                         <div>
        //                             <h3 className="text-xl font-semibold text-black">Risk Reduction</h3>
        //                             <p className="mt-2 text-lg leading-8 text-[#4b4b4b]">
        //                                 Minimize risks through thorough validation and testing at every stage of the development process.
        //                             </p>
        //                         </div>

        //                         <div>
        //                             <h3 className="text-xl font-semibold text-black">Expert Collaboration</h3>
        //                             <p className="mt-2 text-lg leading-8 text-[#4b4b4b]">
        //                                 Work with a team of experienced engineers who provide valuable insights and expertise, ensuring successful project outcomes.
        //                             </p>
        //                         </div>

        //                         <div>
        //                             <h2 className="text-3xl font-bold uppercase text-black">
        //                                 Transform Your Ideas into Reality
        //                             </h2>
        //                             <p className="mt-4 text-lg leading-8 mb-12 text-[#4b4b4b]">
        //                                 Empower your projects with our engineering expertise, ensuring innovative solutions and successful outcomes.
        //                             </p>
        //                         </div>
        //                     </div>
        //                 </div>
        //                 <div className="hidden md:block col-span-1" />
        //             </div>
        //         </section>
        <Layout>

            <main className="font-['Inter'] text-[#4b4b4b] bg-white">

                <section className="bg-black">
                    <div className="px-5 sm:px-6 mt-3 lg:px-5 py-1 max-w-6xl pt-4 mx-auto">

                        <button
                            onClick={() => router.back()}
                            className="inline-flex items-center gap-3 group cursor-pointer"
                            aria-label="Go back"
                            title="Go back"
                            style={{ paddingTop: '2px', paddingBottom: '2px' }}
                        >
                            <span className="relative inline-flex h-5 w-5 items-center justify-center  bg-[#101010] transition-transform group-hover:scale-105">
                                <img
                                    src=" /arrow-left--white.svg
"
                                    alt="Technical Study cover"
                                    className="absolute inset-0 h-full w-full object-cover"
                                />

                            </span>
                            <span
                                className="uppercase synework text-sm font-bold text-white"
                            >
                                Go Back
                            </span>
                        </button>
                    </div>
                </section>

                {/* Hero Section */}
                <section className="bg-white text-black ">
                    <div className="max-w-6xl mx-auto overflow-hidden">
                        <div className="py-10 sm:py-14 px-0">
                            <div className="max-w-8xl ml-6 lg:ml-0">

                                <span className={`${syne.className} uppercase block text-sm text-red-700 md:text-base leading-[42px] font-syne font-semibold opacity-90 font-bold`}>
                                    SERVICE
                                </span>
                                <h1 className={`${syne.className} uppercase text-2xl sm:text-2xl lg:text-4xl tracking-tight font-bold`}>
                                    Engineering

                                </h1>
                            </div>
                        </div>

                        <div className="relative h-[250px] sm:h-[320px]  bg-[#e6f5ff]">
                            <img
                                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80"
                                alt="Engineering cover"
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                        </div>


                    </div>
                </section>

                {/* Content Section */}
                <section
                    className="px-5 sm:px-6 lg:px-10 pt-12 lg:pt-16"
                >
                    <div className="max-w-6xl mx-auto grid grid-cols-12 gap-6">
                        <div className="col-span-12 md:col-span-2" />
                        <div className="col-span-12 md:col-span-9 pr-16">
                            <p className="text-lg leading-8 text-">
                                Conduct in-depth technical studies to evaluate the feasibility, performance, and impact of proposed solutions, ensuring optimal decision-making.

                            </p>
                        </div>
                        <div className="hidden md:block col-span-1" />
                    </div>

                    {/* What We Offer */}
                    <div className="md:max-w-6xl mx-w-full mx-auto grid grid-cols-12 gap-6 mt-16">
                        <div className="col-span-12 md:col-span-2 " />
                        <div className="col-span-12 md:col-span-9 pr-16">
                            <h1 className={`${syne.className} uppercase mb-4 text-2xl md:text-4xl font-bold text-black leading-[36px] uppercase`}>
                                What We Offer
                            </h1>

                            <div className="h-[2px] w-full bg-gray-200 mb-8" />

                            <div className="space-y-15">
                                <div>
                                    <h1 className={`${syne.className} uppercase text-lg w-full md:text-2xl font-bold text-black`}>Innovative Problem Solving
                                    </h1>

                                    <p className="mt-4 text-lg leading-relaxed text-[#4b4b4b]">
                                        Take an innovative approach to problem-solving with reduced financial risk. Our experienced engineers support you throughout the study, tackling the most challenging explorations.

                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>Emerging Technologies Assessment
                                    </h1>
                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Investigate the pros and cons of cutting-edge technologies like blockchain, IoT, AR/VR, and AI. Assess their potential within your business environment with our expert guidance.

                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        Feasibility Validation

                                    </h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Validate ideas before you invest. Test uncharted solutions to complex business problems, reducing technological uncertainty and gaining full confidence in your investment decisions.

                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        Strategic Planning

                                    </h1>

                                    <p className="mt-2 text-lg leading-8 text-[#4b4b4b]">
                                        Develop a future vision by evaluating the market state versus the worthiness of investing in specific technologies. Plan strategically for when the time is right, ensuring real business value and viable use-cases.

                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>Competitive Advantage
                                    </h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Gain a competitive edge by identifying market opportunities and developing solutions based on real-world demands. Upgrade existing products and deliver new high-tech solutions.

                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="hidden md:block col-span-1" />
                    </div>

                    {/* Key Benefits */}
                    <div className="max-w-6xl mx-auto grid grid-cols-12 gap-6 mt-16">
                        <div className="col-span-12 md:col-span-2" />
                        <div className="col-span-12 md:col-span-9 pr-16">
                            <h1 className={`${syne.className} uppercase mb-4 text-2xl md:text-4xl font-bold text-black leading-[36px] uppercase`}>
                                Key Benefits
                            </h1>

                            <div className="h-[2px] w-full bg-gray-200 mb-8" />

                            <div className="space-y-15">
                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        Informed Decision-Making
                                    </h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Make data-driven decisions with confidence, reducing uncertainty and enhancing the likelihood of successful project outcomes.

                                    </p>
                                </div>

                                <div>

                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>Risk Mitigation</h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Identify potential risks early in the process and develop strategies to mitigate them, ensuring smoother project execution.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        Optimized Performance

                                    </h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Ensure that proposed solutions are capable of delivering the desired performance levels, maximizing efficiency and effectiveness.

                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        Strategic Alignment

                                    </h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Align technical solutions with your business goals and objectives, ensuring that all projects contribute to your overall strategy.

                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-2xl md:text-4xl font-bold uppercase text-black`}>
                                        Build the Future
                                    </h1>
                                    <p className="mt-8 text-lg leading-8 mb-12 text-[#4b4b4b]">
                                        Refine and test your ideas.
                                    </p>                                </div>
                            </div>
                        </div>
                        <div className="hidden md:block col-span-1" />
                    </div>


                </section>


                {/* ===== Sub-Services Cards ===== */}
                <section className="py-16 bg-white px-6 lg:px-20">
                    <div className="max-w-6xl mx-auto">
                        <h2
                            className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-10 text-[#101010]"
                            style={{
                                fontFamily: "'Syne', sans-serif",
                                fontVariationSettings: "'wght' 700, 'wdth' 150",
                            }}
                        >
                            Our Services
                        </h2>

                        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto"
                            style={{ fontFamily: "'Syne', sans-serif" }}
                        >
                            {subServices.map((service) => (
                                <Link key={service.title} href={service.href}>
                                    <div className="bg-white border border-gray-200 p-8 flex flex-col items-start text-left transition-all duration-300 cursor-pointer group hover:bg-red-500 hover:border-[#ff3366]">
                                        <div className="mb-6">{service.icon}</div>
                                        <h3 className="text-[#1e1e1e] group-hover:text-white text-xl font-bold mb-3 transition-colors duration-300">
                                            {service.title}
                                        </h3>
                                        <p className="text-sm leading-relaxed flex-1 text-[#4b4b4b] group-hover:text-white transition-colors duration-300 mb-4">
                                            {service.text}
                                        </p>
                                        <FaArrowRight className="text-red-500 group-hover:text-white transition-colors duration-300 mt-auto" />

                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
        </Layout >
    );
}
