import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import PortalCard, { type Portal } from './PortalCard';

interface SortablePortalCardProps {
    portal: Portal;
    isFavorite?: boolean;
    onToggleFavorite?: (e: React.MouseEvent) => void;
    onContextMenu?: (e: React.MouseEvent) => void;
    onOpenFolder?: () => void;
    style?: React.CSSProperties;
    className?: string;
}

export const SortablePortalCard: React.FC<SortablePortalCardProps> = ({
    portal,
    isFavorite,
    onToggleFavorite,
    onContextMenu,
    onOpenFolder,
    style: propStyle,
    className
}) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: portal.id });

    const style: React.CSSProperties = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.8 : 1,
        zIndex: isDragging ? 999 : 'auto',
        position: 'relative',
        touchAction: 'none',
        cursor: isDragging ? 'grabbing' : 'grab',
        height: '100%',
        ...(isDragging && {
            transform: `${CSS.Transform.toString(transform)} scale(1.05)`,
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        }),
        ...propStyle,
    };

    return (
        <div
            ref={setNodeRef}
            style={style}
            className={className}
            {...attributes}
            {...listeners}
            onContextMenu={onContextMenu}
        >
            <PortalCard
                portal={portal}
                isFavorite={isFavorite}
                onToggleFavorite={onToggleFavorite}
                onOpenFolder={onOpenFolder}
            />
        </div>
    );
};
