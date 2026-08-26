"use client";

import Reveal from "./Reveal";
import Link from "next/link";
import { Gem, Users, ShieldCheck, Settings, ArrowRight } from "lucide-react";

export default function AboutTeaser() {
  return (
    <section className="py-[80px] max-md:py-[78px] bg-white">
      <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="aboutCurveClip" clipPathUnits="objectBoundingBox">
            <path d="M0,0 L0,1 L0.8,1 C1.05,0.82 1.05,0.18 0.8,0 Z" />
          </clipPath>
        </defs>
      </svg>
      <div className="w-[calc(100%-56px)] mx-auto">
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-center gap-10 md:gap-0">
            <div className="relative w-full md:w-[45%] md:relative md:z-10">
              <img src="https://upfqnvazerkervvxeugo.supabase.co/storage/v1/object/public/product-images/Who.jpeg" alt="Ira Jewels manufacturing workshop" className="w-full h-auto object-cover md:[clip-path:url(#aboutCurveClip)]" />
              <span className="absolute bottom-6 left-6 text-white text-[10px] tracking-[0.15em] uppercase font-bold z-20">Precision in Every Detail</span>
            </div>
            <div className="text-center md:text-left md:w-[65%] md:-ml-[8%] md:relative md:z-0 md:bg-white md:py-12 md:pr-4 md:pl-[12%] lg:pl-[15%]">
              <p className="text-[11px] tracking-[0.18em] uppercase font-bold text-ira-gold mb-4">WHO WE ARE</p>
              
              <h2 className="font-serif text-[clamp(32px,4vw,48px)] leading-[1.2] text-ira-teal mb-4">
                Where Design Thinking Meets Manufacturing Excellence
              </h2>
              
              <p className="text-ira-muted text-base leading-relaxed mb-8">
                Ira Jewels brings design thinking, manufacturing discipline and skilled craftsmanship together under one dependable process. Established in 2023, we support retailers, designers, wholesalers and international brands with a clear, confidential and production-focused approach.
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <Gem className="w-6 h-6 text-ira-gold mb-2 mx-auto md:mx-0" strokeWidth={1.25} />
                  <p className="text-[11px] uppercase tracking-[0.08em] font-bold text-ira-teal">EST. 2023</p>
                  <p className="text-[12px] text-ira-muted mt-1">Rich history and expertise</p>
                </div>
                <div>
                  <Users className="w-6 h-6 text-ira-gold mb-2 mx-auto md:mx-0" strokeWidth={1.25} />
                  <p className="text-[11px] uppercase tracking-[0.08em] font-bold text-ira-teal">GLOBAL PARTNERS</p>
                  <p className="text-[12px] text-ira-muted mt-1">Proudly supporting brands worldwide</p>
                </div>
                <div>
                  <ShieldCheck className="w-6 h-6 text-ira-gold mb-2 mx-auto md:mx-0" strokeWidth={1.25} />
                  <p className="text-[11px] uppercase tracking-[0.08em] font-bold text-ira-teal">CONFIDENTIAL</p>
                  <p className="text-[12px] text-ira-muted mt-1">Your designs, always protected</p>
                </div>
                <div>
                  <Settings className="w-6 h-6 text-ira-gold mb-2 mx-auto md:mx-0" strokeWidth={1.25} />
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
