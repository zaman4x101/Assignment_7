'use client';
import { createContext, useContext, useState, useCallback } from 'react';

const TimelineContext = createContext(null);

export function TimelineProvider({ children }) {
  const [timeline, setTimeline] = useState([]);

  const addEntry = useCallback((entry) => {
    setTimeline(prev => [entry, ...prev]);
  }, []);

  return (
    <TimelineContext.Provider value={{ timeline, addEntry }}>
      {children}
    </TimelineContext.Provider>
  );
}

export function useTimeline() {
  const ctx = useContext(TimelineContext);
  if (!ctx) throw new Error('useTimeline must be used within TimelineProvider');
  return ctx;
}
