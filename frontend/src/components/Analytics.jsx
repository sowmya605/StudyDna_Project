import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const Analytics = ({ sessions }) => {
  const subjectPerformance = sessions.reduce((acc, session) => {
    if (!acc[session.subject]) {
      acc[session.subject] = { totalFocus: 0, count: 0, totalHours: 0 };
    }
    acc[session.subject].totalFocus += session.focusLevel;
    acc[session.subject].count += 1;
    acc[session.subject].totalHours += session.duration / 60;
    return acc;
  }, {});

  const subjects = Object.keys(subjectPerformance);
  const avgFocusData = subjects.map(s => 
    (subjectPerformance[s].totalFocus / subjectPerformance[s].count).toFixed(1)
  );
  const hoursData = subjects.map(s => subjectPerformance[s].totalHours.toFixed(1));

  const barChartData = {
    labels: subjects,
    datasets: [
      {
        label: 'Average Focus Level',
        data: avgFocusData,
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgb(75, 192, 192)',
        borderWidth: 1,
        yAxisID: 'y'
      },
      {
        label: 'Total Hours',
        data: hoursData,
        backgroundColor: 'rgba(153, 102, 255, 0.6)',
        borderColor: 'rgb(153, 102, 255)',
        borderWidth: 1,
        yAxisID: 'y1'
      }
    ]
  };

  const options = {
    responsive: true,
    interaction: { mode: 'index', intersect: false },
    plugins: { title: { display: true, text: 'Subject-wise Performance Analysis' } },
    scales: {
      y: { title: { display: true, text: 'Focus Level (1-10)' }, min: 0, max: 10 },
      y1: { position: 'right', title: { display: true, text: 'Hours Studied' }, grid: { drawOnChartArea: false } }
    }
  };

  return (
    <div className="analytics">
      <h2>📊 Detailed Analytics</h2>
      <div className="chart-container">
        <Bar data={barChartData} options={options} />
      </div>
      
      <div className="analytics-table">
        <h3>Session Details</h3>
        <table>
          <thead>
            <tr><th>Date</th><th>Subject</th><th>Duration</th><th>Focus</th><th>Time</th></tr>
          </thead>
          <tbody>
            {sessions.slice().reverse().slice(0, 10).map((session, idx) => (
              <tr key={idx}>
                <td>{new Date(session.date).toLocaleDateString()}</td>
                <td>{session.subject}</td>
                <td>{session.duration} min</td>
                <td>{session.focusLevel}/10</td>
                <td>{session.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Analytics;