import React from 'react';

const WeeklyReport = ({ insights }) => {
  const weeklyData = insights?.weeklySummary;

  if (!weeklyData) {
    return <div className="weekly-report"><div className="loading">Complete at least one week of study logging!</div></div>;
  }

  return (
    <div className="weekly-report">
      <h2>📝 Weekly Performance Report</h2>
      <div className="report-stats">
        <div className="stat-item"><span>Total Hours:</span><strong>{weeklyData.totalHours} hrs</strong></div>
        <div className="stat-item"><span>Average Focus:</span><strong>{weeklyData.averageFocus}/10</strong></div>
        <div className="stat-item"><span>Total Sessions:</span><strong>{weeklyData.totalSessions}</strong></div>
        <div className="stat-item"><span>Top Subject:</span><strong>{weeklyData.topSubject}</strong></div>
      </div>
      <div className="improvement-section">
        <h3>💡 Improvement Suggestions</h3>
        <p>{weeklyData.improvement}</p>
      </div>
    </div>
  );
};

export default WeeklyReport;