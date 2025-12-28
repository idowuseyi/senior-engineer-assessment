'use client';

import { useAntiCheat } from '@/hooks/useAntiCheat';
import DevToolsBlocker from './DevToolsBlocker';
import IntegrityBadge from './IntegrityBadge';

interface AssessmentContainerProps {
  tallyFormId: string;
  children?: React.ReactNode;
}

export default function AssessmentContainer({ tallyFormId }: AssessmentContainerProps) {
  const { tabSwitches, getDuration, devToolsAttempts } = useAntiCheat();

  // Build the Tally embed URL with hidden field data
  const getTallyUrl = () => {
    const duration = getDuration();
    const params = new URLSearchParams({
      hideTitle: '1',
      transparentBackground: '1',
      time_taken: duration.toString(),
      tab_switches: tabSwitches.toString(),
      devtools_attempts: devToolsAttempts.toString(),
    });
    return `https://tally.so/embed/${tallyFormId}?${params.toString()}`;
  };

  return (
    <DevToolsBlocker>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-40 bg-slate-900/80 backdrop-blur-lg border-b border-slate-700/50">
          <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-semibold text-white">Senior Engineer Assessment</h1>
                <p className="text-xs text-slate-400">AI/ML • DevOps • Compliance</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Timer Display */}
              <div className="hidden sm:flex items-center gap-2 text-slate-400 text-sm">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Time is being tracked</span>
              </div>

              {/* Integrity Badge */}
              <IntegrityBadge tabSwitches={tabSwitches} />
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="pt-20 pb-8 px-4">
          <div className="max-w-5xl mx-auto">
            {/* Instructions Card */}
            <div className="mb-6 bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-indigo-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-white mb-2">Assessment Guidelines</h2>
                  <ul className="text-slate-300 text-sm space-y-1.5">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                      This assessment contains 24 questions across 3 sections
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                      Your time and focus are being monitored for integrity
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                      Switching tabs or windows will be recorded
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full" />
                      Answer based on your experience—depth matters more than length
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Tally Form Container */}
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden" style={{ minHeight: '80vh' }}>
              <iframe
                src={getTallyUrl()}
                width="100%"
                height="100%"
                frameBorder="0"
                title="Senior Engineer Assessment"
                className="w-full"
                style={{ minHeight: '80vh' }}
                allow="payment"
              />
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="py-6 text-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} Senior Engineering Assessment Platform</p>
        </footer>
      </div>
    </DevToolsBlocker>
  );
}
