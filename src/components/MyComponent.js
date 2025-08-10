
import { useEffect } from 'react';

function MyComponent() {
  useEffect(() => {
    const box = document.querySelector('.box');
    if (box) {
      box.style.transition = 'all 2s ease-in-out';
      box.style.transform = 'translateX(250px) rotate(360deg)';
    }
  }, []);

  return (
    <div 
      className="box" 
      style={{ 
        width: 100, 
        height: 100, 
        background: '#667eea', 
        borderRadius: 12,
        transition: 'all 2s ease-in-out'
      }}
    />
  );
}

export default MyComponent;