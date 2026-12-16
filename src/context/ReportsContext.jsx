import { createContext, useContext, useEffect, useState } from 'react';
import { mockReports } from '../data/mockReports';

const ReportsContext = createContext();

export function ReportsProvider({ children }) {
  const [reports, setReports] = useState(() => {
    const saved = localStorage.getItem('reports');
    return saved ? JSON.parse(saved) : mockReports;
  });

  useEffect(() => {
    localStorage.setItem('reports', JSON.stringify(reports));
  }, [reports]);

  const addReport = (report) => {
    setReports([report, ...reports]);
  };

  return (
    <ReportsContext.Provider value={{ reports, addReport }}>
      {children}
    </ReportsContext.Provider>
  );
}

export function useReports() {
  return useContext(ReportsContext);
}