import React, { useLayoutEffect, useRef, useState } from 'react';
import './ContextMenu.css';

interface ContextMenuProps {
    x: number;
    y: number;
    onClose: () => void;
    actions: {
        label: string;
        icon?: string;
        onClick: () => void;
        variant?: 'default' | 'danger';
    }[];
}

export const ContextMenu: React.FC<ContextMenuProps> = ({ x, y, onClose, actions }) => {
    const menuRef = useRef<HTMLDivElement>(null);
    const [style, setStyle] = useState({ top: y, left: x, opacity: 0 }); // Start hidden

    // Smart positioning to stay on screen
    useLayoutEffect(() => {
        if (menuRef.current) {
            const rect = menuRef.current.getBoundingClientRect();
            let newX = x;
            let newY = y;

            if (newX + rect.width > window.innerWidth) {
                newX = window.innerWidth - rect.width - 10;
            }
            if (newY + rect.height > window.innerHeight) {
                newY = window.innerHeight - rect.height - 10;
            }

            setStyle({ top: newY, left: newX, opacity: 1 });
        }
    }, [x, y]);

    return (
        <>
            <div
                className="context-menu-overlay"
                onClick={onClose}
                onContextMenu={(e) => {
                    e.preventDefault();
                    onClose();
                }}
            />
            <div
                ref={menuRef}
                className="context-menu"
                style={{ top: style.top, left: style.left, opacity: style.opacity }}
                onClick={(e) => e.stopPropagation()}
            >
                {actions.map((action, index) => (
                    <button
                        key={index}
                        className={`context-menu-item ${action.variant === 'danger' ? 'danger' : ''}`}
                        onClick={() => {
                            action.onClick();
                            onClose();
                        }}
                    >
                        {action.icon && <span className="menu-icon">{action.icon}</span>}
                        {action.label}
                    </button>
                ))}
            </div>
        </>
    );
};
