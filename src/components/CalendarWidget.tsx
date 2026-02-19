import { useState, useEffect, useRef } from 'react';
import './CalendarWidget.css';

const DAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const MONTHS = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];

const CalendarWidget = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDateKey, setSelectedDateKey] = useState<string | null>(null);
    const [notes, setNotes] = useState<Record<string, string>>({});
    const [noteInput, setNoteInput] = useState('');
    const textAreaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        const savedNotes = localStorage.getItem('calendar_notes_v1');
        if (savedNotes) {
            try {
                setNotes(JSON.parse(savedNotes));
            } catch (e) {
                console.error('Failed to parse notes', e);
            }
        }
    }, []);

    // Auto-focus when date selected
    useEffect(() => {
        if (selectedDateKey && textAreaRef.current) {
            textAreaRef.current.focus();
        }
    }, [selectedDateKey]);

    const getDaysInMonth = (year: number, month: number) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (year: number, month: number) => {
        const day = new Date(year, month, 1).getDay();
        return day === 0 ? 6 : day - 1;
    };

    const changeMonth = (delta: number) => {
        const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + delta, 1);
        setCurrentDate(newDate);
        setSelectedDateKey(null);
    };

    const formatDateKey = (day: number) => {
        return `${currentDate.getFullYear()}-${currentDate.getMonth()}-${day}`;
    };

    const handleDayClick = (day: number) => {
        const key = formatDateKey(day);
        setSelectedDateKey(key);
        setNoteInput(notes[key] || '');
    };

    const saveNote = () => {
        if (selectedDateKey) {
            const newNotes = { ...notes };
            if (noteInput.trim()) {
                newNotes[selectedDateKey] = noteInput;
            } else {
                delete newNotes[selectedDateKey];
            }
            setNotes(newNotes);
            localStorage.setItem('calendar_notes_v1', JSON.stringify(newNotes));
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        // Важно: останавливаем всплытие события, чтобы dnd-kit не перехватывал 
        // клавиши (особенно Пробел), считая это началом перетаскивания.
        e.stopPropagation();

        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            saveNote();
        }
    };

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDay = getFirstDayOfMonth(year, month);

    const days = [];
    for (let i = 0; i < firstDay; i++) {
        days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    const today = new Date();
    const isCurrentMonth = today.getMonth() === month && today.getFullYear() === year;

    for (let day = 1; day <= daysInMonth; day++) {
        const isToday = isCurrentMonth && day === today.getDate();
        const key = formatDateKey(day);
        const hasNote = !!notes[key];
        const isSelected = selectedDateKey === key;

        days.push(
            <div
                key={day}
                className={`calendar-day ${isToday ? 'today' : ''} ${hasNote ? 'has-note' : ''} ${isSelected ? 'selected' : ''}`}
                onClick={() => handleDayClick(day)}
                title={notes[key] || ''}
            >
                {day}
            </div>
        );
    }

    const getSelectedDateLabel = () => {
        if (!selectedDateKey) return '';
        const parts = selectedDateKey.split('-');
        const day = parts[2];
        const monthIndex = parseInt(parts[1]);
        return `${day} ${MONTHS[monthIndex]}`;
    };

    return (
        <div className="dashboard-card calendar-widget">
            {/* Left Side: Calendar Grid */}
            <div className="calendar-left">
                <div className="calendar-header">
                    <span className="calendar-title">{MONTHS[month]} {year}</span>
                    <div className="calendar-controls">
                        <button className="calendar-nav-btn" onClick={() => changeMonth(-1)}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                        <button className="calendar-nav-btn" onClick={() => changeMonth(1)}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>

                <div className="calendar-grid">
                    {DAYS.map(d => <div key={d} className="calendar-day-name">{d}</div>)}
                    {days}
                </div>
            </div>

            {/* Right Side: Notes Panel */}
            <div
                className="calendar-right"
                onPointerDown={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
            >
                <div className="notes-panel-header">
                    <span>
                        {selectedDateKey ? getSelectedDateLabel() : 'Заметки'}
                    </span>
                    {selectedDateKey && <span style={{ fontSize: '0.9em', opacity: 0.7 }}>✏️</span>}
                </div>

                {selectedDateKey ? (
                    <div className="notes-editor">
                        <textarea
                            ref={textAreaRef}
                            className="note-input"
                            placeholder="Напишите заметку..."
                            value={noteInput}
                            onChange={(e) => setNoteInput(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                        <div className="notes-actions">
                            <span className="hint-text">Ctrl + Enter для сохранения</span>
                            <button className="note-save-btn" onClick={saveNote}>
                                Сохранить
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="notes-placeholder">
                        <div style={{ fontSize: '2.5rem', marginBottom: '12px', opacity: 0.5 }}>📅</div>
                        <p>Выберите дату,<br />чтобы добавить заметку</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CalendarWidget;
