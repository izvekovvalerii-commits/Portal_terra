# Как открыть проект в VS Code

## Вариант 1: Использование Workspace файла (Рекомендуется)

1. Откройте VS Code
2. Выберите `File` → `Open Workspace from File...`
3. Найдите и откройте файл `x5-razvitie-portal.code-workspace`

**Или** просто дважды кликните на файл `x5-razvitie-portal.code-workspace` в Finder

## Вариант 2: Открыть папку напрямую

```bash
cd "Платформа Развития"
code .
```

## Что включает workspace?

✅ **Настройки редактора:**
- Auto-format при сохранении
- Автоматическое исправление ESLint
- TypeScript IntelliSense
- Скрытие служебных папок (node_modules, dist)

✅ **Рекомендуемые расширения:**
- ESLint - проверка кода
- Prettier - форматирование
- Auto Rename Tag - автопереименование тегов
- Path Intellisense - автодополнение путей
- TypeScript Nightly - поддержка TypeScript
- Error Lens - подсветка ошибок

✅ **Готовые задачи (Tasks):**
- `npm: dev` - Запуск dev сервера
- `npm: build` - Сборка проекта
- `npm: preview` - Просмотр production сборки

✅ **Debug конфигурация:**
- Запуск Chrome для отладки на localhost:5173

## Быстрый старт

После открытия workspace:

1. **Установите рекомендуемые расширения** (VS Code предложит это автоматически)
2. **Запустите dev сервер:**
   - Нажмите `Ctrl+Shift+P` (или `Cmd+Shift+P` на Mac)
   - Введите "Run Task"
   - Выберите "npm: dev - Запуск dev сервера"
   
   Или просто запустите в терминале:
   ```bash
   npm run dev
   ```

3. **Откройте браузер** на `http://localhost:5173/`

## Полезные горячие клавиши в VS Code

- `Ctrl+P` / `Cmd+P` - Быстрый поиск файлов
- `Ctrl+Shift+P` / `Cmd+Shift+P` - Палитра команд
- `Ctrl+` / `Cmd+` - Открыть/закрыть терминал
- `Alt+Shift+F` / `Option+Shift+F` - Форматировать документ
- `F5` - Запустить отладку

## Структура проекта

```
Платформа Развития/
├── x5-razvitie-portal.code-workspace  ← Откройте этот файл в VS Code
├── README_RU.md                       ← Основная документация
├── package.json                       ← Зависимости проекта
├── index.html                         ← HTML шаблон
├── src/
│   ├── App.tsx                        ← Главный компонент
│   ├── App.css                        ← Стили приложения
│   ├── index.css                      ← Глобальные стили
│   ├── main.tsx                       ← Точка входа
│   └── components/
│       ├── PortalCard.tsx             ← Компонент карточки
│       └── PortalCard.css             ← Стили карточки
└── public/
    └── background.jpg                 ← Фоновое изображение
```

---

**Приятной работы! 🚀**
