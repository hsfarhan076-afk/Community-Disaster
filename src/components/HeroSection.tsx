import React, { useState } from 'react';
import { GENERATED_IMAGES } from '../data/projectData';
import { SubtleHeroCurves } from './ProjectLogo';

export const HeroSection: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative liquid-section-bg py-16 sm:py-24 lg:py-28 border-b border-teal-200/50 overflow-hidden"
    >
      <SubtleHeroCurves />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* LEFT SIDE: Minimal Label, Large Two-Color Headline, Short Description, Two Buttons */}
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-semibold tracking-widest text-sky-700">
              COMMUNITY SAFETY INITIATIVE
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-slate-900 leading-[1.12]"
              style={{ textWrap: 'balance' }}
            >
              Building <span className="text-sky-700">Safer</span> Communities Through{' '}
              <span className="text-sky-700">Better Preparedness.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-xl">
              An integrated emergency information system designed to improve disaster awareness, strengthen communication and support community safety.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <a
                href="#about"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 shadow-sm transition-colors whitespace-nowrap shrink-0"
              >
                Explore Project
              </a>
              <a
                href="#preparedness"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-slate-900 bg-white/90 hover:bg-white backdrop-blur-sm border border-slate-300/80 shadow-sm transition-colors whitespace-nowrap shrink-0"
              >
                Safety Guidelines
              </a>
            </div>
          </div>

          {/* RIGHT SIDE: One Large, Relevant Disaster Preparedness Image in a Clean Softly Rounded Container */}
          <div className="lg:col-span-6">
            <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
              {!imgError ? (
                <img
                  src={GENERATED_IMAGES.commandCenter}
                  alt="Disaster preparedness and emergency coordination operations center"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-sky-50 text-sky-700 text-sm font-medium p-6 text-center">
                  Community Disaster Preparedness & Emergency Information System
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
