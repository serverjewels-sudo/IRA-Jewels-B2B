"use client";

import Reveal from "./Reveal";
import Link from "next/link";
import { Gem, Users, ShieldCheck, Settings, ArrowRight } from "lucide-react";

export default function AboutTeaser() {
  return (
    <section id="about" className="py-[96px] max-md:py-[72px] bg-white overflow-hidden">
      <div className="w-[calc(100%-56px)] mx-auto">
        <Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Editorial Framed Workshop Image */}
            <div className="lg:col-span-6">
              <div className="relative group max-w-[640px] mx-auto lg:max-w-none">
                <div
                  className="hidden sm:block absolute -bottom-4 -left-4 w-full h-full bg-ira-gold-beige"
                  aria-hidden="true"
                />
                <div className="relative bg-white p-2.5 sm:p-3 border border-ira-gold/70 shadow-[0_20px_50px_-15px_rgba(1,67,93,0.12)]">
                  <div className="relative h-[360px] sm:h-[460px] lg:h-[540px] overflow-hidden bg-[#171715]">
                    <img
                      src="/images/plant/home-who-we-are.jpg"
                      alt="Ira Jewels manufacturing workshop"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent pointer-events-none" />
                    <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between gap-4 z-10 pointer-events-none">
                      <div>
                        <span className="block text-[10px] tracking-[0.2em] uppercase font-bold text-ira-gold mb-1">
                          In-House Workshop
                        </span>
                        <span className="block font-serif text-[22px] sm:text-[26px] leading-tight text-white">
                          Precision in Every Detail
                        </span>
                      </div>
                      <span className="hidden sm:block w-12 h-px bg-ira-gold/80 mb-2 shrink-0" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <p className="text-[11px] tracking-[0.18em] uppercase font-bold text-ira-gold mb-4">WHO WE ARE</p>
              
              <h2 className="font-serif text-[clamp(32px,4vw,48px)] leading-[1.15] text-ira-teal mb-5">
                Where Design Thinking Meets Manufacturing Excellence
              </h2>
              
              <p className="text-ira-muted text-base leading-relaxed mb-8">
                Ira Jewels brings design thinking, manufacturing discipline and skilled craftsmanship together under one dependable process. Established in 2023, we support retailers, designers, wholesalers and international brands with a clear, confidential and production-focused approach.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-9 pt-6 border-t border-ira-border">
                <div>
                  <Gem className="w-6 h-6 text-ira-gold mb-2 mx-auto lg:mx-0" strokeWidth={1.25} />
                  <p className="text-[11px] uppercase tracking-[0.08em] font-bold text-ira-teal">EST. 2023</p>
                  <p className="text-[12px] text-ira-muted mt-1">Rich history and expertise</p>
                </div>
                <div>
                  <Users className="w-6 h-6 text-ira-gold mb-2 mx-auto lg:mx-0" strokeWidth={1.25} />
                  <p className="text-[11px] uppercase tracking-[0.08em] font-bold text-ira-teal">GLOBAL PARTNERS</p>
                  <p className="text-[12px] text-ira-muted mt-1">Proudly supporting brands worldwide</p>
                </div>
                <div>
                  <ShieldCheck className="w-6 h-6 text-ira-gold mb-2 mx-auto lg:mx-0" strokeWidth={1.25} />
                  <p className="text-[11px] uppercase tracking-[0.08em] font-bold text-ira-teal">CONFIDENTIAL</p>
                  <p className="text-[12px] text-ira-muted mt-1">Your designs, always protected</p>
                </div>
                <div>
                  <Settings className="w-6 h-6 text-ira-gold mb-2 mx-auto lg:mx-0" strokeWidth={1.25} />
                  <p className="text-[11px] uppercase tracking-[0.08em] font-bold text-ira-teal">END-TO-END</p>
                  <p className="text-[12px] text-ira-muted mt-1">From concept to completion</p>
                </div>
              </div>
              
              <Link 
                href="/about" 
                className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-8 bg-ira-teal text-white text-[12px] tracking-[0.08em] uppercase transition-all duration-250 hover:-translate-y-0.5 hover:bg-ira-teal/90 rounded-[5px]"
              >
                DISCOVER OUR STORY
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
