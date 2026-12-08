import React, { useState } from 'react';
import { PhoneCall, Info, ShieldCheck } from 'lucide-react';
import {
  GENERATED_IMAGES,
  DEMONSTRATION_ALERTS,
  EMERGENCY_CONTACTS,
} from '../data/projectData';
import { filterAlertsBySeverity } from '../utils/disasterLogic';

const PREPAREDNESS_PHASES = [
  {
    step: '01',
    phase: 'BEFORE',
    title: 'Before a Disaster',
    description: 'Prepare an emergency kit, save contacts and identify safe locations.',
    items: [
      'Assemble a 72-hour household emergency supply and first-aid kit.',
      'Save verified helpline numbers and family contact lists.',
      'Identify nearby elevated assembly areas and evacuation routes.',
    ],
  },
  {
    step: '02',
    phase: 'DURING',
    title: 'During a Disaster',
    description: 'Stay calm, follow official instructions and move to safety.',
    items: [
      'Remain calm and follow official emergency broadcasts.',
      'Evacuate promptly to designated safe zones when instructed.',
      'Avoid flooded roads, damaged structures, and downed power lines.',
    ],
  },
  {
    step: '03',
    phase: 'AFTER',
    title: 'After a Disaster',
    description: 'Check for injuries, avoid damaged structures and follow recovery instructions.',
    items: [
      'Check for injuries and administer basic first aid if required.',
      'Stay clear of weakened structures and report utility hazards.',
      'Follow official recovery guidelines and assist neighbors safely.',
    ],
  },
];

