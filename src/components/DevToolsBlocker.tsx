'use client';

import { useEffect, useState } from 'react';

interface DevToolsBlockerProps {
  children: React.ReactNode;
  onViolation?: (type: string) => void;
}

export default function DevToolsBlocker({ children, onViolation }: DevToolsBlockerProps) {
  const [violations, setViolations] = useState<string[]>([]);
  const [showWarning, setShowWarning] = useState(false);

  useEffect(() => {
    const handleViolation = (type: string) => {
      setViolations((prev) => [...prev, type]);
      setShowWarning(true);
      onViolation?.(type);

      // Hide warning after 3 seconds
      setTimeout(() => setShowWarning(false), 3000);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // F12
      if (e.key === 'F12') {
        e.preventDefault();
        e.stopPropagation();
        handleViolation('F12');
        return false;
      }

      // Ctrl+Shift+I / Cmd+Shift+I
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'I' || e.key === 'i')) {
        e.preventDefault();
        e.stopPropagation();
        handleViolation('DevTools Shortcut');
        return false;
      }

      // Ctrl+Shift+J / Cmd+Shift+J
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'J' || e.key === 'j')) {
        e.preventDefault();
        e.stopPropagation();
        handleViolation('Console Shortcut');
        return false;
      }

      // Ctrl+Shift+C / Cmd+Shift+C
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'C' || e.key === 'c')) {
        e.preventDefault();
        e.stopPropagation();
        handleViolation('Inspector Shortcut');
        return false;
      }

      // Cmd+Option+I (Mac)
      if (e.metaKey && e.altKey && (e.key === 'I' || e.key === 'i')) {
        e.preventDefault();
        e.stopPropagation();
        handleViolation('Mac DevTools');
        return false;
      }

      // Cmd+Option+J (Mac)
      if (e.metaKey && e.altKey && (e.key === 'J' || e.key === 'j')) {
        e.preventDefault();
        e.stopPropagation();
        handleViolation('Mac Console');
        return false;
      }

      return true;
    };

    // Capture phase to intercept before propagation
    document.addEventListener('keydown', handleKeyDown, true);

    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
    };
  }, [onViolation]);

  return (
    <div className="relative">
      {/* Warning Toast */}
      {showWarning && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 animate-pulse">
          <div className="bg-red-600 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-3">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            <span className="font-medium">Developer tools are disabled during assessment</span>
          </div>
        </div>
      )}

      {/* Violation counter (invisible, for debugging) */}
      <div className="hidden" data-violations={violations.length}>
        {violations.join(', ')}
      </div>

      {children}
    </div>
  );
}
