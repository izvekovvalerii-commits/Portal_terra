import { useState, useEffect, useRef } from 'react';
import './OnboardingTour.css';

interface Step {
    key: string;
    target?: string;
    title: string;
    content: string;
    position?: 'top' | 'bottom' | 'left' | 'right' | 'center';
}

const STEPS: Step[] = [
    {
        key: 'welcome',
        title: 'Добро пожаловать!',
        content: 'Встречайте обновленную Платформу Развития. \nДавайте проведем короткую экскурсию.',
        position: 'center'
    },
    {
        key: 'widgets',
        target: '.dashboard-collapse',
        title: 'Ваш Личный Дашборд',
        content: 'Это ваше рабочее пространство. Вы можете перетаскивать виджеты местами, изменять их размер (↔) и скрывать ненужные.',
        position: 'bottom'
    },
    {
        key: 'settings',
        target: '.user-profile-wrapper',
        title: 'Настройки Профиля',
        content: 'Здесь можно управлять видимостью виджетов, выбирать цветовую тему (бренд) и роль.',
        position: 'left' // Will appear to the left/bottom of profile
    },
    {
        key: 'portals',
        target: '.controls',
        title: 'Навигация по Сервисам',
        content: 'Используйте фильтры и поиск, чтобы найти нужный портал. Часто используемые сервисы добавьте в избранное ⭐.',
        position: 'top'
    }
];

interface TourProps {
    onComplete: () => void;
}

export const OnboardingTour = ({ onComplete }: TourProps) => {
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [targetRect, setTargetRect] = useState<DOMRect | null>(null);
    const step = STEPS[currentStepIndex];

    const cardRef = useRef<HTMLDivElement>(null);
    const [cardHeight, setCardHeight] = useState(300); // Default estimate

    useEffect(() => {
        if (cardRef.current) {
            setCardHeight(cardRef.current.offsetHeight);
        }
    }, [currentStepIndex, step]); // Re-measure on step change

    useEffect(() => {
        const updateTarget = () => {
            if (step.target) {
                const el = document.querySelector(step.target);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    const padding = 8;
                    setTargetRect(new DOMRect(
                        rect.x - padding,
                        rect.y - padding,
                        rect.width + padding * 2,
                        rect.height + padding * 2
                    ));
                } else {
                    setTargetRect(null);
                }
            } else {
                setTargetRect(null);
            }
        };

        if (step.target) {
            const el = document.querySelector(step.target);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }

        const timer = setTimeout(updateTarget, 300);
        window.addEventListener('resize', updateTarget);

        return () => {
            clearTimeout(timer);
            window.removeEventListener('resize', updateTarget);
        };
    }, [currentStepIndex, step]);

    const handleNext = () => {
        if (currentStepIndex < STEPS.length - 1) {
            setCurrentStepIndex(prev => prev + 1);
        } else {
            onComplete();
        }
    };

    const handleSkip = () => {
        onComplete();
    };

    // Calculate tooltip position
    const getTooltipStyle = () => {
        const isMobile = window.innerWidth < 768;

        // Force center/bottom for mobile or welcome step
        if (step.position === 'center' || !targetRect || isMobile) {
            return {
                top: isMobile ? 'auto' : '50%',
                bottom: isMobile ? '20px' : 'auto',
                left: '50%',
                transform: isMobile ? 'translateX(-50%)' : 'translate(-50%, -50%)',
                maxWidth: '90vw',
                width: isMobile ? 'calc(100% - 32px)' : '400px',
                position: 'fixed' as const
            };
        }

        let top = 0;
        let left = 0;
        const tooltipWidth = 320;
        const gap = 16;
        const windowH = window.innerHeight;
        const windowW = window.innerWidth;

        // Determine available space
        const spaceBelow = windowH - targetRect.bottom;
        const spaceAbove = targetRect.top;

        // Smart flip logic
        let pos = step.position;
        // If preferred is bottom but no space, and space above is good -> flip top
        if (pos === 'bottom' && spaceBelow < cardHeight + gap && spaceAbove > cardHeight + gap) {
            pos = 'top';
        } else if (pos === 'top' && spaceAbove < cardHeight + gap && spaceBelow > cardHeight + gap) {
            pos = 'bottom';
        }

        switch (pos) {
            case 'bottom':
                top = targetRect.bottom + gap;
                left = targetRect.left + (targetRect.width / 2) - (tooltipWidth / 2);
                break;
            case 'top':
                top = targetRect.top - gap - cardHeight;
                left = targetRect.left + (targetRect.width / 2) - (tooltipWidth / 2);
                break;
            case 'left':
                top = targetRect.top;
                left = targetRect.left - tooltipWidth - gap;
                break;
            case 'right':
                top = targetRect.top;
                left = targetRect.right + gap;
                break;
            default:
                top = targetRect.bottom + gap;
                left = targetRect.left;
        }

        // Horizontal Clamp
        if (left < 10) left = 10;
        if (left + tooltipWidth > windowW - 10) left = windowW - tooltipWidth - 10;

        // Vertical Clamp
        if (top < 10) top = 10;
        if (top + cardHeight > windowH - 10) top = windowH - cardHeight - 10;

        return {
            top: `${top}px`,
            left: `${left}px`,
            width: `${tooltipWidth}px`,
            position: 'absolute' as const
        };
    };

    return (
        <div className="tour-overlay">
            {targetRect && (
                <div
                    className="tour-spotlight"
                    style={{
                        top: targetRect.top,
                        left: targetRect.left,
                        width: targetRect.width,
                        height: targetRect.height,
                    }}
                />
            )}

            <div
                ref={cardRef}
                className={`tour-card ${step.key}`}
                style={getTooltipStyle()}
            >
                <div className="tour-header">
                    <span className="tour-step-count">{currentStepIndex + 1} / {STEPS.length}</span>
                    <button className="tour-close-btn" onClick={handleSkip}>✕</button>
                </div>
                <h3 className="tour-title">{step.title}</h3>
                <p className="tour-content">{step.content}</p>
                <div className="tour-footer">
                    <button className="tour-btn secondary" onClick={handleSkip}>
                        Пропустить
                    </button>
                    <button className="tour-btn primary" onClick={handleNext}>
                        {currentStepIndex === STEPS.length - 1 ? 'Начать работу' : 'Далее →'}
                    </button>
                </div>
            </div>
        </div>
    );
};
