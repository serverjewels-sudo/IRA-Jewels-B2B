import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

import Link from "next/link";

const partners = [
  {
    num: "01",
    title: "Brand Understanding",
    desc: "We begin with the brand and work backwards to the manufacturing solution.",
  },
  {
    num: "02",
    title: "Design-Led Development",
    desc: "We protect creative intent while solving the technical realities behind production.",
  },
  {
    num: "03",
    title: "Manufacturing Discipline",
    desc: "Structured processes help transform craftsmanship into repeatable quality.",
  },
  {
    num: "04",
    title: "Flexible Capabilities",
    desc: "Our approach supports development, evolving collections, and ongoing production as our partners grow.",
  },
  {
    num: "05",
    title: "Precision",
    desc: "Small details are treated with the seriousness they deserve.",
  },
  {
    num: "06",
    title: "Long-Term Thinking",
    desc: "We aim to become more useful to our partners with every collection we manufacture.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Page Header & Who We Are (Warm Ivory) */}
        <section className="bg-ira-ivory pt-[140px] pb-[120px] max-md:pt-[120px] max-md:pb-[78px]">
          {/* Breadcrumbs & Title */}
          <div className="w-[calc(100%-56px)] mx-auto mb-16">
            <Reveal>
              <p className="text-[13px] text-ira-muted tracking-[0.08em] uppercase mb-4">
                <Link href="/" className="hover:text-ira-teal transition-colors">Home</Link>
                <span className="mx-2">/</span>
                <span className="text-ira-text font-medium">About</span>
              </p>
              <h1 className="font-serif text-[clamp(40px,5vw,60px)] text-ira-teal leading-[1] tracking-[-0.04em]">
                About Ira Jewels
              </h1>
            </Reveal>
          </div>

          {/* Who We Are Content */}
          <div className="w-[calc(100%-56px)] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-10 lg:gap-16 items-center">
            {/* Image Column */}
            <Reveal>
              <div className="relative lg:-mt-8">
                <div className="border border-ira-gold p-3">
                  <img 
                    src="https://upfqnvazerkervvxeugo.supabase.co/storage/v1/object/public/product-images/Who%20we%20r.jpeg" 
                    alt="Ira Jewels manufacturing facility" 
                    className="w-full h-[500px] lg:h-[550px] object-cover" 
                  />
                </div>
              </div>
            </Reveal>

            {/* Text Column */}
            <div className="grid grid-cols-1 gap-7">
              <Reveal>
                <p className="text-[11px] tracking-[0.18em] uppercase font-bold text-ira-gold">Who We Are</p>
              </Reveal>
              
              <div>
                <Reveal delay={100}>
                  <h2 className="font-serif text-[clamp(36px,4vw,56px)] max-md:text-[36px] leading-[0.96] tracking-[-0.045em] m-0 text-ira-text">
                    Craftsmanship is only the beginning. We build manufacturing partnerships designed to help jewellery brands grow.
                  </h2>
                </Reveal>
                
                <div className="w-full h-px bg-gradient-to-r from-ira-gold to-transparent my-[42px]"></div>
                
                <Reveal delay={200}>
                  <p className="text-[18px] text-ira-muted m-0">
                    IRA Jewels is a B2B fine jewellery manufacturing company built for brands that value design integrity, precision, and dependable execution. With our manufacturing facility in Bhavnagar and head office in Surat, Gujarat, we bring together craftsmanship, technical development, and modern production capabilities to create jewellery for retailers, designers, wholesalers, and international brands. Established in 2023, we work around one belief: a great manufacturer should understand the brand before manufacturing the product.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission (White) */}
        <section className="bg-white py-[120px] max-md:py-[78px] relative overflow-hidden">
          <img 
            src="https://upfqnvazerkervvxeugo.supabase.co/storage/v1/object/public/product-images/Vision.jpeg" 
            alt="Diamond catching light" 
            className="absolute inset-0 w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-black/50"></div>
          
          <div className="relative z-10">
            <div className="w-[calc(100%-56px)] mx-auto">
              <div className="grid grid-cols-1 gap-7 max-w-4xl mx-auto text-center">
                <Reveal>
                  <p className="text-[11px] tracking-[0.18em] uppercase font-bold text-ira-gold">Vision & Mission</p>
                </Reveal>
                <Reveal delay={100}>
                  <h2 className="font-serif text-[clamp(36px,4vw,56px)] leading-[0.96] tracking-[-0.045em] m-0 text-white">
                    To Redefine What a Jewellery Manufacturing Partnership Can Be.
                  </h2>
                </Reveal>
                <Reveal delay={200}>
                  <p className="text-[16px] text-white/80 max-w-2xl mx-auto m-0">
                    Our vision is to become one of the most trusted jewellery manufacturing partners for brands across the world — not simply because of how much we manufacture, but because of how well we manufacture, how consistently we deliver, and how deeply we understand the businesses behind the jewellery. Our mission is to help jewellery brands turn creative ideas into exceptional, repeatable products — translating design into production-ready jewellery, maintaining consistent workmanship across every order, and protecting our partners&apos; designs and confidentiality at every step.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* Why Partner With Ira Jewels (Pale Teal) */}
        <section className="bg-ira-pale-teal py-[120px] max-md:py-[78px]">
          <div className="w-[calc(100%-56px)] mx-auto">
            <div className="grid grid-cols-1 gap-7 items-start mb-[70px]">
              <Reveal>
                <p className="text-[11px] tracking-[0.18em] uppercase font-bold text-ira-gold">Why Partner With Ira</p>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="font-serif text-[clamp(48px,5.7vw,86px)] leading-[0.96] tracking-[-0.045em] m-0 text-ira-text">
                  Built Around the Needs of Growing Jewellery Brands.
                </h2>
              </Reveal>
            </div>

            <div className="border-t border-ira-border">
              {partners.map((partner, index) => (
                <Reveal key={partner.num} delay={index * 50}>
                  <article className="grid grid-cols-[45px_1fr_24px] lg:grid-cols-[70px_1fr_1.1fr_34px] gap-6 py-[30px] border-b border-ira-border items-center">
                    <span className="font-serif text-[24px] text-ira-gold">{partner.num}</span>
                    <h3 className="font-serif text-[29px] lg:text-[36px] font-normal m-0 col-span-2 lg:col-span-1 text-ira-text">{partner.title}</h3>
                    <p className="text-ira-muted m-0 col-span-3 lg:col-span-1">{partner.desc}</p>
                    <i className="not-italic text-[22px] justify-self-end text-ira-teal">↗</i>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Built Around Your Brand (White) */}
        <section className="bg-white py-[120px] max-md:py-[78px]">
          <div className="w-[calc(100%-56px)] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Text Column */}
            <div className="max-w-xl grid grid-cols-1 gap-7 items-start">
              <Reveal>
                <p className="text-[11px] tracking-[0.18em] uppercase font-bold text-ira-gold">Built Around Your Brand</p>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="font-serif text-[clamp(48px,5.7vw,86px)] leading-[0.96] tracking-[-0.045em] m-0 text-ira-text">
                  Your Jewellery Should Look Like You. Not Like Your Manufacturer.
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <p className="text-[18px] text-ira-muted max-w-[700px] m-0">
                  Every successful jewellery brand has its own language — its own silhouettes, proportions, stone preferences, and standards. That identity is valuable. We believe the job of a manufacturing partner isn&apos;t to impose its own aesthetic on the product — it&apos;s to understand the client&apos;s. Your brand belongs at the front. Our work belongs behind it.
                </p>
              </Reveal>
            </div>

            {/* Image Column */}
            <Reveal>
              <div className="relative">
                <div className="absolute -bottom-4 -right-4 w-full h-full bg-ira-gold-beige -z-10"></div>
                <img 
                  src="https://upfqnvazerkervvxeugo.supabase.co/storage/v1/object/public/product-images/Build.jpeg" 
                  alt="Curated jewellery collection showing design range" 
                  className="relative w-full h-[500px] object-cover" 
                />
              </div>
            </Reveal>
          </div>
        </section>

        {/* Confidentiality (Deep Teal) */}
        <section className="bg-ira-teal text-white py-[120px] max-md:py-[78px]">
          <div className="w-[calc(100%-56px)] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-[55px] lg:gap-[90px] items-center">
            <Reveal>
              <div 
                className="h-[430px] lg:h-[600px] border border-[#34342f] relative overflow-hidden flex items-center justify-center"
                style={{
                  background: 'repeating-linear-gradient(0deg,transparent,transparent 39px,#1e1e1b 40px), repeating-linear-gradient(90deg,transparent,transparent 39px,#1e1e1b 40px)'
                }}
                aria-hidden="true"
              >
                <div className="absolute w-[320px] h-[320px] max-md:w-[240px] max-md:h-[240px] border border-ira-gold rounded-full"></div>
                <div className="absolute w-[180px] h-[180px] max-md:w-[130px] max-md:h-[130px] border border-ira-gold rounded-full"></div>
                <b className="font-serif text-[66px] max-md:text-[48px] font-normal text-ira-gold">IRA</b>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <p className="text-[11px] tracking-[0.18em] uppercase font-bold text-ira-gold">Confidentiality & Partnership</p>
              <h2 className="font-serif text-[clamp(48px,5vw,70px)] leading-[0.96] tracking-[-0.045em] my-[22px]">
                What You Create With Us Stays Yours.
              </h2>
              <p className="text-[#aaa69f] m-0">
                A jewellery collection is intellectual property — it may represent months of development, investment, and creative thinking. Client concepts, CAD files, technical specifications, samples, pricing information, and unreleased collections are treated with professional discretion. Confidentiality isn&apos;t something we add to the relationship — it&apos;s part of it. Your idea remains your idea. Your design remains your design.
              </p>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 my-[30px]">
                {[
                  "Confidential design handling",
                  "Controlled project access",
                  "Clear approval stages",
                  "No public display without permission"
                ].map((check, i) => (
                  <span key={i} className="border-t border-[#33332f] pt-[14px] text-[#c4c0b8] text-[13px] before:content-['—'] before:text-ira-gold before:mr-2">
                    {check}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Responsibility (Warm Ivory) */}
        <section className="bg-ira-ivory py-[120px] max-md:py-[78px]">
          <div className="w-[calc(100%-56px)] mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-[55px] lg:gap-[90px] items-center">
            <Reveal>
              <div className="relative">
                <div className="h-[400px] lg:h-[500px] overflow-hidden bg-[#d8d3ca]">
                  <img 
                    src="https://upfqnvazerkervvxeugo.supabase.co/storage/v1/object/public/product-images/Responsible.jpeg" 
                    alt="Raw gold and diamonds being carefully weighed and tracked" 
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-white p-6 shadow-xl max-w-[280px] hidden lg:block">
                  <p className="text-[10px] uppercase tracking-[0.1em] text-ira-gold font-bold mb-3">Our Focus Areas</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Responsible sourcing",
                      "Material traceability",
                      "Resource efficiency",
                      "Waste reduction",
                      "Workplace responsibility"
                    ].map((tag) => (
                      <span key={tag} className="border border-ira-border px-3 py-[9px] text-[11px] uppercase tracking-[0.08em] text-ira-teal">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <p className="text-[11px] tracking-[0.18em] uppercase font-bold text-ira-gold">Responsible Progress</p>
              <h2 className="font-serif text-[clamp(48px,5vw,72px)] leading-[0.96] tracking-[-0.045em] my-[22px] text-ira-text">
                Better Manufacturing Starts With Better Decisions.
              </h2>
              <p className="text-[18px] text-ira-muted m-0">
                We believe responsible manufacturing isn&apos;t a statement you place on a website — it&apos;s a direction. A commitment to continually make better decisions about how products are developed, how materials are used, and how our processes evolve. As IRA Jewels grows, our focus includes responsible sourcing, material traceability, resource efficiency, and waste reduction. We don&apos;t claim progress has an endpoint — our responsibility is to keep moving forward.
              </p>
              
              <div className="lg:hidden flex flex-wrap gap-2 my-7">
                {[
                  "Responsible sourcing",
                  "Material traceability",
                  "Resource efficiency",
                  "Waste reduction",
                  "Workplace responsibility"
                ].map((tag) => (
                  <span key={tag} className="border border-ira-border px-3 py-[9px] text-[11px] uppercase tracking-[0.08em] text-ira-teal">
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Our Promise (Gold Beige) */}
        <section className="bg-ira-gold-beige py-[120px] max-md:py-[78px]">
          <div className="w-[calc(100%-56px)] mx-auto">
            <div className="flex flex-col items-center text-center max-w-2xl mx-auto gap-7">
              <Reveal>
                <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full overflow-hidden border-2 border-ira-gold mb-8">
                  <img 
                    src="https://upfqnvazerkervvxeugo.supabase.co/storage/v1/object/public/product-images/our%20promiss.jpeg" 
                    alt="A finished piece being placed for presentation" 
                    className="w-full h-full object-cover" 
                  />
                </div>
              </Reveal>
              <Reveal>
                <p className="text-[11px] tracking-[0.18em] uppercase font-bold text-ira-gold">Our Promise</p>
              </Reveal>
              <Reveal delay={100}>
                <h2 className="font-serif text-[clamp(48px,5.7vw,86px)] leading-[0.96] tracking-[-0.045em] m-0 text-ira-text">
                  Your Reputation Travels With Every Piece We Manufacture.
                </h2>
              </Reveal>
              <Reveal delay={200}>
                <p className="text-[18px] text-ira-muted max-w-[700px] m-0">
                  A piece of jewellery may leave our facility carrying another company&apos;s name. We never forget what that means — it carries a founder&apos;s vision, a designer&apos;s idea, a retailer&apos;s promise, a customer&apos;s expectation. That responsibility shapes how carefully we develop, how precisely we manufacture, and how seriously we treat every relationship.
                </p>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
