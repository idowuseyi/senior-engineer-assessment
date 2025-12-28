'use client';

import { useState } from 'react';
import IntegrityBadge from '@/components/IntegrityBadge';

// Mock data for demonstration - in production, this would come from Tally.so API or webhooks
interface Submission {
  id: string;
  candidateName: string;
  email: string;
  submittedAt: string;
  timeTaken: number; // in seconds
  tabSwitches: number;
  devToolsAttempts: number;
  scores: {
    aiml: number;
    devops: number;
    compliance: number;
  };
}

const mockSubmissions: Submission[] = [
  {
    id: '1',
    candidateName: 'Jane Smith',
    email: 'jane.smith@example.com',
    submittedAt: '2024-12-28T14:30:00Z',
    timeTaken: 3420,
    tabSwitches: 0,
    devToolsAttempts: 0,
    scores: { aiml: 38, devops: 35, compliance: 32 },
  },
  {
    id: '2',
    candidateName: 'John Doe',
    email: 'john.doe@example.com',
    submittedAt: '2024-12-28T12:15:00Z',
    timeTaken: 2880,
    tabSwitches: 2,
    devToolsAttempts: 0,
    scores: { aiml: 32, devops: 28, compliance: 30 },
  },
  {
    id: '3',
    candidateName: 'Alice Johnson',
    email: 'alice.j@example.com',
    submittedAt: '2024-12-28T10:45:00Z',
    timeTaken: 4200,
    tabSwitches: 5,
    devToolsAttempts: 2,
    scores: { aiml: 25, devops: 22, compliance: 20 },
  },
];

