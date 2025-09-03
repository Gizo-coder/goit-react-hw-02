

import React, { useEffect, useState } from 'react';
import Feedback from './components/Feedback/Feedback'
import Options from './components/Options/Options';
import Description from "./components//Description/Description";



function App() {

  const getInitialFeedback = () => {
    const stored = localStorage.getItem('feedback');
    return stored ? JSON.parse(stored) : { good: 0, neutral: 0, bad: 0 };
  };

  const [feedback, setFeedback] = useState(getInitialFeedback);

  useEffect(() => {
    localStorage.setItem('feedback', JSON.stringify(feedback));
  }, [feedback]);


  const updateFeedback = (type) => {
    setFeedback((prev) => ({

      ...prev,
      [type]: prev[type] + 1,

    }));
  };
 
  const resetFeedback = () => {
    setFeedback({
      good: 0,
      neutral: 0,
      bad: 0,
    });
  };

  const total = feedback.good + feedback.neutral + feedback.bad;
  const positivePercentage = total ? Math.round((feedback.good / total) * 100) : 0;
  
   return (
    <div style={{ padding: '20px' }}>
      <h1>Sip Happens Café</h1>
      <Description />
      <Options updateFeedback={updateFeedback} resetFeedback={resetFeedback} total={total} />
      <Feedback feedback={feedback} total={total} positivePercentage={positivePercentage}/>

    </div>
  );
}
  


export default App;
