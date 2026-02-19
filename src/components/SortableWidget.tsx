import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface SortableWidgetProps {
    id: string;
    children: React.ReactNode;
    colSpan?: number;
    onRemove?: () => void;
    onResize?: () => void;
    onExpand?: () => void;
}

export const SortableWidget = ({ id, children, colSpan = 1, onRemove, onResize, onExpand }: SortableWidgetProps) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging
    } = useSortable({ id });

    const style: React.CSSProperties = {
        transform: CSS.Translate.toString(transform),
        transition,
        zIndex: isDragging ? 50 : 1,
        opacity: isDragging ? 0.7 : 1,
        position: 'relative',
        height: '100%'
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={`${colSpan > 1 ? 'widget-wide' : ''} sortable-widget-wrapper`}
            {...attributes}
            {...listeners}
        >
            <div style={{ height: '100%', position: 'relative' }}>
                {children}

                <div className="widget-controls-overlay">
                    {onExpand && (
                        <button
                            className="widget-control-btn expand-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                onExpand();
                            }}
                            onPointerDown={(e) => e.stopPropagation()}
                            title="Развернуть"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                            </svg>
                        </button>
                    )}

                    {onResize && (
                        <button
                            className="widget-control-btn resize-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                onResize();
                            }}
                            onPointerDown={(e) => e.stopPropagation()}
                            title="Изменить ширину"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 12h16M4 12l4-4m-4 4 4 4M20 12l-4-4m4 4-4 4" />
                            </svg>
                        </button>
                    )}

                    {onRemove && (
                        <button
                            className="widget-control-btn remove-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                onRemove();
                            }}
                            onPointerDown={(e) => e.stopPropagation()}
                            title="Убрать виджет"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};
