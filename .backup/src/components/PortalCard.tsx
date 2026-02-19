import React from 'react';
import './PortalCard.css';

export interface Portal {
  id: string;
  name: string;
  description: string;
  url: string;
  icon: string;
  category?: string;
  color?: string;
  previewImage?: string;
}

interface PortalCardProps {
  portal: Portal;
  delay?: number;
}

const PortalCard: React.FC<PortalCardProps> = ({ portal, delay = 0 }) => {
  const handleClick = () => {
    window.open(portal.url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className={`portal-card fade-in fade-in-delay-${delay}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
      aria-label={`Перейти на ${portal.name}`}
    >
      {portal.previewImage && (
        <div
          className="portal-card-preview"
          style={{ backgroundImage: `url(${portal.previewImage})` }}
        />
      )}
      <div className="portal-card-content">
        <div className="portal-icon" style={{ background: portal.color }}>
          <span role="img" aria-label={portal.name}>
            {portal.icon}
          </span>
        </div>

        <h3 className="portal-title">{portal.name}</h3>
        <p className="portal-description">{portal.description}</p>

        {portal.category && (
          <span className="badge">{portal.category}</span>
        )}

        <div className="portal-arrow">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default PortalCard;
