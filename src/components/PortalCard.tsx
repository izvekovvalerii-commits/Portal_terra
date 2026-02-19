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
  iconImage?: string;
  iconText?: string;
  iconStyle?: React.CSSProperties;
  isFolder?: boolean;
  children?: Portal[];
  systemsList?: string;
}

interface PortalCardProps {
  portal: Portal;
  isFavorite?: boolean;
  onToggleFavorite?: (e: React.MouseEvent) => void;
  onOpenFolder?: () => void;
}

const PortalCard: React.FC<PortalCardProps> = ({ portal, isFavorite, onToggleFavorite, onOpenFolder }) => {
  /* Tilt logic removed for CSS-only spotlight performance */
  /* const [tilt, setTilt] = React.useState({ x: 0, y: 0 }); */

  const cardRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Set standard CSS variables for spotlight
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };


  const handleClick = () => {
    if (portal.isFolder) {
      if (onOpenFolder) onOpenFolder();
    } else {
      window.open(portal.url, '_blank', 'noopener,noreferrer');
    }
  };

  // Folder Render
  if (portal.isFolder) {
    return (
      <div
        ref={cardRef}
        className="portal-card folder-card"
        onClick={onOpenFolder}
        onMouseMove={handleMouseMove}
      >
        <div className="folder-content-preview">
          <div className="folder-mini-grid">
            {portal.children?.slice(0, 4).map((child, i) => (
              <span key={i} className="folder-mini-icon">{child.icon}</span>
            ))}
          </div>
          <div className="folder-main-icon">{portal.icon}</div>
        </div>
        <div className="portal-card-content">
          <h3 className="portal-title">
            {portal.name}
            <span className="folder-count-badge">{portal.children?.length || 0}</span>
          </h3>
        </div>
      </div>
    );
  }

  // Regular Portal Render
  return (
    <div
      ref={cardRef}
      className="portal-card"
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      role="button"

      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleClick();
        }
      }}
      aria-label={`Перейти на ${portal.name}`}
    >
      {
        portal.previewImage && (
          <div className="portal-card-preview-container">
            {/* Картинка (фолбек) */}
            <div
              className="portal-card-preview"
              style={{ backgroundImage: `url(${portal.previewImage})` }}
            />
          </div>
        )
      }
      < div className="portal-card-content" >
        {onToggleFavorite && (
          <button
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            onClick={(e) => { e.stopPropagation(); onToggleFavorite(e); }}
            title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill={isFavorite ? "#FFD700" : "none"}
              stroke={isFavorite ? "#FFD700" : "currentColor"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ transition: 'all 0.3s ease' }}
            >
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </button>
        )}
        <div className="portal-icon" style={{
          background: portal.iconImage ? (portal.iconStyle?.backgroundColor || 'white') : portal.color,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: portal.iconText ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: portal.iconText ? '2px' : '0',
          padding: portal.iconText ? '4px' : '0'
        }}>
          {portal.iconImage ? (
            <>
              <img
                src={portal.iconImage}
                alt={portal.name}
                style={{
                  width: portal.iconText ? 'auto' : '100%',
                  maxWidth: portal.iconText ? '90%' : '100%',
                  height: portal.iconText ? '50%' : '100%',
                  objectFit: portal.iconText ? 'contain' : 'cover',
                  borderRadius: 'inherit',
                  transform: portal.iconText ? 'none' : 'scale(1.15) translateY(2px)',
                  ...(portal.iconText ? {} : portal.iconStyle)
                }}
              />
              {portal.iconText && (
                <span style={{
                  color: '#333',
                  fontWeight: 700,
                  fontSize: '0.65rem',
                  lineHeight: 1.1,
                  fontFamily: 'Inter, sans-serif',
                  letterSpacing: '-0.02em',
                  textAlign: 'center'
                }}>
                  {portal.iconText}
                </span>
              )}
            </>
          ) : (
            <span role="img" aria-label={portal.name}>
              {portal.icon}
            </span>
          )}
        </div>

        <h3 className="portal-title">{portal.name}</h3>
        <p className="portal-description">{portal.description}</p>
        {portal.systemsList && (
          <p style={{
            fontSize: '0.75rem',
            color: 'var(--text-muted)',
            marginTop: '-0.5rem',
            marginBottom: '1rem',
            lineHeight: 1.3,
            fontWeight: 500
          }}>
            {portal.systemsList}
          </p>
        )}

        {
          portal.category && (
            <span className="badge">{portal.category}</span>
          )
        }
      </div >
    </div >
  );
};

export default PortalCard;
