import { useState, useRef, useEffect } from 'react';
import './AIChatWidget.css';

interface Message {
    id: number;
    text: string;
    sender: 'user' | 'bot';
}

const AIChatWidget = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: 'Привет! Я виртуальный ассистент. Чем могу помочь?', sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
        }
    }, [messages, isTyping, isOpen]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg: Message = { id: Date.now(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            let replyText = 'Я пока только учусь, но скоро смогу отвечать на сложные вопросы!';
            const lower = userMsg.text.toLowerCase();

            if (lower.includes('справк') || lower.includes('ндфл')) {
                replyText = 'Вы можете заказать справку 2-НДФЛ в блоке "Быстрые действия" на главной странице.';
            } else if (lower.includes('пропуск')) {
                replyText = 'Заказ пропуска доступен в разделе "Быстрые действия" или через Админ. панель.';
            } else if (lower.includes('отпуск')) {
                replyText = 'Заявление на отпуск можно подать через 1С:ЗУП. Также статус заявки отображается в виджете "Мои Заявки".';
            } else if (lower.includes('привет') || lower.includes('здравствуй')) {
                replyText = 'Здравствуйте! Рад вас видеть.';
            } else if (lower.includes('кто ты')) {
                replyText = 'Я AI-ассистент портала развития, помогаю сотрудникам находить информацию.';
            }

            const botMsg: Message = { id: Date.now() + 1, text: replyText, sender: 'bot' };
            setMessages(prev => [...prev, botMsg]);
            setIsTyping(false);
        }, 1200);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleSend();
    };

    return (
        <div className="ai-widget-container">
            {isOpen && (
                <div className="ai-chat-window">
                    <div className="ai-header">
                        <div className="ai-title">
                            <span style={{ fontSize: '1.2rem' }}>🤖</span> AI Helper
                        </div>
                        <button className="ai-close" onClick={() => setIsOpen(false)}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                    <div className="ai-messages">
                        {messages.map(msg => (
                            <div key={msg.id} className={`message ${msg.sender}`}>
                                {msg.text}
                            </div>
                        ))}
                        {isTyping && (
                            <div className="typing-indicator">
                                <div className="typing-dot"></div>
                                <div className="typing-dot"></div>
                                <div className="typing-dot"></div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                    <div className="ai-input-area">
                        <input
                            className="ai-input"
                            type="text"
                            placeholder="Задайте вопрос..."
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={handleKeyPress}
                            autoFocus
                        />
                        <button className="ai-send-btn" onClick={handleSend} disabled={!input.trim()}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </div>
                </div>
            )}

            <button className="ai-fab" onClick={() => setIsOpen(!isOpen)}>
                {isOpen ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.5 12H8.51" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M12 12H12.01" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M15.5 12H15.51" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M21 12C21 16.9706 16.9706 21 12 21C10.6 21 9.27 20.68 8.09 20.1L3 21L4.35 17C3.5 15.56 3 13.84 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                )}
            </button>
        </div>
    );
};

export default AIChatWidget;
