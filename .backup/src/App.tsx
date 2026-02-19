import { useState } from 'react';
import PortalCard, { type Portal } from './components/PortalCard';
import './App.css';


// Примеры порталов - замените на свои реальные порталы
const portals: Portal[] = [
  {
    id: '1',
    name: 'Платформа развития ТСЧ',
    description: 'Основная платформа для управления проектами и задачами развития компании',
    url: 'http://localhost:5173/login',
    icon: '🚀',
    category: 'Проекты',
    color: 'linear-gradient(135deg, hsl(250, 95%, 65%) 0%, hsl(280, 90%, 60%) 100%)',
    previewImage: '/tsch-platform-preview.png'
  },
  {
    id: '2',
    name: 'HR Портал',
    description: 'Управление персоналом, вакансиями и кадровым резервом',
    url: 'https://hr.example.com',
    icon: '👥',
    category: 'Персонал',
    color: 'linear-gradient(135deg, hsl(320, 90%, 60%) 0%, hsl(340, 85%, 55%) 100%)'
  },
  {
    id: '3',
    name: 'Финансовый Портал',
    description: 'Бюджетирование, отчетность и финансовая аналитика',
    url: 'https://finance.example.com',
    icon: '💰',
    category: 'Финансы',
    color: 'linear-gradient(135deg, hsl(140, 70%, 50%) 0%, hsl(160, 75%, 45%) 100%)'
  },
  {
    id: '4',
    name: 'CRM Система',
    description: 'Управление взаимоотношениями с клиентами и продажами',
    url: 'https://crm.example.com',
    icon: '📊',
    category: 'Продажи',
    color: 'linear-gradient(135deg, hsl(200, 90%, 55%) 0%, hsl(220, 85%, 60%) 100%)'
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
    description: 'Система заявок на техническую поддержку и обслуживание',
    url: 'https://support.example.com',
    icon: '🔧',
    category: 'Поддержка',
    color: 'linear-gradient(135deg, hsl(180, 90%, 55%) 0%, hsl(190, 85%, 50%) 100%)'
  }
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Все');

  // Получаем уникальные категории
  const categories = ['Все', ...Array.from(new Set(portals.map(p => p.category || 'Другое')))];

  // Фильтруем порталы
  const filteredPortals = portals.filter(portal => {
    const matchesSearch = portal.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      portal.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Все' || portal.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <div className="animated-background" />

      <div className="container">
        <header className="header fade-in">
          <h1>X5 Развитие</h1>
          <p className="subtitle">
            Единая точка доступа ко всем корпоративным порталам и системам
          </p>
        </header>

        <div className="controls fade-in fade-in-delay-1">
          <div className="search-wrapper">
            <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
              <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Поиск портала..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="category-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="portal-grid">
          {filteredPortals.map((portal, index) => (
            <PortalCard
              key={portal.id}
              portal={portal}
              delay={Math.min(index + 2, 4)}
            />
          ))}
        </div>

        {filteredPortals.length === 0 && (
          <div className="no-results fade-in">
            <p>🔍 Порталы не найдены. Попробуйте изменить параметры поиска.</p>
          </div>
        )}

        <footer className="footer fade-in">
          <p>© 2026 X5 Развитие. Все права защищены.</p>
        </footer>
      </div>
    </>
  );
}

export default App;
