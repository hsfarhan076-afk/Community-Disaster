/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutProblemObjectives } from './components/AboutProblemObjectives';
import { DisasterCenterSection } from './components/DisasterCenterSection';
import { PreparednessAndAlerts } from './components/PreparednessAndAlerts';
import { EvacuationAndContacts } from './components/EvacuationAndContacts';
import { SurveyAndArchitecture } from './components/SurveyAndArchitecture';
import { MethodologyOutcomesTeam } from './components/MethodologyOutcomesTeam';
import { ClosingAndFooter } from './components/ClosingAndFooter';

export default function App() {
  return (
    <div className="min-h-screen liquid-section-bg text-slate-900 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutProblemObjectives />
        <DisasterCenterSection />
        <PreparednessAndAlerts />
        <EvacuationAndContacts />
        <SurveyAndArchitecture />
        <MethodologyOutcomesTeam />
      </main>
      <ClosingAndFooter />
    </div>
  );
}