function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${secs}s`;
  }
  return `${minutes}m ${secs}s`;
}

function getMultiplier(tabSwitches: number): number {
  if (tabSwitches === 0) return 1.0;
  if (tabSwitches <= 3) return 0.8;
  return 0.5;
}

function calculateFinalScore(submission: Submission): number {
  const rawScore = submission.scores.aiml + submission.scores.devops + submission.scores.compliance;
  const multiplier = getMultiplier(submission.tabSwitches);
  return Math.round(rawScore * multiplier);
}

function getScoreColor(score: number, max: number): string {
  const percentage = (score / max) * 100;
  if (percentage >= 80) return 'text-emerald-400';
  if (percentage >= 60) return 'text-amber-400';
  return 'text-red-400';
}

export default function ReviewerDashboard() {
  const [selectedSubmission, setSelectedSubmission] = useState<Submission | null>(null);
  const [submissions] = useState<Submission[]>(mockSubmissions);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur-lg border-b border-slate-700/50 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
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
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-semibold text-white">Reviewer Dashboard</h1>
              <p className="text-xs text-slate-400">Candidate Assessment Review</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="px-3 py-1 bg-amber-500/10 text-amber-400 rounded-full text-sm font-medium">
              Internal Use Only
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-4">
            <p className="text-slate-400 text-sm mb-1">Total Submissions</p>
            <p className="text-3xl font-bold text-white">{submissions.length}</p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-4">
            <p className="text-slate-400 text-sm mb-1">Trusted (0 switches)</p>
            <p className="text-3xl font-bold text-emerald-400">
              {submissions.filter((s) => s.tabSwitches === 0).length}
            </p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-4">
            <p className="text-slate-400 text-sm mb-1">Caution (1-3)</p>
            <p className="text-3xl font-bold text-amber-400">
              {submissions.filter((s) => s.tabSwitches >= 1 && s.tabSwitches <= 3).length}
            </p>
          </div>
          <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-xl p-4">
            <p className="text-slate-400 text-sm mb-1">Flagged (4+)</p>
            <p className="text-3xl font-bold text-red-400">
              {submissions.filter((s) => s.tabSwitches >= 4).length}
            </p>
          </div>
        </div>

        {/* Submissions Table */}
        <div className="bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-slate-700/50">
            <h2 className="text-lg font-semibold text-white">Candidate Submissions</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm text-slate-400 border-b border-slate-700/50">
                  <th className="px-4 py-3 font-medium">Candidate</th>
                  <th className="px-4 py-3 font-medium">Submitted</th>
                  <th className="px-4 py-3 font-medium">Duration</th>
                  <th className="px-4 py-3 font-medium">Integrity</th>
                  <th className="px-4 py-3 font-medium">AI/ML</th>
                  <th className="px-4 py-3 font-medium">DevOps</th>
                  <th className="px-4 py-3 font-medium">Compliance</th>
                  <th className="px-4 py-3 font-medium">Final Score</th>
                  <th className="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((submission) => {
                  const finalScore = calculateFinalScore(submission);
                  const maxScore = 120; // 8 questions × 5 points × 3 sections
                  const adjustedMax = Math.round(maxScore * getMultiplier(submission.tabSwitches));

                  return (
                    <tr
                      key={submission.id}
                      className="border-b border-slate-700/30 hover:bg-slate-700/20 transition-colors"
                    >
                      <td className="px-4 py-4">
                        <div>
                          <p className="text-white font-medium">{submission.candidateName}</p>
                          <p className="text-slate-400 text-sm">{submission.email}</p>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-slate-300 text-sm">
                        {new Date(submission.submittedAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </td>
                      <td className="px-4 py-4 text-slate-300 text-sm">
                        {formatDuration(submission.timeTaken)}
                      </td>
                      <td className="px-4 py-4">
                        <IntegrityBadge tabSwitches={submission.tabSwitches} />
                      </td>
                      <td className="px-4 py-4">
                        <span className={`font-medium ${getScoreColor(submission.scores.aiml, 40)}`}>
                          {submission.scores.aiml}/40
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`font-medium ${getScoreColor(submission.scores.devops, 40)}`}>
                          {submission.scores.devops}/40
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`font-medium ${getScoreColor(submission.scores.compliance, 40)}`}>
                          {submission.scores.compliance}/40
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <span className={`text-lg font-bold ${getScoreColor(finalScore, adjustedMax)}`}>
                            {finalScore}
                          </span>
                          <span className="text-slate-500 text-sm">/{adjustedMax}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <button
                          onClick={() => setSelectedSubmission(submission)}
                          className="px-3 py-1.5 bg-indigo-500/10 text-indigo-400 rounded-lg text-sm font-medium hover:bg-indigo-500/20 transition-colors"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Evaluation Rubric */}
        <div className="mt-8 bg-slate-800/50 backdrop-blur border border-slate-700/50 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Evaluation Rubric</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-indigo-400 font-medium mb-2">Level 1-2 (Junior/Mid)</h3>
              <p className="text-slate-400 text-sm">
                Provides a direct definition; ignores scalability, cost, or trade-offs.
              </p>
            </div>
            <div>
              <h3 className="text-amber-400 font-medium mb-2">Level 3-4 (Senior)</h3>
              <p className="text-slate-400 text-sm">
                Mentions trade-offs, specific tools, security implications, and production considerations.
              </p>
            </div>
            <div>
              <h3 className="text-emerald-400 font-medium mb-2">Level 5 (Lead/Staff)</h3>
              <p className="text-slate-400 text-sm">
                Addresses &quot;The Why&quot;, failure modes, architectural long-term maintenance, and edge cases.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-700/50">
            <h3 className="text-white font-medium mb-3">Integrity Multipliers</h3>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-emerald-500 rounded-full" />
                <span className="text-slate-300 text-sm">0 switches = 1.0x (Trusted)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-amber-500 rounded-full" />
                <span className="text-slate-300 text-sm">1-3 switches = 0.8x (Caution)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 bg-red-500 rounded-full" />
                <span className="text-slate-300 text-sm">4+ switches = 0.5x (Flagged)</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Detail Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-800 border border-slate-700 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-700 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">{selectedSubmission.candidateName}</h2>
                <p className="text-slate-400 text-sm">{selectedSubmission.email}</p>
              </div>
              <button
                onClick={() => setSelectedSubmission(null)}
                className="w-8 h-8 rounded-lg bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition-colors"
              >
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Integrity Info */}
              <div className="bg-slate-700/30 rounded-xl p-4">
                <h3 className="text-white font-medium mb-3">Integrity Report</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-slate-400 text-sm">Tab Switches</p>
                    <p className="text-2xl font-bold text-white">{selectedSubmission.tabSwitches}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">DevTools Attempts</p>
                    <p className="text-2xl font-bold text-white">{selectedSubmission.devToolsAttempts}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Time Taken</p>
                    <p className="text-2xl font-bold text-white">{formatDuration(selectedSubmission.timeTaken)}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm">Integrity Status</p>
                    <div className="mt-1">
                      <IntegrityBadge tabSwitches={selectedSubmission.tabSwitches} />
                    </div>
                  </div>
                </div>
              </div>

              {/* Scores */}
              <div className="bg-slate-700/30 rounded-xl p-4">
                <h3 className="text-white font-medium mb-3">Section Scores</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-300">AI/ML</span>
                      <span className="text-white font-medium">{selectedSubmission.scores.aiml}/40</span>
                    </div>
                    <div className="h-2 bg-slate-600 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full"
                        style={{ width: `${(selectedSubmission.scores.aiml / 40) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-300">DevOps</span>
                      <span className="text-white font-medium">{selectedSubmission.scores.devops}/40</span>
                    </div>
                    <div className="h-2 bg-slate-600 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-purple-500 rounded-full"
                        style={{ width: `${(selectedSubmission.scores.devops / 40) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-300">Compliance</span>
                      <span className="text-white font-medium">{selectedSubmission.scores.compliance}/40</span>
                    </div>
                    <div className="h-2 bg-slate-600 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full"
                        style={{ width: `${(selectedSubmission.scores.compliance / 40) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Final Score */}
              <div className="bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-xl p-4 text-center">
                <p className="text-slate-300 text-sm mb-1">Final Adjusted Score</p>
                <p className="text-4xl font-bold text-white">
                  {calculateFinalScore(selectedSubmission)}
                  <span className="text-xl text-slate-400">
                    /{Math.round(120 * getMultiplier(selectedSubmission.tabSwitches))}
                  </span>
                </p>
                <p className="text-slate-400 text-sm mt-1">
                  Multiplier: {getMultiplier(selectedSubmission.tabSwitches)}x
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
