import React from 'react';
import { PROJECT_IDENTITY } from '../data/projectData';

export const MethodologyOutcomesTeam: React.FC = () => {
  return (
    <section id="team" className="py-20 lg:py-24 liquid-section-bg-soft">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading: "Project Team" */}
        <div className="max-w-2xl space-y-2">
          <div className="text-xs font-semibold tracking-widest text-sky-700 uppercase">
            MALNAD COLLEGE OF ENGINEERING, HASSAN
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Project <span className="text-sky-700">Team</span>
          </h2>
          <p className="text-base text-slate-700">
            Department of Computer Science & Engineering · Social Connect & Responsibility (SCR).
          </p>
        </div>

        {/* Four Minimal Team Profiles in a Clean Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PROJECT_IDENTITY.teamMembers.map((member) => (
            <div
              key={member.usn}
              className="rounded-2xl bg-white/92 backdrop-blur-sm border border-white/90 shadow-sm p-6 space-y-4 hover:border-sky-300 transition-colors"
            >
              {/* Simple Monochrome / Light-Blue Initials Avatar */}
              <div className="w-11 h-11 rounded-full bg-slate-900 text-white font-mono text-sm font-bold flex items-center justify-center">
                {member.initials}
              </div>

              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900">{member.name}</h3>
                <div className="text-xs font-mono font-semibold text-sky-600 tabular-nums">
                  {member.usn}
                </div>
                <div className="text-xs text-slate-500 pt-1">
                  {member.department}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Below the Team: Faculty Mentor */}
        <div className="rounded-2xl bg-white/92 backdrop-blur-sm border border-white/90 shadow-sm p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-sky-600 text-white font-mono text-sm font-bold flex items-center justify-center shrink-0">
              NR
            </div>
            <div className="space-y-0.5">
              <div className="text-xs font-semibold tracking-wider text-sky-600 uppercase">
                Faculty Mentor
              </div>
              <h3 className="text-xl font-bold text-slate-900">
                {PROJECT_IDENTITY.facultyMentor.name}
              </h3>
              <p className="text-sm text-slate-600">
                {PROJECT_IDENTITY.facultyMentor.department}
              </p>
            </div>
          </div>

          <div className="text-xs sm:text-sm font-medium text-slate-600 sm:text-right">
            <div className="font-semibold text-slate-900">
              Malnad College of Engineering, Hassan.
            </div>
            <div className="text-slate-500">
              Visvesvaraya Technological University (VTU)
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
