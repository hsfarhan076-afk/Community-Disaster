import React from 'react';
import { ProjectLogo } from './ProjectLogo';
import { PROJECT_IDENTITY } from '../data/projectData';

export const ClosingAndFooter: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-white py-14 border-t border-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          {/* Brand & Institution */}
          <div className="md:col-span-7 space-y-3">
            <div className="flex items-center gap-3">
              <ProjectLogo size="sm" variant="dark" />
              <span className="font-bold text-white text-sm sm:text-base">
                {PROJECT_IDENTITY.title}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              Malnad College of Engineering, Hassan · Department of Computer Science & Engineering
            </p>
            <p className="text-xs text-sky-400">
              VTU Social Connect & Responsibility (SCR) Academic Initiative
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-5 flex flex-wrap gap-x-6 gap-y-2 md:justify-end items-start text-xs sm:text-sm text-slate-300">
            <a href="#home" className="hover:text-sky-400 transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-sky-400 transition-colors">
              About
            </a>
            <a href="#disaster-info" className="hover:text-sky-400 transition-colors">
              Disaster Information
            </a>
            <a href="#preparedness" className="hover:text-sky-400 transition-colors">
              Preparedness
            </a>
            <a href="#emergency-services" className="hover:text-sky-400 transition-colors">
              Emergency Services
            </a>
            <a href="#team" className="hover:text-sky-400 transition-colors">
              Team
            </a>
          </div>
        </div>

        {/* Copyright Information */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {PROJECT_IDENTITY.title}. All rights reserved.
          </div>
          <div>
            Malnad College of Engineering, Hassan · Dept. of CSE
          </div>
        </div>
      </div>
    </footer>
  );
};
