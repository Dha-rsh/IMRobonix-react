import React from 'react';
import Header from './Head.js';
import Footer from './Foot.js';

const PageWrapper = ({ title, subtitle, children, showHeader = true, showFooter = true }) => {
  return (
    <>
      {showHeader && <Header />}
      
      <div className="page-container">
        {(title || subtitle) && (
          <div className="page-header">
            {title && <h1 className="page-title">{title}</h1>}
            {subtitle && <p className="page-subtitle">{subtitle}</p>}
          </div>
        )}
        
        <div className="content-section">
          {children}
        </div>
      </div>
      
      {showFooter && <Footer />}
    </>
  );
};

export default PageWrapper; 