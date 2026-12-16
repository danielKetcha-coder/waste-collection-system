import React from 'react';

const MyReports = ({ setCurrentPage }) => {
  return (
    <main>
      <div className="top-actions">
        <h1>My reports</h1>
        <button
          onClick={() => setCurrentPage('report')}
          className="btn btn-primary btn-small"
        >
          + New report
        </button>
      </div>

      <div className="report-card">
        <div className="info">
          <strong>Plastic waste – Bonanjo</strong>
          <span className="status inprogress">In progress</span>
        </div>
        <button
          onClick={() => setCurrentPage('track')}
          className="btn btn-secondary btn-small"
        >
          Track
        </button>
      </div>

      <div className="report-card">
        <div className="info">
          <strong>Household waste – Mvog-Ada</strong>
          <span className="status collected">Collected</span>
        </div>
        <button
          onClick={() => setCurrentPage('track')}
          className="btn btn-secondary btn-small"
        >
          Track
        </button>
      </div>
    </main>
  );
};

export default MyReports;