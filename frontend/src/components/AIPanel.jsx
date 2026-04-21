import React from 'react';

const AIPanel = ({ insights }) => {
  if (!insights) {
    return <div className="ai-panel"><div className="loading">Loading AI insights...</div></div>;
  }

  return (
    <div className="ai-panel">
      <div className="ai-header">
        <h2>🤖 Explainable AI Insights</h2>
        <p>Understanding WHY you study the way you do</p>
      </div>

      <div className="insights-grid">
        <div className="insight-card">
          <h3>📊 Consistency Score</h3>
          <div className="score-badge">{insights.consistencyScore}%</div>
          <p>{insights.explanations?.consistencyExplanation}</p>
        </div>

        <div className="insight-card">
          <h3>⏰ Study Style</h3>
          <div className="style-badge">{insights.studyStyle}</div>
          <p>{insights.explanations?.styleExplanation}</p>
        </div>

        <div className="insight-card">
          <h3>⚠️ Burnout Risk</h3>
          <div className={`risk-badge ${insights.burnoutRisk?.risk?.toLowerCase()}`}>
            {insights.burnoutRisk?.risk} Risk
          </div>
          <p>{insights.burnoutRisk?.reason}</p>
          {insights.burnoutRisk?.recommendation && <div className="recommendation">💡 {insights.burnoutRisk.recommendation}</div>}
        </div>

        <div className="insight-card">
          <h3>🎯 Focus Analysis</h3>
          <p>{insights.focusDropAnalysis?.pattern}</p>
          <div className="recommendation">💡 {insights.focusDropAnalysis?.recommendation}</div>
        </div>
      </div>
    </div>
  );
};

export default AIPanel;