export const PreparednessAndAlerts: React.FC = () => {
  const [prepImgError, setPrepImgError] = useState(false);
  const [selectedSeverity, setSelectedSeverity] = useState<
    'All' | 'Critical' | 'Warning' | 'Advisory'
  >('All');

  const filteredAlerts = filterAlertsBySeverity(DEMONSTRATION_ALERTS, selectedSeverity);

  return (
    <div>
      {/* 8. PREPAREDNESS GUIDELINES — "Be Prepared. Stay Safe." */}
      <section id="preparedness" className="py-20 lg:py-24 liquid-section-bg border-b border-teal-200/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-3">
              <div className="text-xs font-semibold tracking-widest text-sky-700 uppercase">
                PREPAREDNESS GUIDELINES
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Be Prepared. <span className="text-sky-700">Stay Safe.</span>
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                Essential actions structured into three clear phases—before, during, and after an emergency—to protect lives and reduce community risk.
              </p>
            </div>

            {/* One Supporting Image Alongside the Section */}
            <div className="lg:col-span-6">
              <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/90 bg-white/90 shadow-sm">
                {!prepImgError ? (
                  <img
                    src={GENERATED_IMAGES.landslide}
                    alt="Slope safety monitoring and highway preparedness barriers in Karnataka"
                    referrerPolicy="no-referrer"
                    onError={() => setPrepImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-sky-50 text-sky-700 text-sm font-medium">
                    Community Preparedness & Hazard Mitigation
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Three Clean Columns: BEFORE, DURING, AFTER */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PREPAREDNESS_PHASES.map((col) => (
              <div
                key={col.phase}
                className="rounded-2xl bg-white/90 backdrop-blur-md border border-white/90 p-6 sm:p-7 space-y-4 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold tracking-widest text-sky-700">
                    {col.phase}
                  </span>
                  <span className="text-xs font-mono text-slate-400 tabular-nums">
                    {col.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{col.title}</h3>
                <p className="text-sm font-medium text-slate-700 leading-relaxed">
                  {col.description}
                </p>
                <ul className="pt-2 border-t border-slate-100 space-y-2 text-xs sm:text-sm text-slate-600">
                  {col.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-sky-600 font-bold" aria-hidden="true">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. EMERGENCY INFORMATION — Demonstration Alerts, Emergency Contact Directory & Safety Info */}
      <section id="emergency-services" className="py-20 lg:py-24 liquid-section-bg-soft border-b border-teal-200/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="text-xs font-semibold tracking-widest text-sky-700 uppercase">
                EMERGENCY INFORMATION
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
                Alerts & <span className="text-sky-700">Emergency Contacts</span>
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">
                Demonstration alert advisories and verified national emergency contact directories for rapid response coordination.
              </p>
            </div>

            {/* Clean Light-Blue / Monochrome Filter for Demonstration Alerts */}
            <div
              role="group"
              aria-label="Filter demonstration alerts"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/85 backdrop-blur-sm border border-white/90 shadow-sm self-start"
            >
              {(['All', 'Critical', 'Warning', 'Advisory'] as const).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedSeverity(level)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selectedSeverity === level
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Emergency Alerts Demonstration */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white/90 backdrop-blur-sm border border-white/90 shadow-sm text-xs text-slate-700">
                <span className="font-semibold text-slate-900 flex items-center gap-2">
                  <Info className="w-4 h-4 text-sky-600 shrink-0" aria-hidden="true" />
                  <span>Demonstration Data — Not an Official Live Broadcast</span>
                </span>
                <span className="font-mono text-sky-700 tabular-nums">
                  {filteredAlerts.length} Sample Alerts
                </span>
              </div>

              <div className="space-y-3.5">
                {filteredAlerts.map((alert) => (
                  <article
                    key={alert.id}
                    className="rounded-2xl bg-white/92 backdrop-blur-sm border border-white/90 shadow-sm p-5 sm:p-6 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 font-semibold">
                        <span className="text-sky-600 uppercase tracking-wider">
                          {alert.severity}
                        </span>
                        <span className="text-slate-300" aria-hidden="true">·</span>
                        <span className="text-slate-600">{alert.category}</span>
                      </div>
                      <span className="text-slate-400 font-mono">{alert.dateTime}</span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900">{alert.title}</h3>
                    <div className="text-xs font-medium text-slate-500">{alert.location}</div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {alert.description}
                    </p>
                    <div className="pt-2 text-xs text-slate-700">
                      <strong className="text-slate-900">Safety Action: </strong>
                      {alert.recommendedActions[0]}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Right Column: Emergency Contact Directory & Safety Note */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl bg-white/92 backdrop-blur-sm border border-white/90 shadow-sm p-6 space-y-4">
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900">
                    Emergency Contact Directory
                  </h3>
                  <p className="text-xs text-slate-500">
                    Verified national helplines (India) and clearly labelled sample entries.
                  </p>
                </div>

                <div className="divide-y divide-slate-200">
                  {EMERGENCY_CONTACTS.map((contact) => (
                    <div
                      key={contact.id}
                      className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="text-xs font-semibold text-sky-600">
                          {contact.category}
                        </div>
                        <div className="text-sm font-bold text-slate-900">
                          {contact.serviceName}
                        </div>
                        <div className="text-xs text-slate-500">
                          {contact.verificationLabel}
                        </div>
                      </div>

                      {contact.isVerified ? (
                        <a
                          href={`tel:${contact.contactNumber}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold font-mono text-white bg-sky-600 hover:bg-sky-700 transition-colors shrink-0 tabular-nums"
                        >
                          <PhoneCall className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{contact.contactNumber}</span>
                        </a>
                      ) : (
                        <span className="text-xs font-medium text-slate-500 shrink-0">
                          Sample Data
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Concise Safety Information Note */}
              <div className="rounded-2xl bg-emerald-50/90 backdrop-blur-sm border border-emerald-200 shadow-sm p-5 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1 text-xs text-slate-700 leading-relaxed">
                  <div className="font-bold text-slate-900">Essential Safety Reminder</div>
                  <p>
                    During any life-threatening emergency, always dial <strong>112</strong> or follow instructions issued directly by local district administration and rescue personnel.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
