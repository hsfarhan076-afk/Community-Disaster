import React, { useState } from 'react';
import { Radio, BookOpen, Compass, Users } from 'lucide-react';
import { GENERATED_IMAGES, PROJECT_IDENTITY } from '../data/projectData';

const FOUR_KEY_OBJECTIVES = [
  {
    title: 'Faster Emergency Communication',
    description: 'Deliver timely alerts and actionable warnings when hazards occur.',
    icon: Radio,
  },
  {
    title: 'Community Awareness',
    description: 'Equip citizens with clear safety guidelines for natural and human-made risks.',
    icon: BookOpen,
  },
  {
    title: 'Safe Evacuation Planning',
    description: 'Identify demonstration safe zones and accessible emergency corridors.',
    icon: Compass,
  },
  {
    title: 'Better Emergency Coordination',
    description: 'Connect local communities with verified emergency response directories.',
    icon: Users,
  },
];

export const AboutProblemObjectives: React.FC = () => {
  const [imgError, setImgError] = useState(false);

  return (
    <div>
      {/* 5. ABOUT THE PROJECT — Two-Column Layout (Text Left, Image Right) */}
      <section id="about" className="py-20 lg:py-24 liquid-section-bg-soft border-b border-teal-200/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* LEFT: Heading & Short Meaningful Explanation */}
            <div className="lg:col-span-6 space-y-5 bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-2xl border border-white/80 shadow-sm">
              <div className="text-xs font-semibold tracking-widest text-sky-700 uppercase">
                {PROJECT_IDENTITY.institutionShort} · VTU SCR
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                About the <span className="text-sky-700">Project</span>
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                Disaster management is a systematic approach to preventing, mitigating, and responding to emergencies. Communities often experience delayed warnings, fragmented safety information, and limited awareness of nearby safe shelters during critical incidents.
              </p>
              <p className="text-base text-slate-700 leading-relaxed">
                Developed under the Social Connect & Responsibility (SCR) initiative at Malnad College of Engineering, Hassan, this platform centralizes preparedness guidelines, verified emergency contacts, and localized evacuation awareness into one accessible system.
              </p>
            </div>

            {/* RIGHT: One Relevant Image Showing Community Safety & Emergency Response */}
            <div className="lg:col-span-6">
              <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/90 bg-white/90 shadow-sm">
                {!imgError ? (
                  <img
                    src={GENERATED_IMAGES.earthquake}
                    alt="Emergency response and structural safety assessment team"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-sky-50 text-sky-700 text-sm font-medium">
                    Community Safety & Preparedness Field Assessment
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. KEY OBJECTIVES — Four Important Objectives in a Clean Minimal Grid */}
      <section className="py-20 lg:py-24 liquid-section-bg border-b border-teal-200/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-semibold tracking-widest text-sky-700 uppercase">
              CORE FOCUS
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Key Objectives
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FOUR_KEY_OBJECTIVES.map((obj) => {
              const IconComponent = obj.icon;
              return (
                <div
                  key={obj.title}
                  className="space-y-3 rounded-2xl bg-white/85 backdrop-blur-md border border-white/80 p-6 shadow-sm"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-100/90 text-sky-700 flex items-center justify-center">
                    <IconComponent className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{obj.title}</h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {obj.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
