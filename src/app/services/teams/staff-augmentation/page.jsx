


"use client";

import Layout from "../../../../components/Layout";
import { useRouter } from "next/navigation";
import { syne } from "@/fonts";

export default function TechnicalStudyPage() {
    const router = useRouter();

    return (
        <Layout>
            <main className="font-['Inter'] text-[#4b4b4b] bg-white">

                {/* Back Button */}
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
                <section className="bg-white text-black">
                    <div className="max-w-6xl mx-auto overflow-hidden">
                        <div className="py-10 sm:py-14 px-0">
                            <div className="max-w-8xl ml-6 lg:ml-0">
                                <span
                                    className={`${syne.className} uppercase block text-sm text-red-700 md:text-base leading-[42px] font-bold opacity-90`}
                                >
                                    TEAMS
                                </span>
                                <h1
                                    className={`${syne.className} uppercase text-2xl sm:text-2xl lg:text-4xl tracking-tight font-bold`}
                                >
                                    Staff Augmentation
                                </h1>
                                <p className="mt-4 text-lg text-black-500 mb-6 leading-relaxed">
                                    Extend your technical team with skilled software engineers who integrate seamlessly into your workflow and company culture.
                                </p>
                            </div>
                        </div>

                        <div className="relative h-[250px] sm:h-[320px] bg-[#e6f5ff]">
                            <img
                                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                                alt="Technical Study cover"
                                className="absolute inset-0 h-full w-full object-cover"
                            />
                        </div>
                    </div>
                </section>

                {/* Content Section */}
                <section className="px-5 sm:px-6 lg:px-10 pt-12 lg:pt-16">
                    <div className="max-w-6xl mx-auto grid grid-cols-12 gap-6">
                        <div className="col-span-12 md:col-span-2" />
                        <div className="col-span-12 md:col-span-9 pr-16">
                            <p className="text-lg leading-8 text-[#4b4b4b]">
                                The capabilities of any technical team can be extended with single or multiple software engineers with the strongest technical and soft skills that seamlessly integrate into the workflow and company culture.
                            </p>
                        </div>
                        <div className="hidden md:block col-span-1" />
                    </div>

                    {/* What We Offer */}
                    <div className="md:max-w-6xl mx-w-full mx-auto grid grid-cols-12 gap-6 mt-16">
                        <div className="col-span-12 md:col-span-2" />
                        <div className="col-span-12 md:col-span-9 pr-16">
                            <h1 className={`${syne.className} uppercase mb-4 text-2xl md:text-4xl font-bold text-black leading-[36px]`}>
                                What We Offer
                            </h1>

                            <div className="h-[2px] w-full bg-gray-200 mb-8" />

                            <div className="space-y-15">
                                <div>
                                    <h1 className={`${syne.className} uppercase text-lg md:text-2xl font-bold text-black`}>
                                        Flexible Staffing Solutions
                                    </h1>
                                    <p className="mt-4 text-lg leading-relaxed text-[#4b4b4b]">
                                        Quickly scale your team with highly skilled professionals to meet project demands and business goals.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-lg md:text-2xl font-bold text-black`}>
                                        Seamless Integration
                                    </h1>
                                    <p className="mt-4 text-lg leading-relaxed text-[#4b4b4b]">
                                        Our experts integrate smoothly into your workflow, ensuring minimal disruption and maximum productivity.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-lg md:text-2xl font-bold text-black`}>
                                        Cost-Effective
                                    </h1>
                                    <p className="mt-4 text-lg leading-relaxed text-[#4b4b4b]">
                                        Optimize costs by augmenting your team with the exact expertise needed, only when you need it.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="hidden md:block col-span-1" />
                    </div>

                    {/* FAQ Section */}
                    <div className="max-w-6xl mx-auto grid grid-cols-12 gap-6 mt-16">
                        <div className="col-span-12 md:col-span-2" />
                        <div className="col-span-12 md:col-span-9 pr-16">
                            <h1 className={`${syne.className} uppercase mb-4 text-2xl md:text-4xl font-bold text-black leading-[36px]`}>
                                FAQ
                            </h1>

                            <div className="h-[2px] w-full bg-gray-200 mb-8" />

                            <div className="space-y-15">
                                <div>
                                    <h1 className={`${syne.className} uppercase text-lg md:text-2xl font-bold text-black`}>
                                        How does staff augmentation differ from traditional hiring?
                                    </h1>
                                    <p className="mt-4 text-lg leading-relaxed text-[#4b4b4b]">
                                        Staff augmentation allows for temporary integration of skilled professionals based on project needs, avoiding long-term commitments and overhead costs associated with full-time hires.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-lg md:text-2xl font-bold text-black`}>
                                        Risk Mitigation
                                    </h1>
                                    <p className="mt-4 text-lg leading-relaxed text-[#4b4b4b]">
                                        Identify and address potential risks early in the project lifecycle, minimizing the likelihood of costly setbacks and delays.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-lg md:text-2xl font-bold text-black`}>
                                        What level of control do I have over augmented staff?
                                    </h1>
                                    <p className="mt-4 text-lg leading-relaxed text-[#4b4b4b]">
                                        You retain full control over augmented staff, including task assignments and performance management, ensuring alignment with your project goals.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-lg md:text-2xl font-bold text-black`}>
                                        How do you ensure the confidentiality and security of our projects?
                                    </h1>
                                    <p className="mt-4 text-lg leading-relaxed text-[#4b4b4b]">
                                        All augmented staff sign non-disclosure agreements (NDAs) and adhere to strict security protocols to ensure the confidentiality and protection of your sensitive information.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-2xl md:text-4xl font-bold text-black`}>
                                        Boost Your Team
                                    </h1>
                                    <p className="mt-8 text-lg leading-8 mb-12 text-[#4b4b4b]">
                                        Enhance your team's capabilities with our flexible and expert staff augmentation services.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="hidden md:block col-span-1" />
                    </div>
                </section>
            </main>
        </Layout>
    );
}
