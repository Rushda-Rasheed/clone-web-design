import Layout from "../../components/Layout";
import Image from "next/image";
import { syne } from "@/fonts";

export default function TechnologyPage() {
  return (
    <Layout>
      <main className="min-h-screen text-[#4b4b4b] scroll-smooth">
        <section className="flex flex-col md:flex-row w-full min-h-screen md:min-h-[600px] z-30 relative">
          <div className="z-30 md:w-2/5 bg-[#0a0c23] text-white md:ml-8 flex flex-col justify-end items-end px-8 lg:px-16 py-12 md:py-16 min-h-[50vh] md:min-h-[600px]">
            <div className="max-w-[380px] text-left">
              <h6
                className={`${syne.className} uppercase text-4xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4`}
              >
                Technology
              </h6>

              <p className="text-base sm:text-lg lg:text-xl leading-relaxed">
  We use three principles when choosing our technology: Agile, Cloud and Open Source.
</p>

<p className="mt-4 text-base sm:text-lg lg:text-xl leading-relaxed">
  Our technology{" "}
  <span
    className={`${syne.className} sm:text-2xl font-bold text-[#00cfff] uppercase`}
  >
    STACK
  </span>{" "}
  is kept{" "}
  <span
    className={`${syne.className} sm:text-2xl font-bold text-[#00cfff] uppercase`}
  >
    ORGANIZED
  </span>{" "}
  and{" "}
  <span
    className={`${syne.className} sm:text-2xl font-bold text-red-500 uppercase`}
  >
    UP-TO-DATE
  </span>{" "}
  by software architects with decades of combined experience.
</p>

            
                      <div
              aria-hidden
              className="hidden md:block absolute top-0 left-[40%] bottom-0 bg-[#0a0c23] z-20"
              style={{
                width: "10%",
                clipPath: "polygon(0 0, 25% 0, 100% 100%, 0% 100%)",
              }}
            />
          </div>
          </div>


          <div className="w-full md:w-3/5 relative flex flex-col items-center justify-start min-h-[50vh] md:h-[600px] lg:h-[600px] overflow-hidden bg-[#1324a0]">
            <img
              src="/code--blue-bg.svg"
              alt="Code background"
              className="absolute inset-0 w-full h-full md:h-[600px] lg:h-[600px] object-cover"
            />

            {/* Solid navy wedge (desktop only) */}

            <img
              src="/images/circle--pink.svg"
              alt="Circle Decoration"
              className="absolute top-0 right-0 w-[400px] h-[400px] translate-x-1/3 -translate-y-1/3 object-contain z-40"
            />
          </div>
        </section>

                <section className="bg-[#00cfff]">
          <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="p-4">
                <h4 className="uppercase synework text-3xl ml-3 font-bold mb-3 text-[#1324a0] hover:text-black transition-colors">
                  AGILE
                </h4>
                <p className="text-[#00103a]">
                  Our tools help us achieve high development speeds.
                </p>
              </div>


                      <div className="p-4">
                <h4 className="uppercase synework text-3xl ml-3 font-bold mb-3 text-[#1324a0] hover:text-black transition-colors">
                  CLOUD
                </h4>
                <p className="text-[#00103a]">
                  Our software is cloud-native and seamlessly integrates with
                  any platform.
                </p>
              </div>

              <div className="p-4">
                <h4 className="uppercase synework text-3xl ml-3 font-bold mb-3 text-[#1324a0] hover:text-black transition-colors">
                  OPEN SOURCE
                </h4>
                <p className="text-[#00103a]">
                  We are experts in open source — we evaluate thoroughly before
                  incorporating it into our software.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* TECH LOGOS GRID (responsive) */}
        <section className="bg-white">
          <div className="pt-10 grid md:max-w-[57.75rem] lg:max-w-[55%] pb-8 mx-auto justify-items-center gap-y-4">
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
                [
                  "gcloud.svg",
                  "aws.svg",
                  "firebase.svg",
                  "cloudflare.svg",
                  "docker.svg",
                  "kubernetes.svg",
                  "ubuntu.svg",
                ],
                [
                  "rust.svg",
                  "java.svg",
                  "node.svg",
                  "mysql.svg",
                  "mariadb.svg",
                  "postgresql.svg",
                  "mongodb.svg",
                ],
                [
                  "vue.svg",
                  "react.svg",
                  "svelte.svg",
                  "html.svg",
                  "css.svg",
                  "javascript.svg",
                  "typescript.svg",
                  "figma.svg",
                  "rest.svg",
                  "graphql.svg",
                ],
                [
                  "spring.svg",
                  "gitlab.svg",
                  "github.svg",
                  "elasticsearch.svg",
                  "kibana.svg",
                  "apache-spark.svg",
                  "hadoop.svg",
                  "kafka.svg",
                ],
                [
                  "nginx.svg",
                  "apache.svg",
                  "tomcat.svg",
                  "gradle.svg",
                  "maven.svg",
                  "cordova.png",
                  "npm.svg",
                  "tezos.svg",
                  "cosmos.svg",
                ],
                [
                  "confluence.svg",
                  "postman.svg",
                  "jira.svg",
                  "openpay.svg",
                  "stripe.svg",
                  "shopify.svg",
                ],
              ];

              return rows.map((logos, rowIndex) => (
                <div
                  key={`row-${rowIndex}`}
                  className="grid w-full items-center justify-items-center"
                  style={
                    {
                      display: "grid",
                      gridTemplateColumns: "repeat(14, minmax(0, 1fr))",
                      gridTemplateAreas: templates[rowIndex],
                    } as React.CSSProperties
                  }
                >
                  {logos.map((logo, i) => (
                    <div
                      key={logo}
                      className="grid place-items-center h-12 lg:h-10"
                      style={{ gridArea: `a${i}` }}
                    >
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
        </section>

      </main>
    </Layout>
  );
}
