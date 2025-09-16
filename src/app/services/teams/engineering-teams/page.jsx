
"use client";

import Layout from "../../../../components/Layout";
import { useRouter } from "next/navigation";
import { syne } from "@/fonts";

export default function UxUiReEngineeringPage() {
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

                                <span className={`${syne.className} uppercase block text-sm text-red-700 md:text-base leading-[42px] font-bold opacity-90`}>
                                    Teams
                                </span>
                                <h1 className={`${syne.className} uppercase text-2xl sm:text-2xl lg:text-4xl tracking-tight font-bold`}>
                                    Engineering Teams
                                </h1>
                                <p className="mt-4 text-lg text-[#4b4b4b] mb-6 leading-relaxed">
                                    Full-featured engineering teams, including Project Managers, Analysts, Designers, Engineers, and QA, deliver negotiated scopes on time.
                                </p>
                            </div>
                        </div>

                        <div className="relative h-[250px] sm:h-[320px] bg-[#e6f5ff]">
                            <img
                                src="https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"
                                alt="UX/UI Re-Engineering cover"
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
                            <p className="text-lg leading-8 text-[#4b5563]">
                                Full-featured software engineering teams including Project Managers,
                                Business Analysts, UI/UX Designers, Software Engineers and Quality
                                Assurance Engineers can be allocated to deliver a negotiated scope every
                                iteration, always on time.
                            </p>
                        </div>
                        <div className="hidden md:block col-span-1" />
                    </div>

                    {/* FAQ Section */}
                    <div className="max-w-6xl mx-auto grid grid-cols-12 gap-6 mt-16">
                        <div className="col-span-12 md:col-span-2" />
                        <div className="col-span-12 md:col-span-9 pr-16">
                            {/* <h2 className={`${syne.className} mb-4 text-[28px] font-bold text-black leading-[36px] uppercase`}>
                                FAQ
                            </h2> */}
                            <h1 className={`${syne.className} uppercase mb-4 text-2xl md:text-4xl font-bold text-black leading-[36px] uppercase`}>
                                FAQ                            </h1>

                            <div className="h-[2px] w-full bg-gray-200 mb-8" />

                            <div className="space-y-10">
                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        How do you assemble the engineering teams?
                                    </h1>
                                    <p className="mt-2 text-lg leading-8 text-[#4b4b4b]">
                                        Teams are assembled based on the specific project requirements,
                                        ensuring the right mix of skills and expertise for optimal results.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        Can the team adapt to changing project scopes?
                                    </h1>
                                    <p className="mt-2 text-lg leading-8 text-[#4b4b4b]">
                                        Yes, our engineering teams are flexible and can adapt to evolving
                                        project scopes and requirements seamlessly.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        What methodologies do the engineering teams follow?
                                    </h1>
                                    <p className="mt-2 text-lg leading-8 text-[#4b4b4b]">
                                        Teams follow agile methodologies, ensuring iterative progress,
                                        continuous improvement, and alignment with client goals.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-xl md:text-2xl font-bold text-black`}>
                                        How do you ensure quality and consistency?
                                    </h1>
                                    <p className="mt-2 text-lg leading-8 text-[#4b4b4b]">
                                        Quality and consistency are maintained through rigorous testing,
                                        regular reviews, and adherence to best practices in software
                                        development.
                                    </p>
                                </div>

                                <div>
                                    <h1 className={`${syne.className} uppercase text-2xl md:text-4xl font-bold uppercase text-black`}>
                                        Empower Your Projects
                                    </h1>
                                    <p className="mt-4 text-lg leading-8 mb-12 text-[#4b4b4b]">
                                        Enhance tech capabilities with our Engineering Teams, ensuring you
                                        have the best talent on board.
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
