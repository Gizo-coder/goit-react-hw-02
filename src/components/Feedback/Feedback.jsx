

import React from 'react';

function Feedback({ feedback, total, positivePercentage }) {

  if (total === 0) {
    
    return (
      <div>
        <p>No feedback yet</p>
      </div>
    );

  }

  return (
    <div style={{ border: '2px solid blue', borderRadius: '25px', padding: '10px' }}>
      <p>Good: {feedback.good}</p>
      <p>Neutral: {feedback.neutral}</p>
      <p>Bad: {feedback.bad}</p>
      <p>Total: {total}</p>
      <p>Positive: {positivePercentage}%</p>
    </div>
  );
}

export default Feedback;
