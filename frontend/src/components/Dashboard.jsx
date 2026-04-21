import React from 'react';
import { Line, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Dashboard = ({ sessions, insights }) => {
  const totalHours = sessions.reduce((sum, s) => sum + (s.duration / 60), 0);
  const avgFocus = sessions.length > 0 
    ? sessions.reduce((sum, s) => sum + s.focusLevel, 0) / sessions.length 
    : 0;

  const last7Days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return d.toLocaleDateString();
  }).reverse();

  const dailyHours = last7Days.map(date => {
    return sessions
      .filter(s => new Date(s.date).toLocaleDateString() === date)
      .reduce((sum, s) => sum + (s.duration / 60), 0);
  });

  const lineChartData = {
    labels: last7Days,
    datasets: [
      {
        label: 'Study Hours',
        data: dailyHours,
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.4
      }
    ]
  };

  const subjectData = sessions.reduce((acc, session) => {
    acc[session.subject] = (acc[session.subject] || 0) + (session.duration / 60);
    return acc;
  }, {});

  const doughnutData = {
    labels: Object.keys(subjectData),
    datasets: [
      {
        data: Object.values(subjectData),
        backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40']
      }
    ]
  };

  return (
    <div className="dashboard">
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Study Hours</h3>
          <div className="stat-value">{totalHours.toFixed(1)} hrs</div>
        </div>
        <div className="stat-card">
          <h3>Total Sessions</h3>
          <div className="stat-value">{sessions.length}</div>
        </div>
        <div className="stat-card">
          <h3>Average Focus</h3>
          <div className="stat-value">{avgFocus.toFixed(1)}/10</div>
        </div>
        <div className="stat-card">
          <h3>Consistency Score</h3>
          <div className="stat-value">{insights?.consistencyScore || 0}%</div>
        </div>
      </div>

      <div className="charts-container">
        <div className="chart-card">
          <h3>Daily Study Pattern</h3>
          <Line data={lineChartData} options={{ responsive: true }} />
        </div>
        <div className="chart-card">
          <h3>Subject Distribution</h3>
          <Doughnut data={doughnutData} options={{ responsive: true }} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;