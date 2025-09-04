import React from 'react';
function Progress({ current, total }) {
    return (
      <div style={{ marginBottom: 20 }}>
        <p style={{ fontWeight: 'bold' }}>Question {current} of {total}</p>
        <progress
          value={current}
          max={total}
          style={{
            width: '100%',
            height: '12px',
            borderRadius: '6px',
            overflow: 'hidden',
            appearance: 'none',
          }}
        />
      </div>
    );
  }
export default Progress;