import { useState } from 'react';

export default function Layout({ activeTab, onTabChange, children }) {
    const tabs = [
        { id: 'hub', label: 'Family Hub', icon: '🏠' },
        { id: 'plan', label: 'Weekly Plan', icon: '📅' },
        { id: 'shop', label: 'Grocery List', icon: '🛒' },
    ];

    return (
        <div className="app-container">
            <header className="app-header glass-panel">
                <div className="logo-section">
                    <span className="logo-icon">🥗</span>
                    <h1>MealMatters</h1>
                </div>
                <nav className="main-nav">
                    {tabs.map(tab => (
                        <button
                            key={tab.id}
                            onClick={() => onTabChange(tab.id)}
                            className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
                        >
                            <span className="nav-icon">{tab.icon}</span>
                            <span className="nav-label">{tab.label}</span>
                        </button>
                    ))}
                </nav>
            </header>

            <main className="app-content">
                {children}
            </main>

            <style jsx="true">{`
        .app-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 2rem;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .app-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem 2rem;
        }

        .logo-section {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .logo-section h1 {
          font-size: 1.5rem;
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .logo-icon {
          font-size: 1.5rem;
        }

        .main-nav {
          display: flex;
          gap: 0.5rem;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.25rem;
          border-radius: var(--radius-sm);
          color: var(--color-text-muted);
          transition: all 0.2s;
          font-weight: 600;
        }

        .nav-item:hover {
          background: hsla(var(--primary-hue), 60%, 50%, 0.05);
          color: var(--color-primary);
        }

        .nav-item.active {
          background: var(--color-primary);
          color: white;
          box-shadow: 0 4px 12px hsla(var(--primary-hue), 60%, 50%, 0.3);
        }

        @media (max-width: 768px) {
          .app-container {
            padding: 1rem;
          }

          .app-header {
            flex-direction: column;
            gap: 1rem;
            padding: 1rem;
          }
          
          .main-nav {
            width: 100%;
            justify-content: center;
          }
          
          .nav-label {
            display: none;
          }
        }
      `}</style>
        </div>
    );
}
