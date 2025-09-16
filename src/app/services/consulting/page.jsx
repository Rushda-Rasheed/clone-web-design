"use client";

import Layout from "../../../components/Layout";
import { useRouter } from "next/navigation";
import { syne } from "@/fonts";
import { FaUserTie, FaCogs, FaUsers, FaArrowRight } from "react-icons/fa";
import Link from "next/link";

export default function ConsultingPage() {
    const router = useRouter();

    const subServices = [
        {
            href: "/services/consulting/discovery",
            icon: <FaUserTie className="w-12 h-12 text-red-500 group-hover:text-white transition-colors duration-300" />,
            title: "Discovery",
            text: "Identify and clarify project goals with comprehensive assessments and targeted analyses, ensuring optimal alignment with business objectives.",
        },
        {
            href: "/services/consulting/technical-study",
            icon: <FaCogs className="w-12 h-12 text-red-500 group-hover:text-white transition-colors duration-300" />,
            title: "Technical Study",
            text: "Evaluate technical requirements and constraints meticulously to provide actionable insights that guide informed decision-making and strategic planning.",
        },
        {
            href: "/services/consulting/ux-ui-re-engineering",
            icon: <FaUsers className="w-12 h-12 text-red-500 group-hover:text-white transition-colors duration-300" />,
            title: "UX/UI Re-Engineering",
            text: "Revitalize your digital presence with user-centric designs, enhancing user experience and interface efficiency to meet evolving market demands.",
        },
    ];



    return (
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
                                    Consulting
                                </h1>
                                <p className="mt-4 text-lg text-black-500 mb-6 leading-relaxed">
                                    Identify and clarify project goals with comprehensive assessments and targeted analyses,
                                    ensuring optimal alignment with business objectives.
                                </p>
                            </div>
                        </div>

                        <div className="relative h-[250px] sm:h-[320px] bg-[#e6f5ff]">
                            <img
                                src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                                alt="Discovery cover"
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                        </div>
                    </div>
                </section>

                {/* Content Section (Version 1 grid + Version 2 text) */}
                <section className="px-5 sm:px-6 lg:px-10 pt-12 lg:pt-16">
                    <div className="max-w-6xl mx-auto grid grid-cols-12 gap-6">
                        <div className="col-span-12 md:col-span-2" />
                        <div className="col-span-12 md:col-span-9 pr-16">
                            <p className="text-lg leading-8 text-[#4b5563]">
                                Unlock your project's potential with strategic guidance. Our advanced
                                techniques clarify business objectives before any development investment.
                            </p>
                        </div>
                        <div className="hidden md:block col-span-1" />
                    </div>

                    {/* Sub-services */}
                    <div className="max-w-6xl mx-auto grid grid-cols-12 gap-15 mt-16">
                        <div className="col-span-12 md:col-span-2" />
                        <div className="col-span-12 md:col-span-9 pr-16">
                            <h1 className={`${syne.className} mb-6 uppercase text-3xl font-bold text-black`}>Discovery </h1>

                            <p className="text-lg leading-8 text-[#4b5563] mb-6">
                                Identify and clarify project goals with comprehensive assessments and
                                targeted analyses, ensuring optimal alignment with business objectives.
                            </p>

                            <h1 className={`${syne.className} uppercase mt-15 mb-6 text-3xl font-bold text-black`}>Technical Study </h1>

                            <p className="text-lg leading-8 text-[#4b5563] mb-6">
                                Evaluate technical requirements and constraints meticulously to provide
                                actionable insights that guide informed decision-making and strategic
                                planning.
                            </p>

                            <h1 className={`${syne.className} uppercase mt-15 mb-6 text-3xl font-bold text-black`}>                                UX/UI Re-Engineering
                            </h1>

                            <p className="text-lg leading-8 text-[#4b5563] mb-6">
                                Revitalize your digital presence with user-centric designs, enhancing
                                user experience and interface efficiency to meet evolving market demands.
                            </p>

                            <h1 className={`${syne.className} uppercase mb-6 mt-20 text-3xl max-w-2xl font-bold text-black`}>                                Partner with us to drive innovation and achieve your business goals.
                            </h1>
                        </div>
                        <div className="hidden md:block col-span-1" />
                    </div>
                </section>



                {/* ===== Sub-Services Cards ===== */}
                <section className="py-16 bg-[#f9fafc] px-6 lg:px-20">
                    <div className="max-w-6xl mx-auto">
                        <h2
                            className="text-3xl sm:text-4xl font-bold mb-8 sm:mb-10 text-[#101010]"
                            style={{
                                fontFamily: "'Syne', sans-serif",
                                fontVariationSettings: "'wght' 700, 'wdth' 150", // 👈 ye width stretch karega
                            }}                        >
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
        </Layout>
    );
}
