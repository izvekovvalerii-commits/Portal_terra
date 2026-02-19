import { useState, useRef, useEffect } from 'react';
import './UserProfileMenu.css';

interface Widget {
    id: string;
    title: string;
    icon: string;
}

export const ACCENT_COLORS = [
    { id: 'green', name: 'X5 Green', value: '#22c55e', rgb: '34, 197, 94' },
    { id: 'blue', name: 'Corporate Blue', value: '#3b82f6', rgb: '59, 130, 246' },
    { id: 'red', name: 'Brand Red', value: '#ef4444', rgb: '239, 68, 68' },
    { id: 'purple', name: 'Creative Purple', value: '#8b5cf6', rgb: '139, 92, 246' },
    { id: 'orange', name: 'Energetic Orange', value: '#f97316', rgb: '249, 115, 22' },
];
// Simplified portal interface for the menu
export interface PortalItem {
    id: string;
    name: string;
    icon: string;
    iconImage?: string;
}

interface UserProfileMenuProps {
    userRole: string;
    onRoleChange: () => void;
    availableWidgets: Widget[];
    activeWidgets: string[];
    onToggleWidget: (id: string) => void;
    activeColor: string;
    onColorChange: (colorId: string) => void;
    onStartTour: () => void;

    // New Props for Portal Management
    allPortals: PortalItem[];
    hiddenPortalIds: string[];
    onTogglePortal: (id: string) => void;
}

export const UserProfileMenu = ({
    userRole,
    onRoleChange,
    availableWidgets,
    activeWidgets,
    onToggleWidget,
    activeColor,
    onColorChange,
    onStartTour,
    allPortals,
    hiddenPortalIds,
    onTogglePortal
}: UserProfileMenuProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);

    // Click outside to close
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="user-profile-wrapper" ref={menuRef}>
            <div
                className="user-profile"
                onClick={() => setIsOpen(!isOpen)}
                style={{ cursor: 'pointer', userSelect: 'none' }}
                title="Меню профиля"
            >
                <div className="user-info">
                    <span className="user-name">Извеков Валерий</span>
                    <span className="user-role-badge">{userRole}</span>
                </div>
                <div className="user-avatar">ИВ</div>
            </div>

            {isOpen && (
                <div className="profile-dropdown">
                    <div className="dropdown-section">
                        <div className="dropdown-header-row">
                            <span className="dropdown-title">Оформление</span>
                        </div>
                        <div className="color-selector-row">
                            {ACCENT_COLORS.map(color => (
                                <button
                                    key={color.id}
                                    className={`color-btn ${activeColor === color.id ? 'active' : ''}`}
                                    style={{ backgroundColor: color.value }}
                                    onClick={() => onColorChange(color.id)}
                                    title={color.name}
                                />
                            ))}
                        </div>
                    </div>

                    <div className="dropdown-divider"></div>

                    <div className="dropdown-section">
                        <div className="dropdown-header-row">
                            <span className="dropdown-title">Управление Виджетами</span>
                            {activeWidgets.length < availableWidgets.length && (
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                    {activeWidgets.length} / {availableWidgets.length}
                                </span>
                            )}
                        </div>

                        <div className="widget-toggles-grid">
                            {availableWidgets.map(w => {
                                const isActive = activeWidgets.includes(w.id);
                                return (
                                    <label key={w.id} className="widget-toggle-item">
                                        <div className="widget-info">
                                            <div className="widget-icon-box">{w.icon}</div>
                                            <span className="widget-name">{w.title}</span>
                                        </div>

                                        <div className="widget-switch">
                                            <input
                                                type="checkbox"
                                                checked={isActive}
                                                onChange={() => onToggleWidget(w.id)}
                                            />
                                            <span className="slider"></span>
                                        </div>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    <div className="dropdown-divider"></div>

                    <div className="dropdown-section">
                        <div className="dropdown-header-row">
                            <span className="dropdown-title">Мои Сервисы</span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                {allPortals.length - hiddenPortalIds.length} / {allPortals.length}
                            </span>
                        </div>

                        <div className="widget-toggles-grid" style={{ maxHeight: '200px', overflowY: 'auto' }}>
                            {allPortals.map(p => {
                                const isVisible = !hiddenPortalIds.includes(p.id);
                                return (
                                    <label key={p.id} className="widget-toggle-item">
                                        <div className="widget-info">
                                            <div className="widget-icon-box">
                                                {p.iconImage ? (
                                                    <img src={p.iconImage} alt="" style={{ width: '20px', height: '20px', objectFit: 'contain' }} />
                                                ) : (
                                                    p.icon
                                                )}
                                            </div>
                                            <span className="widget-name" style={{ fontSize: '0.9rem' }}>{p.name}</span>
                                        </div>

                                        <div className="widget-switch" style={{ transform: 'scale(0.8)', transformOrigin: 'right center' }}>
                                            <input
                                                type="checkbox"
                                                checked={isVisible}
                                                onChange={() => onTogglePortal(p.id)}
                                            />
                                            <span className="slider"></span>
                                        </div>
                                    </label>
                                );
                            })}
                        </div>
                    </div>

                    <div className="dropdown-divider"></div>

                    <div className="menu-items-list">
                        <button className="menu-item" onClick={() => { onStartTour(); setIsOpen(false); }}>
                            <span className="menu-item-icon">🎓</span>
                            Как работать с порталом
                        </button>

                        <button className="menu-item" onClick={onRoleChange}>
                            <span className="menu-item-icon">🔄</span>
                            Сменить роль
                        </button>
                        <button className="menu-item">
                            <span className="menu-item-icon">⚙️</span>
                            Настройки профиля
                        </button>
                        <button className="menu-item text-red">
                            <span className="menu-item-icon">🚪</span>
                            Выйти из системы
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
