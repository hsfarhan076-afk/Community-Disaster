import React, { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import {
  MinimalFeedbackValues,
  validateMinimalFeedback,
} from '../utils/disasterLogic';

const INITIAL_VALUES: MinimalFeedbackValues = {
  name: '',
  awareOfServices: '',
  suggestions: '',
};

const FOUR_PROJECT_OUTCOMES = [
  {
    title: 'Improved Awareness',
    description: 'Accessible hazard information helps citizens understand risks before emergencies occur.',
  },
  {
    title: 'Faster Response',
    description: 'Structured alert channels support quicker protective action during critical incidents.',
  },
  {
    title: 'Better Coordination',
    description: 'Centralized directories strengthen communication between residents and emergency services.',
  },
  {
    title: 'Reduced Disaster Impact',
    description: 'Timely preparedness guidelines help reduce potential casualties and property loss.',
  },
];

export const SurveyAndArchitecture: React.FC = () => {
  const [values, setValues] = useState<MinimalFeedbackValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<Partial<Record<keyof MinimalFeedbackValues, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = validateMinimalFeedback(values);
    if (!result.isValid) {
      setErrors(result.errors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setValues(INITIAL_VALUES);
  };

  return (
    <div>
      {/* 11. COMMUNITY FEEDBACK — Short Section with 3 Essential Fields */}
      <section id="feedback" className="py-20 lg:py-24 liquid-section-bg-soft border-b border-teal-200/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-3 text-center">
            <div className="text-xs font-semibold tracking-widest text-sky-700 uppercase">
              CITIZEN INPUT
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Community <span className="text-sky-700">Feedback</span>
            </h2>
            <p className="text-base text-slate-700">
              Share your awareness of local emergency services and suggestions to improve neighborhood disaster preparedness.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl bg-white/90 backdrop-blur-md border border-white/90 shadow-sm p-6 sm:p-8 space-y-5"
          >
            {/* Field 1: Name (optional) */}
            <div className="space-y-1.5">
              <label
                htmlFor="feedback-name"
                className="block text-sm font-semibold text-slate-900"
              >
                Name <span className="text-slate-400 font-normal">(optional)</span>
              </label>
              <input
                id="feedback-name"
                type="text"
                value={values.name}
                onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Your name"
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600"
              />
            </div>

            {/* Field 2: Awareness of emergency services */}
            <div className="space-y-1.5">
              <label
                htmlFor="feedback-awareness"
                className="block text-sm font-semibold text-slate-900"
              >
                Awareness of emergency services
              </label>
              <select
                id="feedback-awareness"
                value={values.awareOfServices}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, awareOfServices: e.target.value }))
                }
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 focus:outline-none focus:border-sky-600"
              >
                <option value="">Select awareness level...</option>
                <option value="Yes, aware of local emergency services">
                  Yes, aware of local emergency services
                </option>
                <option value="Partially aware">Partially aware</option>
                <option value="Not aware of local services">
                  Not aware of local services
                </option>
              </select>
              {errors.awareOfServices && (
                <p className="text-xs text-slate-900 font-medium flex items-center gap-1.5 pt-1">
                  <AlertCircle className="w-3.5 h-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                  <span>{errors.awareOfServices}</span>
                </p>
              )}
            </div>

            {/* Field 3: Suggestions for improvement */}
            <div className="space-y-1.5">
              <label
                htmlFor="feedback-suggestions"
                className="block text-sm font-semibold text-slate-900"
              >
                Suggestions for improvement
              </label>
              <textarea
                id="feedback-suggestions"
                rows={3}
                value={values.suggestions}
                onChange={(e) =>
                  setValues((prev) => ({ ...prev, suggestions: e.target.value }))
                }
                placeholder="What improvements would help your community during disasters?"
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-600"
              />
              {errors.suggestions && (
                <p className="text-xs text-slate-900 font-medium flex items-center gap-1.5 pt-1">
                  <AlertCircle className="w-3.5 h-3.5 text-sky-600 shrink-0" aria-hidden="true" />
                  <span>{errors.suggestions}</span>
                </p>
              )}
            </div>

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0"
              >
                Submit Feedback
              </button>
              <span className="text-xs text-slate-500">
                Demonstration form · Stored in temporary session state.
              </span>
            </div>

            {submitted && (
              <div
                role="status"
                className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-2.5 text-xs sm:text-sm text-slate-800"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                <span>Thank you. Your community feedback has been recorded for this session.</span>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* 12. PROJECT IMPACT — Four Simple Expected Project Outcomes */}
      <section className="py-20 lg:py-24 liquid-section-bg border-b border-teal-200/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-semibold tracking-widest text-emerald-800 uppercase">
              EXPECTED PROJECT OUTCOMES
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Project <span className="text-sky-700">Impact</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FOUR_PROJECT_OUTCOMES.map((outcome, index) => (
              <div
                key={outcome.title}
                className="rounded-2xl bg-white/90 backdrop-blur-sm border border-white/90 shadow-sm p-6 space-y-2.5"
              >
                <div className="text-xs font-mono font-bold text-emerald-600 tabular-nums">
                  0{index + 1}
                </div>
                <h3 className="text-base font-bold text-slate-900">{outcome.title}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {outcome.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
