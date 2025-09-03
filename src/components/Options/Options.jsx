


import React from 'react';

function Options({ updateFeedback, resetFeedback, total }) {
  return (
    <div style={{ padding: '10px'}}>
      <button style={{border: '2px solid violet'}} onClick={() => updateFeedback('good')}>Good</button>
      <button style={{border: '2px solid violet', marginLeft: '5px'}} onClick={() => updateFeedback('neutral')}>Neutral</button>
      <button style={{border: '2px solid violet', marginLeft: '5px'}} onClick={() => updateFeedback('bad')}>Bad</button>


      {total > 0 && ( 


         <button onClick={resetFeedback} style={{ border: '2px solid violet', marginLeft: '15px'}}>Reset</button>
        
        
      )}
     
    </div>
  );
}

export default Options;
