
function Pricing() {
  return (
    <section id="pricing" className="pricing-section">
      <div className="pricing-container">
        
        <div className="features-bar">
          <div className="features-bar-text">
            Various kinds of feature varience that can help you for financial mangement.
          </div>
          <div className="features-bar-items">
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="feature-icon">
                  <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                  <circle cx="12" cy="12" r="9" strokeWidth="2" />
                </svg>
              </div>
              <span className="feature-item-text">Works with your favourite tools</span>
            </div>
            
            <div className="feature-item">
              <div className="feature-icon-wrapper">
                <svg viewBox="0 0 24 24" fill="currentColor" className="feature-icon">
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </div>
              <span className="feature-item-text">Save hour every week</span>
            </div>
          </div>
        </div>

        <div className="logos-section">
          <div className="logos-title">Supported and being used with large company like</div>
          <div className="logos-list">
            
            <div className="logo-item">
              <svg className="logo-svg" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2.5" />
                <path d="M8 12h16M8 16h16M8 20h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <span className="logo-text">Alt+Shift</span>
            </div>

            <div className="logo-item">
              <svg className="logo-svg" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="16" cy="16" r="14" fill="currentColor" />
                <path d="M17 7l-7 10h6l-2 8 9-11h-7l1-7z" fill="#fff" />
              </svg>
              <span className="logo-text">Boltshift</span>
            </div>

            <div className="logo-item">
              <svg className="logo-svg" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M26 16c0 5.523-4.477 10-10 10S6 21.523 6 16 10.477 6 16 6c3.42 0 6.44 1.72 8.25 4.35" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
                <circle cx="16" cy="16" r="4" fill="currentColor" />
              </svg>
              <span className="logo-text">Catalog</span>
            </div>

            <div className="logo-item">
              <svg className="logo-svg" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="6" y="10" width="20" height="12" rx="6" stroke="currentColor" strokeWidth="4" />
                <circle cx="16" cy="16" r="3" fill="currentColor" />
              </svg>
              <span className="logo-text">Capsule</span>
            </div>

            <div className="logo-item">
              <svg className="logo-svg" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 10l8 12M12 6l8 12M18 10l8 12" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
              <span className="logo-text">Biosynthesis</span>
            </div>

          </div>
        </div>

        <div className="admin-container">
          
          <div className="admin-content">
            <h2 className="admin-title">
              Take the pain out of company admin
            </h2>
            <p className="admin-desc">
              "Ease the burden of company administration with us. Our team simplifies processes, freeing up your time to grow your business. Trust us to handle the details and keep your company running smoothly."
            </p>
            <button className="admin-btn">
              Try for free
            </button>
          </div>

          <div className="tasks-window">
            
            <div className="window-header">
              <div className="window-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
            </div>

            <div className="window-body">
              <div className="tasks-header">
                <span className="tasks-title">Tasks</span>
                <a href="#view-all" className="tasks-view-all">View all</a>
              </div>

              <div className="task-list">
                
                <div className="task-row">
                  <div className="task-icon-container">
                    <svg className="task-icon" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="5" y="5" width="5" height="5" rx="1" />
                      <rect x="14" y="5" width="5" height="5" rx="1" />
                      <rect x="5" y="14" width="5" height="5" rx="1" />
                      <rect x="14" y="14" width="5" height="5" rx="1" />
                    </svg>
                  </div>
                  
                  <div className="task-details">
                    <div className="task-info">
                      <span className="task-name">Finance reporting</span>
                      <span className="task-percentage">86%</span>
                    </div>
                    <div className="progress-container">
                      <div className="progress-bar pb-purple" style={{ width: '86%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="task-row">
                  <div className="task-icon-container">
                    <svg className="task-icon text-green" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="5" y="5" width="5" height="5" rx="1" />
                      <rect x="14" y="5" width="5" height="5" rx="1" />
                      <rect x="5" y="14" width="5" height="5" rx="1" />
                      <rect x="14" y="14" width="5" height="5" rx="1" />
                    </svg>
                  </div>
                  
                  <div className="task-details">
                    <div className="task-info">
                      <span className="task-name">Update leadership</span>
                      <span className="task-percentage">100%</span>
                    </div>
                    <div className="progress-container">
                      <div className="progress-bar pb-green" style={{ width: '100%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="task-row">
                  <div className="task-icon-container">
                    <svg className="task-icon" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="5" y="5" width="5" height="5" rx="1" />
                      <rect x="14" y="5" width="5" height="5" rx="1" />
                      <rect x="5" y="14" width="5" height="5" rx="1" />
                      <rect x="14" y="14" width="5" height="5" rx="1" />
                    </svg>
                  </div>
                  
                  <div className="task-details">
                    <div className="task-info">
                      <span className="task-name">Business proposal</span>
                      <span className="task-percentage">42%</span>
                    </div>
                    <div className="progress-container">
                      <div className="progress-bar pb-purple" style={{ width: '42%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="task-row">
                  <div className="task-icon-container">
                    <svg className="task-icon" viewBox="0 0 24 24" fill="currentColor">
                      <rect x="5" y="5" width="5" height="5" rx="1" />
                      <rect x="14" y="5" width="5" height="5" rx="1" />
                      <rect x="5" y="14" width="5" height="5" rx="1" />
                      <rect x="14" y="14" width="5" height="5" rx="1" />
                    </svg>
                  </div>
                  
                  <div className="task-details">
                    <div className="task-info">
                      <span className="task-name">Onboarding plan</span>
                      <span className="task-percentage">10%</span>
                    </div>
                    <div className="progress-container">
                      <div className="progress-bar pb-purple" style={{ width: '10%' }}></div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
            
          </div>
          
        </div>

      </div>
    </section>
  );
}

export default Pricing;
