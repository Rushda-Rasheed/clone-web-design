 import Layout from '../../components/Layout';
import { syne } from "@/fonts";

export default function WorkPage() {
  const workStories = [
    { title: "Spectrum Wine", subtitle: "Mobile App", image: "/work/spectrum-wine-thumbnail.webp" },
    { title: "Solar Fortún", subtitle: "E-Commerce", image: "/work/solar-fortun-thumbnail.webp" },
    { title: "ProQuifa", subtitle: "ERP", image: "/work/proquifa-thumbnail.webp" },
    { title: "Negu", subtitle: "Digital Brand, Web Development", image: "/work/negu-thumbnail.webp" },
    { title: "Another Project", subtitle: "UI/UX", image: "/work/mestyka-thumbnail.webp" },
    { title: "Last Studio", subtitle: "Brand Identity", image: "/work/izzi-thumbnail.webp" },
  ];

  return (
    <Layout>
      <main className="min-h-screen text-[#4b4b4b] scroll-smooth">
        {/* HERO */}
        <section className="flex flex-col md:flex-row w-full min-h-screen md:min-h-[600px] z-30 relative">
          <div className="md:w-2/5 bg-[#0a0c23] text-white flex flex-col justify-end items-end px-8 lg:px-16 py-16 min-h-[50vh] md:min-h-[600px] relative z-30">
            <div className="max-w-[345px] text-left">
              <h6 className="uppercase synework text-3xl sm:text-4xl ml-3 lg:text-4xl font-bold leading-tight mb-8">
                Work
              </h6>
              <p className="text-base sm:text-lg lg:text-xl leading-relaxed">
                From startups to enterprises, we've
                helped drive growth and innovation
                through custom software development.
                Explore our success stories.
              </p>
            </div>
          </div>

          {/* Cone / wedge inside left block */}
          <div
            aria-hidden
            className="hidden md:block absolute bottom-0 z-20 left-[40%] bg-[#0a0c23]"
            style={{
              width: "12%",
              height: "100%",
              clipPath: "polygon(0 0, 100% 0, 15% 100%, 0% 100%)",
            }}
          />

          {/* RIGHT: image part */}
          <div className="w-full md:w-3/5 relative flex flex-col items-center justify-start min-h-[50vh] md:h-[600px] lg:h-[600px] overflow-hidden bg-[#00cfff]">
            <img
              src="/images/code--cyan-bg.svg"
              alt="Code background"
              className="absolute inset-0 w-full h-full md:h-[600px] lg:h-[600px] object-cover "
            />
            <img
              src="/koi-work.svg"
              alt="Work Decoration"
              className="absolute top-0 right-0 w-full h-full translate-x-1/3 object-contain z-40"
            />
          </div>
        </section>

        {/* WORK STORIES */}
<section className="py-40 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
      {workStories.map((story, idx) => (
        <div
          key={idx}
          className={`
            flex flex-col items-start space-y-4 transition-transform duration-300
            ${idx % 2 === 0 ? "sm:translate-y-10" : "sm:-translate-y-10"}
          `}
        >
          {/* IMAGE */}
          <div className="w-full h-full relative overflow-hidden group">
            <img
              src={story.image}
              alt={story.title}
              className="w-full h-full object-cover transition duration-300 group-hover:grayscale"
            />
          </div>

          {/* TEXT */}
          <div>
            <h3 className="text-3xl ml-2 font-bold uppercase synework text-black">{story.title}</h3>
            <p className="text-lg text-red-500 font-bold">{story.subtitle}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
      </main>
    </Layout>
  );
}
