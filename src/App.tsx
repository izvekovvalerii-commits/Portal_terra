import { useState, useEffect, useRef } from 'react';
import {
  DndContext,
  pointerWithin,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { SortablePortalCard } from './components/SortablePortalCard';
import { type Portal } from './components/PortalCard';
import './App.css';
import Dashboard, { WIDGET_REGISTRY } from './components/Dashboard';
import './background-effects.css';
import './components/ViewModes.css';
import NotificationCenter from './components/NotificationCenter';
import AIChatWidget from './components/AIChatWidget';
import { UserProfileMenu, ACCENT_COLORS } from './components/UserProfileMenu';
import { Logo } from './components/Logo';
import { OnboardingTour } from './components/OnboardingTour';
import { renderWidgetContent } from './components/WidgetRenderer';
import { ContextMenu } from './components/ContextMenu';

// Примеры порталов
const initialPortals: Portal[] = [
  {
    id: '1',
    name: 'Платформа развития ТСЧ',
    description: 'Основная платформа для управления проектами и задачами развития компании',
    url: 'http://localhost:5173/login',
    icon: '🐤',
    iconImage: '/chizhik-icon.png',
    iconStyle: {
      backgroundColor: 'transparent'
    },
    category: 'Проекты',
    color: 'linear-gradient(135deg, #FFD600 0%, #FFB300 100%)',
    previewImage: '/tsch-platform-preview.png'
  },
  {
    id: '2',
    name: 'Портал по взаимодействию с Росреестром',
    description: 'Внесение сведений в ЕГРН, регистрация договоров и заказ выписок',
    url: 'https://rosreestr.x5.ru/',
    icon: '🏛️',
    iconImage: '/x5-logo.png',
    iconText: 'Реестр',
    iconStyle: {
      backgroundColor: 'white'
    },
    category: 'Документы',
    color: 'linear-gradient(135deg, hsl(210, 80%, 60%) 0%, hsl(230, 75%, 55%) 100%)',
    previewImage: '/rosreestr-preview.png'
  },
  {
    id: '3',
    name: 'Портал ИК ТС5',
    description: 'Бюджетирование, отчетность и финансовая аналитика',
    url: 'https://mik5.x5.ru/',
    icon: '5️⃣',
    iconImage: '/portal-ik-logo.png',
    iconStyle: {
      objectFit: 'contain',
      transform: 'none',
      padding: '4px',
      backgroundColor: 'white'
    },
    category: 'Финансы',
    color: 'linear-gradient(135deg, hsl(140, 70%, 50%) 0%, hsl(160, 75%, 45%) 100%)',
    previewImage: '/portal-ik-ts5-preview.png'
  },
  {
    id: '4',
    name: 'X5 Nova Partner',
    description: 'Регистрация некоммерческого поставщика и вход в личный кабинет',
    url: 'https://nkz-partner.x5.ru/external/auth/register',
    icon: '📝',
    iconImage: '/nkz-partner-logo.png',
    iconStyle: {
      backgroundColor: 'white',
      padding: '4px',
      objectFit: 'contain'
    },
    category: 'Партнерство',
    color: 'linear-gradient(135deg, #4A90E2 0%, #0056b3 100%)',
    previewImage: '/nkz-partner-preview.png'
  },
  {
    id: '5',
    name: 'База Знаний',
    description: 'Корпоративная документация, регламенты и обучающие материалы',
    url: 'https://wiki.example.com',
    icon: '📚',
    category: 'Документы',
    color: 'linear-gradient(135deg, hsl(35, 95%, 55%) 0%, hsl(25, 90%, 60%) 100%)'
  },
  {
    id: '6',
    name: 'IT Поддержка',
    description: 'Единый сервисный портал «Моя поддержка»',
    url: 'https://support.x5.ru/',
    icon: '🔧',
    category: 'Поддержка',
    color: 'linear-gradient(135deg, #66BB6A 0%, #43A047 100%)',
    previewImage: '/support-preview.png'
  },
  {
    id: '7',
    name: 'Аренда в Пятёрочке',
    description: 'Аренда площадей в магазинах для малого и среднего бизнеса',
    url: 'https://rent.5ka.ru',
    icon: '🏪',
    category: 'Недвижимость',
    color: 'linear-gradient(135deg, #E31E24 0%, #B6151A 100%)',
    previewImage: '/rent-preview.png'
  },
  {
    id: '8',
    name: 'Франчайзинг Пятёрочка',
    description: 'Инвестиции в открытие магазина и партнерство с брендом',
    url: 'https://franch.5ka.ru',
    icon: '🤝',
    iconImage: '/franch-logo.png',
    iconStyle: {
      backgroundColor: 'white',
      padding: '4px',
      objectFit: 'contain'
    },
    category: 'Партнерство',
    color: 'linear-gradient(135deg, #6A1B29 0%, #8F2A38 100%)',
    previewImage: '/franch-preview.png'
  },
  {
    id: '9',
    name: 'Портал аренды Чижик',
    description: 'Покупайте по-умному! Официальный сайт сети',
    url: 'https://chizhik.club',
    icon: '🐤',
    iconImage: '/chizhik-icon.png',
    iconStyle: {
      backgroundColor: 'transparent'
    },
    category: 'Бренд',
    color: 'linear-gradient(135deg, #FFD600 0%, #FBC02D 100%)',
    previewImage: '/chizhik-club-preview.png'
  },
  {
    id: '10',
    name: 'Поиск и оценка',
    description: 'Поиск новых локаций, оценка окружения и потенциала объекта',
    systemsList: 'ГИС ТС5, АСКО ТС5, Портал ИК ТС5',
    url: 'https://map.x5.ru',
    icon: '🗺️',
    category: 'Недвижимость',
    color: 'linear-gradient(135deg, #0288D1 0%, #01579B 100%)',
  },
  {
    id: '11',
    name: 'Проектирование',
    description: 'Зонирование объектов, технологическое планирование, работа с флорпланами',
    url: 'https://project.x5.ru',
    icon: '📐',
    category: 'Строительство',
    color: 'linear-gradient(135deg, #7B1FA2 0%, #4A148C 100%)',
  },
  {
    id: '12',
    name: 'Управление проектами',
    description: 'Трекинг задач в рамках проектов развития',
    url: 'https://pm.x5.ru',
    icon: '📊',
    category: 'Проекты',
    color: 'linear-gradient(135deg, #F57C00 0%, #E65100 100%)',
  },
  {
    id: '13',
    name: 'Партнеры',
    description: 'Взаимодействие с подрядчиками РСР и ПиС, с партнерами сети',
    url: 'https://partners.x5.ru',
    icon: '🤝',
    category: 'Партнерство',
    color: 'linear-gradient(135deg, #00796B 0%, #004D40 100%)',
  },
  {
    id: '14',
    name: 'Лицензирование',
    description: 'Управление лицензиями и разрешительной документацией',
    url: 'https://license.x5.ru',
    icon: '📜',
    category: 'Документы',
    color: 'linear-gradient(135deg, #C2185B 0%, #880E4F 100%)',
  },
  {
    id: '15',
    name: 'Регистрация',
    description: 'Регистрация договоров аренды и прав собственности',
    url: 'https://reg.x5.ru',
    icon: '®️',
    category: 'Документы',
    color: 'linear-gradient(135deg, #303F9F 0%, #1A237E 100%)',
  },
  {
    id: '16',
    name: 'Аренда',
    description: 'Управление договорами с собственниками помещений',
    url: 'https://subrent.x5.ru',
    icon: '🔑',
    category: 'Недвижимость',
    color: 'linear-gradient(135deg, #0097A7 0%, #006064 100%)',
  },
  {
    id: '18',
    name: 'Субаренда',
    description: 'Управление свободными площадями',
    url: 'https://subrent.x5.ru',
    icon: '🏘️',
    category: 'Недвижимость',
    color: 'linear-gradient(135deg, #00BCD4 0%, #00838F 100%)',
  },
  {
    id: '17',
    name: 'НПИ',
    description: 'Система управления некоммерческими закупками',
    url: 'https://npi.x5.ru',
    icon: '🛒',
    category: 'Финансы',
    color: 'linear-gradient(135deg, #689F38 0%, #33691E 100%)',
  }
];

type ViewMode = 'grid' | 'list' | 'compact';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Все');
  const portalsRef = useRef<HTMLElement>(null);

  const [viewMode, setViewMode] = useState<ViewMode>(() =>
    (localStorage.getItem('portal_view_mode_v1') as ViewMode) || 'grid'
  );

  useEffect(() => {
    localStorage.setItem('portal_view_mode_v1', viewMode);
  }, [viewMode]);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('theme') as 'dark' | 'light') || 'dark';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Accent Color Theme
  const [accentColor, setAccentColor] = useState<string>(() => {
    return localStorage.getItem('theme_color_v1') || 'green';
  });

  useEffect(() => {
    const colorObj = ACCENT_COLORS.find(c => c.id === accentColor) || ACCENT_COLORS[0];
    const root = document.documentElement;
    root.style.setProperty('--primary', colorObj.value);
    root.style.setProperty('--primary-rgb', colorObj.rgb);
    localStorage.setItem('theme_color_v1', accentColor);
  }, [accentColor]);

  // Parallax Effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      document.body.style.setProperty('--mouse-x', x.toFixed(4));
      document.body.style.setProperty('--mouse-y', y.toFixed(4));
    };

    let rafId: number | null = null;
    const onMove = (e: MouseEvent) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        handleMouseMove(e);
        rafId = null;
      });
    };

    window.addEventListener('mousemove', onMove);
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const [userRole, setUserRole] = useState('Администратор');
  const availableRoles = ['Администратор', 'Руководитель проектов', 'Начальник Управления'];

  const [dashboardWidgets, setDashboardWidgets] = useState<string[]>(() => {
    const saved = localStorage.getItem('dashboard_order_v4');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { }
    }
    return ['quick-actions', 'requests', 'activity', 'efficiency', 'services', 'news', 'calendar'];
  });

  const [widgetSizes, setWidgetSizes] = useState<Record<string, 'small' | 'wide'>>(() => {
    const saved = localStorage.getItem('dashboard_sizes_v2');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { }
    }
    return {
      'activity': 'wide',
      'calendar': 'wide',
      'efficiency': 'small'
    };
  });

  const [expandedWidgetId, setExpandedWidgetId] = useState<string | null>(null);

  // Onboarding Tour State
  const [showOnboarding, setShowOnboarding] = useState(() => {
    return !localStorage.getItem('tour_completed_v1');
  });

  const handleTourComplete = () => {
    setShowOnboarding(false);
    localStorage.setItem('tour_completed_v1', 'true');
  };

  const handleResizeWidget = (id: string) => {
    setWidgetSizes(prev => {
      const currentSize = prev[id] || 'small';
      const newSize: 'small' | 'wide' = currentSize === 'wide' ? 'small' : 'wide';
      const newSizes = { ...prev, [id]: newSize };
      localStorage.setItem('dashboard_sizes_v2', JSON.stringify(newSizes));
      return newSizes;
    });
  };

  useEffect(() => {
    localStorage.setItem('dashboard_order_v4', JSON.stringify(dashboardWidgets));
  }, [dashboardWidgets]);

  const handleToggleWidget = (id: string) => {
    if (dashboardWidgets.includes(id)) {
      setDashboardWidgets(dashboardWidgets.filter(w => w !== id));
    } else {
      setDashboardWidgets([...dashboardWidgets, id]);
    }
  };

  const handleRoleChange = () => {
    const currentIndex = availableRoles.indexOf(userRole);
    const nextIndex = (currentIndex + 1) % availableRoles.length;
    setUserRole(availableRoles[nextIndex]);
  };

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('portal_favorites_v1');
    return saved ? JSON.parse(saved) : [];
  });

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    if (e && e.stopPropagation) e.stopPropagation();
    setFavorites(prev => {
      const newFavs = prev.includes(id)
        ? prev.filter(favId => favId !== id)
        : [...prev, id];
      localStorage.setItem('portal_favorites_v1', JSON.stringify(newFavs));
      return newFavs;
    });
  };

  // Context Menu & Hidden Portals
  const [hiddenPortals, setHiddenPortals] = useState<string[]>(() => {
    const saved = localStorage.getItem('hidden_portals_v1');
    return saved ? JSON.parse(saved) : [];
  });

  const [contextMenu, setContextMenu] = useState<{ visible: boolean; x: number; y: number; portalId: string | null }>({
    visible: false, x: 0, y: 0, portalId: null
  });

  const handleContextMenu = (e: React.MouseEvent, portalId: string) => {
    e.preventDefault();
    setContextMenu({
      visible: true,
      x: e.clientX,
      y: e.clientY,
      portalId
    });
  };

  const handleHidePortal = () => {
    if (contextMenu.portalId) {
      setHiddenPortals(prev => {
        const next = [...prev, contextMenu.portalId!];
        localStorage.setItem('hidden_portals_v1', JSON.stringify(next));
        return next;
      });
      setContextMenu({ ...contextMenu, visible: false });
    }
  };

  const handleRestoreHidden = () => {
    setHiddenPortals([]);
    localStorage.removeItem('hidden_portals_v1');
  };

  const handleTogglePortalVisibility = (portalId: string) => {
    setHiddenPortals(prev => {
      const next = prev.includes(portalId)
        ? prev.filter(id => id !== portalId)
        : [...prev, portalId];
      localStorage.setItem('hidden_portals_v1', JSON.stringify(next));
      return next;
    });
  };



  const [portals, setPortals] = useState<Portal[]>(() => {
    // 1. Try full state (v2 architecture with folders)
    const savedData = localStorage.getItem('user_portals_data_v2');
    if (savedData) {
      try { return JSON.parse(savedData); } catch (e) { }
    }

    // 2. Migration from v1 order (Deprecated logic, starting fresh v2)
    const savedOrder = localStorage.getItem('portal_order_v2');
    if (savedOrder) {
      try {
        const parsedOrder = JSON.parse(savedOrder);
        const ordered = parsedOrder
          .map((id: string) => initialPortals.find(p => p.id === id))
          .filter(Boolean) as Portal[];
        const newPortals = initialPortals.filter(p => !parsedOrder.includes(p.id));
        return [...ordered, ...newPortals];
      } catch (e) {
        return initialPortals;
      }
    }
    return initialPortals;
  });

  // Save full state
  useEffect(() => {
    localStorage.setItem('portal_order_v2', JSON.stringify(portals.map(p => p.id)));
  }, [portals]);


  const handleResetOrder = () => {
    setPortals(initialPortals);
    localStorage.removeItem('portal_order_v2');
    localStorage.removeItem('user_portals_data_v2');
  };

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    if (activeId !== overId) {
      setPortals((items) => {
        const oldIndex = items.findIndex((item) => item.id === activeId);
        const newIndex = items.findIndex((item) => item.id === overId);
        if (oldIndex === -1 || newIndex === -1) return items;

        const newOrder = arrayMove(items, oldIndex, newIndex);
        return newOrder;
      });
    }
  };

  const handleScrollToPortals = () => {
    if (portalsRef.current) {
      const y = portalsRef.current.getBoundingClientRect().top + window.scrollY - 20;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const categories = ['Все', ...Array.from(new Set(initialPortals.map(p => p.category || 'Другое')))];

  const filteredPortals = portals.filter(portal => {
    if (hiddenPortals.includes(portal.id)) return false;
    const matchesSearch = portal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      portal.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Все' || portal.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    const aFav = favorites.includes(a.id);
    const bFav = favorites.includes(b.id);
    if (aFav && !bFav) return -1;
    if (!aFav && bFav) return 1;
    return 0;
  });

  return (
    <>
      <div className="animated-background" />

      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />

      <div className="bg-particle" />
      <div className="bg-particle" />
      <div className="bg-particle" />
      <div className="bg-particle" />
      <div className="bg-particle" />

      <div className="bg-grid" />

      {/* Onboarding Tour */}
      {showOnboarding && <OnboardingTour onComplete={handleTourComplete} />}

      {/* Context Menu */}
      {contextMenu.visible && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          onClose={() => setContextMenu({ ...contextMenu, visible: false })}
          actions={[
            {
              label: 'Открыть в новой вкладке',
              icon: '🔗',
              onClick: () => {
                const p = portals.find(p => p.id === contextMenu.portalId);
                if (p) window.open(p.url, '_blank');
              }
            },
            {
              label: favorites.includes(contextMenu.portalId!) ? 'Убрать из избранного' : 'Добавить в избранное',
              icon: favorites.includes(contextMenu.portalId!) ? '💔' : '⭐️',
              onClick: () => {
                toggleFavorite(contextMenu.portalId!, { stopPropagation: () => { } } as any);
              }
            },
            {
              label: 'Скрыть',
              icon: '👁️‍🗨️',
              variant: 'danger',
              onClick: handleHidePortal
            }
          ]}
        />
      )}

      {/* Expanded Widget Modal */}
      {expandedWidgetId && (
        <div className="widget-modal-overlay" onClick={() => setExpandedWidgetId(null)}>
          <div className="widget-modal-content" onClick={e => e.stopPropagation()}>
            <button
              className="widget-modal-close"
              onClick={() => setExpandedWidgetId(null)}
              title="Закрыть (Esc)"
            >
              ✕
            </button>
            {renderWidgetContent(expandedWidgetId)}
          </div>
        </div>
      )}

      <div className="container">
        <header className="header fade-in">
          <div className="header-row">
            <div className="brand-section">
              <Logo />
            </div>

            <div className="header-actions">
              <div className="search-wrapper compact">
                <svg className="search-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
                  <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <input
                  type="text"
                  className="search-input"
                  placeholder="Поиск..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                {searchTerm && (
                  <button
                    className="search-clear-btn"
                    onClick={() => setSearchTerm('')}
                    aria-label="Очистить поиск"
                  >
                    ✕
                  </button>
                )}
              </div>

              <button
                className="theme-toggle"
                onClick={toggleTheme}
                aria-label="Переключить тему"
                title={theme === 'dark' ? 'Светлая тема' : 'Темная тема'}
              >
                {theme === 'dark' ? (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2" />
                    <path d="M12 20v2" />
                    <path d="m4.93 4.93 1.41 1.41" />
                    <path d="m17.66 17.66 1.41 1.41" />
                    <path d="M2 12h2" />
                    <path d="M20 12h2" />
                    <path d="m6.34 17.66-1.41 1.41" />
                    <path d="m19.07 4.93-1.41 1.41" />
                  </svg>
                ) : (
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                  </svg>
                )}
              </button>

              <NotificationCenter />

              <UserProfileMenu
                userRole={userRole}
                onRoleChange={handleRoleChange}
                availableWidgets={WIDGET_REGISTRY}
                activeWidgets={dashboardWidgets}
                onToggleWidget={handleToggleWidget}
                activeColor={accentColor}
                onColorChange={setAccentColor}
                onStartTour={() => setShowOnboarding(true)}
                allPortals={portals}
                hiddenPortalIds={hiddenPortals}
                onTogglePortal={handleTogglePortalVisibility}
              />
            </div>
          </div>
        </header>

        {/* Dashboard Section */}
        <div className="dashboard-collapse open">
          <Dashboard
            widgets={dashboardWidgets}
            onReorder={setDashboardWidgets}
            onRemove={(id) => setDashboardWidgets(dashboardWidgets.filter(w => w !== id))}
            widgetSizes={widgetSizes}
            onResize={handleResizeWidget}
            onExpand={setExpandedWidgetId}
          />
        </div>

        {/* Navigation Button */}
        <div className="dashboard-toggle-wrapper fade-in fade-in-delay-1">
          <button
            className="dash-toggle-btn"
            onClick={handleScrollToPortals}
            title="Перейти к списку порталов"
          >
            Мои порталы
            <span style={{ transform: 'translateY(1px)', fontSize: '1.2em' }}>↓</span>
          </button>
        </div>

        {/* Portals Section */}
        <section className="controls fade-in fade-in-delay-1" ref={portalsRef}>
          <div className="category-filters">
            {categories.map((category) => {
              const count = category === 'Все'
                ? portals.length
                : portals.filter(p => p.category === category).length;

              return (
                <button
                  key={category}
                  className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                  <span style={{ marginLeft: '6px', opacity: 0.6, fontSize: '0.9em', fontWeight: 500 }}>{count}</span>
                </button>
              );
            })}
            <div style={{ flex: 1 }}></div>

            <div className="view-toggles fade-in">
              <button
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="Плитки"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /></svg>
              </button>
              <button
                className={`view-btn ${viewMode === 'compact' ? 'active' : ''}`}
                onClick={() => setViewMode('compact')}
                title="Компактный"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="4" height="4" /><rect x="9" y="3" width="4" height="4" /><rect x="15" y="3" width="4" height="4" /><rect x="3" y="9" width="4" height="4" /><rect x="9" y="9" width="4" height="4" /><rect x="15" y="9" width="4" height="4" /><rect x="3" y="15" width="4" height="4" /><rect x="9" y="15" width="4" height="4" /><rect x="15" y="15" width="4" height="4" /></svg>
              </button>
              <button
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                title="Список"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" /></svg>
              </button>
            </div>
          </div>
        </section>

        <DndContext
          sensors={sensors}
          collisionDetection={pointerWithin}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={filteredPortals.map(p => p.id)}
            strategy={rectSortingStrategy}
          >
            <div className={`portal-grid view-${viewMode} ${filteredPortals.length === 0 ? 'empty' : ''}`}>
              {filteredPortals.map((portal, index) => (
                <SortablePortalCard
                  key={portal.id}
                  portal={portal}
                  style={{ animationDelay: `${index * 0.05}s` }}
                  className="portal-item-enter"
                  isFavorite={favorites.includes(portal.id)}
                  onToggleFavorite={(e) => toggleFavorite(portal.id, e)}
                  onContextMenu={(e) => handleContextMenu(e, portal.id)}
                />
              ))}
            </div>
          </SortableContext>
        </DndContext>

        {filteredPortals.length === 0 && (
          <div className="no-results fade-in">
            <p>🔍 Порталы не найдены. Попробуйте изменить параметры поиска.</p>
          </div>
        )}

        <footer className="footer fade-in">
          <p>© 2026 X5 Развитие. Все права защищены.
            <button
              onClick={handleResetOrder}
              style={{
                background: 'none',
                border: 'none',
                color: 'inherit',
                cursor: 'pointer',
                textDecoration: 'underline',
                opacity: 0.5,
                marginLeft: '10px'
              }}
              title="Сбросить порядок плиток"
            >
              Сброс
            </button>
            {hiddenPortals.length > 0 && (
              <button
                onClick={handleRestoreHidden}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'inherit',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  opacity: 0.5,
                  marginLeft: '15px'
                }}
                title="Вернуть скрытые карточки"
              >
                Восстановить скрытые ({hiddenPortals.length})
              </button>
            )}
          </p>
        </footer>
        <AIChatWidget />
      </div>
    </>
  );
}

export default App;
