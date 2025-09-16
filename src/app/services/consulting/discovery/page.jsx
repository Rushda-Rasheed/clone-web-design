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
                        <div className="py-10 sm:py-14 px-0">   {/* 👈 px-0 so it aligns with image */}
                            <div className="max-w-8xl ml-6 lg:ml-0">
                                <span className={`${syne.className} uppercase block text-sm text-red-700 md:text-base leading-[42px] font-syne font-semibold opacity-90 font-bold`}>
                                    Consulting
                                </span>
                                <h1 className={`${syne.className} uppercase text-2xl sm:text-2xl lg:text-4xl tracking-tight font-bold`}>
                                    Discovery
                                </h1>
                                <p className="mt-4 text-lg text-black-500 mb-6 leading-relaxed">
                                    Identify and clarify project goals with comprehensive assessments and targeted analyses,
                                    ensuring optimal alignment with business objectives.
                                </p>
                            </div>
                        </div>

                        <div className="relative h-[250px] sm:h-[320px]  bg-[#e6f5ff]">
                            <img
                                src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                                alt="Technical Study cover"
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
                                Unlock your project's potential with our Discovery services. Identify key business challenges and opportunities through detailed analysis and strategic planning.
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
                                    <h1 className={`${syne.className} uppercase text-lg w-full md:text-2xl font-bold text-black`}>Comprehensive Analysis </h1>

                                    <p className="mt-4 text-lg leading-relaxed text-[#4b4b4b]">
                                        Analyze and redefine objectives, identifying obstacles to plot a viable implementation route.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>Rapid Prototyping</h1>
                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Deliver constant prototype iterations, showcasing views and scenarios to maximize development time.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>Ontology Development</h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Create detailed ontology to ensure comprehensive understanding of your business domain, facilitating effective communication and precise development.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>Software Architecture</h1>

                                    <p className="mt-2 text-lg leading-8 text-[#4b4b4b]">
                                        Design robust software architecture, laying the foundation for scalable, secure, and high-performance solutions tailored to your needs.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>Application Maps</h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Develop application maps to visualize and plan the structure and flow of your software, ensuring clarity and coherence in the implementation phase.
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
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>Clear Business Objectives</h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Define clear business objectives and align them with your technology strategies, ensuring that every project supports your overarching goals.
                                    </p>
                                </div>

                                <div>

                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>Risk Mitigation</h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Identify potential risks early in the process and develop strategies to mitigate them, ensuring smoother project execution.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>Informed Decision-Making</h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Make informed decisions based on comprehensive data analysis and expert recommendations, reducing uncertainty and improving outcomes.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>Enhanced Collaboration</h1>

                                    <p className="mt-4 text-lg leading-8 text-[#4b4b4b]">
                                        Foster collaboration between business units and stakeholders, ensuring that everyone is aligned and working towards common goals.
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
