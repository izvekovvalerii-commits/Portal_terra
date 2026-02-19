import React from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    Tooltip,
    ResponsiveContainer,
    RadialBarChart,
    RadialBar,
    Legend
} from 'recharts';
import CalendarWidget from './CalendarWidget';

// Данные для Активности
const activityData = [
    { name: 'Пн', value: 40 },
    { name: 'Вт', value: 65 },
    { name: 'Ср', value: 45 },
    { name: 'Чт', value: 80 },
    { name: 'Пт', value: 55 },
    { name: 'Сб', value: 30 },
    { name: 'Вс', value: 20 },
];

// Данные для Эффективности
const kpiData = [
    { name: 'Обучение', value: 100, fill: '#22c55e' },
    { name: 'Задачи', value: 85, fill: '#3b82f6' },
    { name: 'Проекты', value: 65, fill: '#f97316' }
];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div style={{
                background: 'var(--bg-card)',
                padding: '8px 12px',
                border: '1px solid rgba(128,128,128,0.2)',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
            }}>
                <p style={{ margin: 0, fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-primary)' }}>{label}</p>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--primary)' }}>
                    {payload[0].value} мин
                </p>
            </div>
        );
    }
    return null;
};

export const renderWidgetContent = (id: string) => {
    switch (id) {
        case 'quick-actions':
            return (
                <div className="dashboard-card" style={{ height: '100%' }}>
                    <div className="dash-header">
                        <div className="dash-title-group">
                            <div className="dash-icon-box">⚡️</div>
                            <span className="dash-title">Быстрые Действия</span>
                        </div>
                    </div>
                    <div className="quick-actions-grid">
                        <button className="quick-action-btn">
                            <span className="qa-icon">🎫</span>
                            <span className="qa-label">Заказать пропуск</span>
                        </button>
                        <button className="quick-action-btn">
                            <span className="qa-icon">🏢</span>
                            <span className="qa-label">Бронь места</span>
                        </button>
                        <button className="quick-action-btn">
                            <span className="qa-icon">📄</span>
                            <span className="qa-label">Справка 2-НДФЛ</span>
                        </button>
                        <button className="quick-action-btn">
                            <span className="qa-icon">🆘</span>
                            <span className="qa-label">IT Поддержка</span>
                        </button>
                    </div>
                </div>
            );
        case 'requests':
            return (
                <div className="dashboard-card" style={{ height: '100%' }}>
                    <div className="dash-header">
                        <div className="dash-title-group">
                            <div className="dash-icon-box" style={{ color: '#3b82f6', background: 'rgba(59, 130, 246, 0.1)' }}>📋</div>
                            <span className="dash-title">Мои Заявки</span>
                        </div>
                    </div>
                    <div className="req-list">
                        <div className="req-item">
                            <div className="req-header">
                                <span>В работе</span>
                                <span>12</span>
                            </div>
                            <div className="req-progress-bg">
                                <div className="req-progress-fill" style={{ width: '65%', background: '#3b82f6' }}></div>
                            </div>
                        </div>
                        <div className="req-item">
                            <div className="req-header">
                                <span>На согласовании</span>
                                <span>4</span>
                            </div>
                            <div className="req-progress-bg">
                                <div className="req-progress-fill" style={{ width: '30%', background: '#f59e0b' }}></div>
                            </div>
                        </div>
                        <div className="req-item">
                            <div className="req-header">
                                <span>Выполнено (нед)</span>
                                <span>28</span>
                            </div>
                            <div className="req-progress-bg">
                                <div className="req-progress-fill" style={{ width: '85%', background: '#22c55e' }}></div>
                            </div>
                        </div>
                    </div>
                </div>
            );
        case 'activity':
            return (
                <div className="dashboard-card" style={{ height: '100%' }}>
                    <div className="dash-header">
                        <div className="dash-title-group">
                            <div className="dash-icon-box" style={{ color: '#8b5cf6', background: 'rgba(139, 92, 246, 0.1)' }}>📊</div>
                            <span className="dash-title">Активность</span>
                        </div>
                    </div>
                    <div className="activity-widget-content">
                        <div className="activity-metric">
                            <div className="activity-value">24 ч</div>
                            <div className="activity-sub">Сэкономлено времени</div>
                        </div>
                        <div className="chart-container" style={{ width: '100%', height: '100%', minHeight: '100px' }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={activityData}>
                                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(128,128,128,0.1)' }} />
                                    <Bar
                                        dataKey="value"
                                        fill="var(--primary)"
                                        radius={[4, 4, 0, 0]}
                                        animationDuration={1500}
                                    />
                                    <XAxis
                                        dataKey="name"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 10, fill: 'var(--text-muted)' }}
                                        dy={5}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            );
        case 'efficiency':
            return (
                <div className="dashboard-card" style={{ height: '100%' }}>
                    <div className="dash-header">
                        <div className="dash-title-group">
                            <div className="dash-icon-box" style={{ color: '#ec4899', background: 'rgba(236, 72, 153, 0.1)' }}>🎯</div>
                            <span className="dash-title">Эффективность</span>
                        </div>
                    </div>
                    <div style={{ flex: 1, position: 'relative', minHeight: '120px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <RadialBarChart
                                cx="50%"
                                cy="50%"
                                innerRadius="30%"
                                outerRadius="100%"
                                barSize={10}
                                data={kpiData}
                                startAngle={180}
                                endAngle={0}
                            >
                                <RadialBar
                                    label={{ position: 'insideStart', fill: '#fff' }}
                                    background
                                    dataKey="value"
                                    cornerRadius={10}
                                />
                                <Legend
                                    iconSize={10}
                                    layout="vertical"
                                    verticalAlign="middle"
                                    wrapperStyle={{
                                        right: 0,
                                        fontSize: '0.7rem',
                                        fontWeight: 600
                                    }}
                                />
                                <Tooltip />
                            </RadialBarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            );
        case 'services':
            return (
                <div className="dashboard-card" style={{ height: '100%' }}>
                    <div className="dash-header">
                        <div className="dash-title-group">
                            <div className="dash-icon-box" style={{ color: '#10b981', background: 'rgba(16, 185, 129, 0.1)' }}>📡</div>
                            <span className="dash-title">Сервисы</span>
                        </div>
                    </div>
                    <div className="services-list">
                        <div className="service-item">
                            <div className="service-info">
                                <div className="status-indicator status-ok"></div>
                                <span className="service-name">Портал Развития</span>
                            </div>
                            <span className="service-meta" style={{ color: '#22c55e' }}>99.9%</span>
                        </div>
                        <div className="service-item">
                            <div className="service-info">
                                <div className="status-indicator status-ok"></div>
                                <span className="service-name">Service Desk</span>
                            </div>
                            <span className="service-meta" style={{ color: '#22c55e' }}>100%</span>
                        </div>
                        <div className="service-item">
                            <div className="service-info">
                                <div className="status-indicator status-warn"></div>
                                <span className="service-name">Почта</span>
                            </div>
                            <span className="service-meta" style={{ color: '#f59e0b' }}>Slow</span>
                        </div>
                    </div>
                </div>
            );
        case 'news':
            return (
                <div className="dashboard-card news-widget" style={{ height: '100%' }}>
                    <div className="dash-header">
                        <div className="dash-title-group">
                            <div className="dash-icon-box" style={{ color: '#f97316', background: 'rgba(249, 115, 22, 0.1)' }}>📰</div>
                            <span className="dash-title">Новости</span>
                        </div>
                    </div>
                    <div className="news-widget-content">
                        <div className="news-card">
                            <div className="news-date-box">
                                <span className="nd-day">15</span>
                                <span className="nd-month">Янв</span>
                            </div>
                            <div className="news-body">
                                <div className="news-headline">Запущен новый модуль "Карьера".</div>
                                <span className="news-tag hot">Важно</span>
                            </div>
                        </div>

                        <div className="news-card">
                            <div className="news-date-box">
                                <span className="nd-day">14</span>
                                <span className="nd-month">Янв</span>
                            </div>
                            <div className="news-body">
                                <div className="news-headline">Обновление регламента по командировкам.</div>
                                <span className="news-tag">HR</span>
                            </div>
                        </div>

                        <button className="bottom-link-btn">Все новости →</button>
                    </div>
                </div>
            );
        case 'calendar':
            return <CalendarWidget />;
        default:
            return null;
    }
};
