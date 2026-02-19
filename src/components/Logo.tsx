import './Logo.css';

interface LogoProps {
    onClick?: () => void;
}

export const Logo = ({ onClick }: LogoProps) => {
    return (
        <div className="logo-wrapper" onClick={onClick} title="На главную">
            <div className="logo-symbol">
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="symbol-svg" xmlns="http://www.w3.org/2000/svg">
                    {/* Top Layer (Full Diamond) */}
                    <path d="M12 2L2 6L12 10L22 6L12 2Z" stroke="url(#paint0_linear)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="path-draw" />

                    {/* Stack Layers (4 more) */}
                    <path d="M2 9L12 13L22 9" stroke="url(#paint0_linear)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="path-draw" style={{ animationDelay: '0.1s' }} />
                    <path d="M2 12L12 16L22 12" stroke="url(#paint0_linear)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="path-draw" style={{ animationDelay: '0.2s' }} />
                    <path d="M2 15L12 19L22 15" stroke="url(#paint0_linear)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="path-draw" style={{ animationDelay: '0.3s' }} />
                    <path d="M2 18L12 22L22 18" stroke="url(#paint0_linear)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="path-draw" style={{ animationDelay: '0.4s' }} />

                    <defs>
                        <linearGradient id="paint0_linear" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#4ef088" />
                            <stop offset="1" stopColor="#16a34a" />
                        </linearGradient>
                    </defs>
                </svg>
            </div>
            <div className="logo-text-content">
                <h1 className="brand-title">
                    <span className="text-x5">X5</span>
                    <span className="text-dev">Развитие</span>
                </h1>
                <p className="brand-subtitle">Единая точка доступа</p>
            </div>
        </div>
    );
};
