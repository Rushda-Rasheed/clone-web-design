"use client";

import Link from "next/link";
import Head from "next/head";

export default function Footer() {
  return (
    <>
      <Head>
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700&family=Roboto+Condensed:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
      </Head>

      <footer className="bg-[#0b0e29] text-white">
        <div className="max-w-[1400px] mx-auto px-8 sm:px-16 lg:px-24 xl:px-32 pt-35 pb-12">

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              md:grid-cols-2
              lg:grid-cols-2
              xl:grid-cols-4
              gap-y-14
              gap-x-20
              pt-12
            "
          >
            {/* Column 1: SERVICES */}
            <div className="min-w-[220px]">
              <h4
                className="synework ml-2 text-white uppercase font-semibold text-2xl lg:text-3xl mb-6"
              >
                SERVICES
              </h4>

              <div className="mb-8">
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/services/consulting"
                      className="synework text-[#E21C5A] ml-2  font-semibold uppercase text-base mb-3 block"
                    >
                      Consulting
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/consulting/discovery"
                      className="text-[#00d0f6] hover:text-[#eee] transition-colors text-base block"
                    >
                      Discovery
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/consulting/technical-study"
                      className="text-[#00d0f6] hover:text-[#eee] transition-colors text-base block"
                    >
                      Technical Study
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/consulting/ux-ui-re-engineering"
                      className="text-[#00d0f6] hover:text-[#eee] transition-colors text-base block"
                    >
                      UX/UI Re Engineering
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="mb-8">
                <Link
                  href="/services/engineering"
                  className="synework block text-[#E21C5A] ml-2 font-semibold uppercase text-base mb-3"
                >
                  Engineering
                </Link>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/services/engineering/maintenance-and-support"
                      className="text-[#00d0f6] hover:text-[#eee] transition-colors text-base block"
                    >
                      Maintenance And Support
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/engineering/proof-of-concept"
                      className="text-[#00d0f6] hover:text-[#eee] transition-colors text-base block"
                    >
                      Proof Of Concept
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/engineering/software-development"
                      className="text-[#00d0f6] hover:text-[#eee] transition-colors text-base block"
                    >
                      Software Development
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <Link
                  href="/services/teams"
                  className="synework text-[#E21C5A] font-semibold uppercase text-base mb-3"
                >
                  Teams
                </Link>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/services/teams/engineering-teams"
                      className="text-[#00d0f6] hover:text-[#eee] transition-colors text-base block"
                    >
                      Engineering Teams
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/teams/staff-augmentation"
                      className="text-[#00d0f6] hover:text-[#eee] transition-colors text-base block"
                    >
                      Staff Augmentation
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Column 2: INDUSTRIES */}
            <div>
              <h4
                className="synework ml-2 text-white uppercase font-semibold text-2xl lg:text-3xl mb-6"
              >
                INDUSTRIES
              </h4>
              <ul className="space-y-2">
                {[
                  "Art",
                  "Entertainment",
                  "Healthcare",
                  "Insurance",
                  "Legal",
                  "Logistics",
                  "Pharma",
                  "Real Estate",
                  "Retail",
                  "Tourism",
                  "Web3",
                  "Wellness",
                ].map((industry) => (
                  <li key={industry}>
                    <Link
                      href={`/industries/${industry.toLowerCase().replace(/\s/g, "-")}`}
                      className="text-[#00d0f6] hover:text-[#eee] transition-colors text-base block"
                    >
                      {industry}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: SOLUTIONS */}
            <div>
              <h4
                className="synework ml-2 text-white uppercase font-semibold text-2xl lg:text-3xl mb-6"
              >
                SOLUTIONS
              </h4>
              <ul className="space-y-2">
                {[
                  "AI Agent",
                  "Art Marketplace",
                  "Auction App",
                  "Booking System",
                  "Cloud Infrastructure",
                  "CRM",
                  "Data Platform",
                  "Digital Brand",
                  "Document Manager",
                  "E-Commerce",
                  "Engineering Team",
                  "ERP Integrations",
                  "HR System",
                  "Mobile App",
                  "SaaS Unicorn",
                  "Social Network",
                  "Telehealth Solutions",
                  "Web3 Project",
                ].map((solution) => (
                  <li key={solution}>
                    <Link
                      href={`/solutions/${solution.toLowerCase().replace(/\s/g, "-")}`}
                      className="text-[#00d0f6] hover:text-[#eee] transition-colors text-base block"
                    >
                      {solution}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: TECHNOLOGY, WORK, LEGAL */}
            <div className="flex flex-col gap-10">
              <div>
                <h4
                  className="synework ml-1 text-white uppercase font-semibold text-2xl lg:text-3xl mb-6"
                >
                  TECHNOLOGY
                </h4>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/technology"
                      className="text-[#00d0f6] hover:text-[#eee] transition-colors text-base block"
                    >
                      Digital innovation
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4
                  className="synework ml-1 text-white uppercase font-semibold text-2xl lg:text-3xl mb-6"
                >
                  WORK
                </h4>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/work"
                      className="text-[#00d0f6] hover:text-[#eee] transition-colors text-base block"
                    >
                      Success stories
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h4
                  className="synework ml-2 text-white uppercase font-semibold text-2xl lg:text-3xl mb-6"
                >
                  LEGAL
                </h4>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/privacy"
                      className="text-[#00d0f6] hover:text-[#eee] transition-colors text-base block"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/terms"
                      className="text-[#00d0f6] hover:text-[#eee] transition-colors text-base block"
                    >
                      Terms & Conditions
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div
            className="
              mt-20
              grid
              grid-cols-1
              sm:grid-cols-2
              md:grid-cols-2
              lg:grid-cols-2
              xl:grid-cols-4
              gap-y-10
              gap-x-20
              items-start
            "
          >
            <div className="col-span-1 xl:col-span-3">
              <div className="flex items-center gap-5">
                <img
                  src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=48&q=80"
                  alt="LKMX Logo"
                  className="w-14 h-14 rounded-full object-cover"
                />
                <span
                  className="font-bold text-white text-4xl tracking-wide"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  LKMX
                </span>
              </div>

              <p
                className="text-gray-300 text-base max-w-md mt-6"
                style={{ lineHeight: 1.7 }}
              >
                We have been providing software engineering services from our
                headquarters in Ensenada, Baja California, Mexico since January
                2014.
              </p>
            </div>





<div className="col-span-1 xl:col-span-1 flex justify-start md:justify-end">
  <div className="flex flex-row md:flex-col gap-2 w-full md:w-auto md:mt-25 mt-0">
    <a
      href="https://instagram.com"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Instagram"
      className="w-10 h-10 md:w-12 md:h-12 transition group"
    >
      <img
        src="/images/social-instagram.svg"
        alt="Instagram"
        className="w-[30px] h-[30px]  object-contain transition duration-300 group-hover:brightness-0 group-hover:invert group-hover:sepia group-hover:saturate-0 group-hover:hue-rotate-0 group-hover:contrast-100"
      />
    </a>

    <a
      href="https://linkedin.com"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LinkedIn"
      className="w-10 h-10 md:w-12 md:h-12 transition group"
    >
      <img
        src="/images/social-linkedin.svg"
        alt="LinkedIn"
        className="w-[30px] h-[30px] object-contain transition duration-300 group-hover:brightness-0 group-hover:invert group-hover:sepia group-hover:saturate-0 group-hover:hue-rotate-0 group-hover:contrast-100"
      />
    </a>
  </div>
</div>



          </div>
        </div>
      </footer>
    </>
  );
}
