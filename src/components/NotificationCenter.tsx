import { useState, useRef, useEffect } from 'react';
import './NotificationCenter.css';

const NOTIFICATIONS = [
    { id: 1, type: 'alert', icon: '🔥', text: 'Пожалуйста, подтвердите участие в корпоративе до конца дня.', time: '10 мин назад', unread: true },
    { id: 2, type: 'approval', icon: '📝', text: 'Заявка на отпуск от Иванова И.И. требует согласования.', time: '1 час назад', unread: true, actions: true },
    { id: 3, type: 'info', icon: '🎉', text: 'У Анны Смирновой сегодня День Рождения!', time: 'Сегодня, 09:00', unread: false, birthday: true },
    { id: 4, type: 'system', icon: '🔧', text: 'Плановые работы завершены успешно.', time: 'Вчера', unread: false }
];

const NotificationCenter = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [notifs, setNotifs] = useState(NOTIFICATIONS);
    const wrapperRef = useRef<HTMLDivElement>(null);

    const unreadCount = notifs.filter(n => n.unread).length;

    const handleAction = (id: number) => {
        // Удаляем уведомление после действия
        setNotifs(notifs.filter(n => n.id !== id));
    };

    const markAllRead = () => {
        setNotifs(notifs.map(n => ({ ...n, unread: false })));
    };

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    return (
        <div className="notification-wrapper" ref={wrapperRef}>
            <button
                className={`notification-btn ${isOpen ? 'active' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
                title="Уведомления"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.02 2.90991C8.70997 2.90991 6.01997 5.59991 6.01997 8.90991V11.7999C6.01997 12.4099 5.75997 13.3399 5.44997 13.8599L4.29997 15.7699C3.58997 16.9599 4.07997 18.2599 5.37997 18.2599H18.66C19.96 18.2599 20.45 16.9599 19.74 15.7699L18.59 13.8599C18.28 13.3399 18.02 12.4099 18.02 11.7999V8.90991C18.02 5.60991 15.32 2.90991 12.02 2.90991Z" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" />
                    <path d="M13.87 3.2C13.56 3.11 13.24 3.04 12.91 3.01C9.95 2.72 7.5 4.93 7.5 7.96V11.75C7.5 12.22 7.37 12.98 7.21 13.38" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
                    <path d="M15.02 19.06C15.02 20.71 13.67 22.06 12.02 22.06C11.2 22.06 10.44 21.72 9.90002 21.18C9.36002 20.64 9.02002 19.88 9.02002 19.06" stroke="currentColor" strokeWidth="1.5" strokeMiterlimit="10" strokeLinecap="round" />
                </svg>
                {unreadCount > 0 && <span className="notification-badge"></span>}
            </button>

            {isOpen && (
                <div className="notification-popover">
                    <div className="notif-header">
                        <span className="notif-title">Уведомления {unreadCount > 0 && `(${unreadCount})`}</span>
                        {unreadCount > 0 && (
                            <button className="notif-clear" onClick={markAllRead}>
                                Прочитать все
                            </button>
                        )}
                    </div>
                    <div className="notif-list">
                        {notifs.length === 0 ? (
                            <div style={{ padding: '30px 20px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                                <div style={{ fontSize: '2rem', marginBottom: '8px', opacity: 0.5 }}>🔕</div>
                                Нет новых уведомлений
                            </div>
                        ) : notifs.map(n => (
                            <div key={n.id} className={`notif-item ${n.unread ? 'unread' : ''}`}>
                                <div className="notif-icon">{n.icon}</div>
                                <div className="notif-content">
                                    <div className="notif-text">{n.text}</div>
                                    <div className="notif-time">{n.time}</div>
                                    {n.actions && (
                                        <div className="notif-actions">
                                            <button className="notif-action-btn btn-primary" onClick={() => handleAction(n.id)}>Согласовать</button>
                                            <button className="notif-action-btn btn-secondary" onClick={() => handleAction(n.id)}>Отклонить</button>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default NotificationCenter;
