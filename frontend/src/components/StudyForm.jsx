import React, { useState } from 'react';

const StudyForm = ({ onSessionAdded }) => {
  const [formData, setFormData] = useState({
    date: new Date().toISOString().split('T')[0],
    time: new Date().toHoursString().slice(0,5),
    duration: 60,
    subject: 'Mathematics',
    focusLevel: 7,
    notes: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:5000/api/sessions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        alert('Study session logged successfully!');
        onSessionAdded();
        setFormData({
          date: new Date().toISOString().split('T')[0],
          time: new Date().toHoursString().slice(0,5),
          duration: 60,
          subject: 'Mathematics',
          focusLevel: 7,
          notes: ''
        });
      }
    } catch (error) {
      console.error('Error saving session:', error);
      alert('Error saving session');
    }
  };

  return (
    <div className="study-form">
      <h2>Log Your Study Session</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Date</label>
          <input type="date" name="date" value={formData.date} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Time</label>
          <input type="time" name="time" value={formData.time} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label>Duration (minutes)</label>
          <input type="number" name="duration" value={formData.duration} onChange={handleChange} min="5" max="480" required />
        </div>

        <div className="form-group">
          <label>Subject</label>
          <select name="subject" value={formData.subject} onChange={handleChange}>
            <option>Mathematics</option>
            <option>Physics</option>
            <option>Chemistry</option>
            <option>Biology</option>
            <option>Computer Science</option>
            <option>English</option>
            <option>History</option>
            <option>Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Focus Level: {formData.focusLevel}/10</label>
          <input type="range" name="focusLevel" value={formData.focusLevel} onChange={handleChange} min="1" max="10" step="1" />
        </div>

        <div className="form-group">
          <label>Notes (Optional)</label>
          <textarea name="notes" value={formData.notes} onChange={handleChange} rows="3" placeholder="What did you study? Any challenges?" />
        </div>

        <button type="submit" className="submit-btn">Log Session</button>
      </form>
    </div>
  );
};

export default StudyForm;