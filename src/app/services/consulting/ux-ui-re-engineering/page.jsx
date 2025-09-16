



"use client";

import Layout from "../../../../components/Layout";
import Head from "next/head";
import { useRouter } from "next/navigation";
import { syne } from "@/fonts";

export default function DiscoveryPage() {
    const router = useRouter();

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
                                    UX/UI Re Engineering


                                </h1>
                                <p className="mt-4 text-lg text-black-500 mb-6 leading-relaxed">
                                    Revitalize your digital presence with user-centric designs, enhancing user experience and interface efficiency to meet evolving market demands.


                                </p>
                            </div>
                        </div>

                        <div className="relative h-[250px] sm:h-[320px]  bg-[#e6f5ff]">
                            <img
                                src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80"
                                alt="UX/UI Re-Engineering cover"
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
                                Revitalize your digital presence with user-centric designs that enhance experience and efficiency, meeting evolving market demands.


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
                                    <h1 className={`${syne.className} uppercase text-lg w-full md:text-2xl font-bold text-black`}>
                                        Improve User Experience
                                    </h1>

                                    <p className="mt-4 text-lg leading-relaxed text-[#4b4b4b]">
                                        Enhance usability and accessibility with a user-centric approach, ensuring a seamless and engaging digital experience.


                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        Modernize User Interfaces
                                    </h1>
                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Update interfaces with modern, intuitive designs that enhance functionality and align with current design trends.


                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        Increase User Engagement

                                    </h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Boost engagement through tailored design solutions based on user behavior and feedback, captivating and retaining your audience.


                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        Streamline User Journeys

                                    </h1>

                                    <p className="mt-2 text-lg leading-8 text-[#4b4b4b]">
                                        Optimize navigation by simplifying user journeys, reducing friction points, and ensuring users can achieve their goals efficiently.


                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        Enhance Performance and Scalability
                                    </h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Redesign interfaces for improved performance and scalability, ensuring robust and responsive digital products.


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
                                        User-Centric Design
                                    </h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Create designs that focus on user needs and preferences, improving overall satisfaction and usability.


                                    </p>
                                </div>

                                <div>

                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        Increased Retention Rates
                                    </h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Tailored design solutions help to captivate and retain users, boosting engagement and loyalty.

                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        Improved Efficiency

                                    </h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Streamlined user journeys reduce friction, enabling users to achieve their goals more quickly and efficiently.


                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        Modern Aesthetics

                                    </h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Stay ahead with modern and intuitive designs that align with current market trends, enhancing your brand's digital presence.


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
            </main>
        </Layout>
    );
}
