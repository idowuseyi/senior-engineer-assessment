'use client';

import { useEffect, useState, useCallback } from 'react';

export interface AntiCheatState {
  tabSwitches: number;
  startTime: number;
  devToolsAttempts: number;
  isDevToolsOpen: boolean;
}

export const useAntiCheat = () => {
  const [tabSwitches, setTabSwitches] = useState(0);
  const [startTime] = useState(Date.now());
  const [devToolsAttempts, setDevToolsAttempts] = useState(0);
  const [isDevToolsOpen, setIsDevToolsOpen] = useState(false);

  // Detect DevTools via debugger timing
  const detectDevTools = useCallback(() => {
    const threshold = 160;
    const before = performance.now();
    // eslint-disable-next-line no-debugger
    debugger;
    const after = performance.now();
    if (after - before > threshold) {
      setIsDevToolsOpen(true);
    }
  }, []);

  useEffect(() => {
    // Tab/window focus tracking
    const handleBlur = () => setTabSwitches((s) => s + 1);

    // Prevent copy/paste
    const preventCopyPaste = (e: ClipboardEvent) => {
      e.preventDefault();
      return false;
    };

    // Prevent right-click context menu
    const preventContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      return false;
    };

    // Prevent text selection
    const preventSelect = (e: Event) => {
      e.preventDefault();
      return false;
    };

    // Block DevTools keyboard shortcuts
    const blockDevToolsShortcuts = (e: KeyboardEvent) => {
      // F12
      if (e.key === 'F12') {
        e.preventDefault();
        setDevToolsAttempts((s) => s + 1);
        return false;
      }

      // Ctrl+Shift+I / Cmd+Shift+I (Windows/Mac DevTools)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'I') {
        e.preventDefault();
        setDevToolsAttempts((s) => s + 1);
        return false;
      }

      // Ctrl+Shift+J / Cmd+Shift+J (Console)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'J') {
        e.preventDefault();
        setDevToolsAttempts((s) => s + 1);
        return false;
      }

      // Ctrl+Shift+C / Cmd+Shift+C (Element inspector)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'C') {
        e.preventDefault();
        setDevToolsAttempts((s) => s + 1);
        return false;
      }

      // Cmd+Option+I (Mac alternative)
      if (e.metaKey && e.altKey && e.key === 'i') {
        e.preventDefault();
        setDevToolsAttempts((s) => s + 1);
        return false;
      }

      // Cmd+Option+J (Mac Console)
      if (e.metaKey && e.altKey && e.key === 'j') {
        e.preventDefault();
        setDevToolsAttempts((s) => s + 1);
        return false;
      }

      // Ctrl+U / Cmd+U (View Source)
      if ((e.ctrlKey || e.metaKey) && e.key === 'u') {
        e.preventDefault();
        return false;
      }

      return true;
    };

    // Add all event listeners
    window.addEventListener('blur', handleBlur);
    document.addEventListener('copy', preventCopyPaste);
    document.addEventListener('cut', preventCopyPaste);
    document.addEventListener('paste', preventCopyPaste);
    document.addEventListener('contextmenu', preventContextMenu);
    document.addEventListener('selectstart', preventSelect);
    document.addEventListener('keydown', blockDevToolsShortcuts);

    // Periodic DevTools detection (less aggressive, runs every 5 seconds)
    // Disabled by default as it can be intrusive
    // const devToolsInterval = setInterval(detectDevTools, 5000);

    // Cleanup
    return () => {
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('copy', preventCopyPaste);
      document.removeEventListener('cut', preventCopyPaste);
      document.removeEventListener('paste', preventCopyPaste);
      document.removeEventListener('contextmenu', preventContextMenu);
      document.removeEventListener('selectstart', preventSelect);
      document.removeEventListener('keydown', blockDevToolsShortcuts);
      // clearInterval(devToolsInterval);
    };
  }, [detectDevTools]);

  // Calculate duration in seconds
  const getDuration = useCallback(() => {
    return Math.floor((Date.now() - startTime) / 1000);
  }, [startTime]);

  // Get integrity level based on tab switches
  const getIntegrityLevel = useCallback(() => {
    if (tabSwitches === 0) return { level: 'trusted', multiplier: 1.0, color: 'green' };
    if (tabSwitches <= 3) return { level: 'caution', multiplier: 0.8, color: 'yellow' };
    return { level: 'flagged', multiplier: 0.5, color: 'red' };
  }, [tabSwitches]);

  return {
    tabSwitches,
    startTime,
    devToolsAttempts,
    isDevToolsOpen,
    getDuration,
    getIntegrityLevel,
  };
};
