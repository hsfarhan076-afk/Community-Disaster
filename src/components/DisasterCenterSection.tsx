import React, { useState } from 'react';
import { GENERATED_IMAGES } from '../data/projectData';

const NATURAL_EXAMPLES = [
  {
    name: 'Earthquakes',
    summary: 'Sudden ground shaking requiring Drop, Cover, and Hold On safety practices and structural awareness.',
  },
  {
    name: 'Floods',
    summary: 'Monsoon inundation and drainage overflow requiring early movement to elevated safe zones.',
  },
  {
    name: 'Cyclones',
    summary: 'High-velocity windstorms and heavy rainbands requiring indoor shelter and emergency supply readiness.',
  },
  {
    name: 'Landslides',
    summary: 'Slope instability along hilly and ghat terrain triggered by intense seasonal rainfall.',
  },
];

const HUMAN_MADE_EXAMPLES = [
  {
    name: 'Industrial Accidents',
    summary: 'Equipment failures, containment breaches, or fires within processing and manufacturing facilities.',
  },
  {
    name: 'Structural Failures',
    summary: 'Instability or collapse of aging buildings, retaining walls, bridges, or public infrastructure.',
  },
  {
    name: 'Chemical Spills',
    summary: 'Accidental release of hazardous compounds requiring upwind evacuation and ventilation isolation.',
  },
];

export const DisasterCenterSection: React.FC = () => {
  const [naturalImgError, setNaturalImgError] = useState(false);
  const [humanImgError, setHumanImgError] = useState(false);

  return (
    <section id="disaster-info" className="py-20 lg:py-24 liquid-section-bg-soft border-b border-teal-200/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Heading */}
        <div className="max-w-2xl space-y-3">
          <div className="text-xs font-semibold tracking-widest text-sky-700 uppercase">
            DISASTER INFORMATION
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Understanding <span className="text-sky-700">Disaster Risks</span>
          </h2>
          <p className="text-base text-slate-700 leading-relaxed">
            Recognizing the two primary categories of hazards helps communities prepare targeted safety plans and respond effectively.
          </p>
        </div>

        {/* Category 1: Natural Disasters (IMAGE LEFT + TEXT RIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/90 bg-white/90 shadow-sm">
              {!naturalImgError ? (
                <img
                  src={GENERATED_IMAGES.flood}
                  alt="Community flood response and rescue operation"
                  referrerPolicy="no-referrer"
                  onError={() => setNaturalImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-sky-50 text-sky-700 text-sm font-medium">
                  Natural Disasters & Monsoon Response
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <div className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
              CATEGORY 01
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Natural Disasters</h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Environmental, geological, and meteorological events that require early warning dissemination and pre-mapped evacuation routes.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {NATURAL_EXAMPLES.map((item) => (
                <div
                  key={item.name}
                  className="p-4 rounded-xl bg-white/88 backdrop-blur-sm border border-white/90 shadow-sm space-y-1"
                >
                  <div className="text-sm font-bold text-slate-900">{item.name}</div>
                  <p className="text-xs text-slate-700 leading-relaxed">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Subtle Divider */}
        <div className="border-t border-teal-200/60" />

        {/* Category 2: Human-Made Disasters (TEXT LEFT + IMAGE RIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
            <div className="text-xs font-semibold tracking-wider text-sky-700 uppercase">
              CATEGORY 02
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Human-Made Disasters</h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Emergencies resulting from industrial operations, infrastructure failures, or hazardous materials handling near residential and transit zones.
            </p>

            <div className="space-y-3 pt-2">
              {HUMAN_MADE_EXAMPLES.map((item) => (
                <div
                  key={item.name}
                  className="p-4 rounded-xl bg-white/88 backdrop-blur-sm border border-white/90 shadow-sm space-y-1"
                >
                  <div className="text-sm font-bold text-slate-900">{item.name}</div>
                  <p className="text-xs text-slate-700 leading-relaxed">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden border border-white/90 bg-white/90 shadow-sm">
              {!humanImgError ? (
                <img
                  src={GENERATED_IMAGES.wildfire}
                  alt="Emergency containment and fire response units"
                  referrerPolicy="no-referrer"
                  onError={() => setHumanImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-sky-50 text-sky-700 text-sm font-medium">
                  Human-Made Hazard Containment & Response
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
