import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    type DragEndEvent
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    rectSortingStrategy
} from '@dnd-kit/sortable';

import './Dashboard.css';
import { SortableWidget } from './SortableWidget';
import { renderWidgetContent } from './WidgetRenderer';

export const WIDGET_REGISTRY = [
    { id: 'quick-actions', title: 'Быстрые действия', icon: '⚡️' },
    { id: 'requests', title: 'Мои Заявки', icon: '📋' },
    { id: 'activity', title: 'Активность', icon: '📊' },
    { id: 'services', title: 'Статус Сервисов', icon: '📡' },
    { id: 'news', title: 'Новости', icon: '📰' },
    { id: 'efficiency', title: 'Эффективность', icon: '🎯' },
    { id: 'calendar', title: 'Календарь', icon: '📅' },
];

interface DashboardProps {
    widgets: string[];
    onReorder: (newOrder: string[]) => void;
    onRemove: (id: string) => void;
    widgetSizes?: Record<string, 'small' | 'wide'>;
    onResize?: (id: string) => void;
    onExpand?: (id: string) => void;
}

const Dashboard = ({ widgets, onReorder, onRemove, widgetSizes, onResize, onExpand }: DashboardProps) => {
    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (active.id !== over?.id) {
            const oldIndex = widgets.indexOf(active.id as string);
            const newIndex = widgets.indexOf(over?.id as string);
            onReorder(arrayMove(widgets, oldIndex, newIndex));
        }
    };

    return (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
            <div className="dashboard-container">
                <SortableContext items={widgets} strategy={rectSortingStrategy}>
                    {widgets.map((id) => {
                        const size = widgetSizes?.[id] || 'small';
                        let colSpan = size === 'wide' ? 2 : 1;

                        return (
                            <SortableWidget
                                key={id}
                                id={id}
                                colSpan={colSpan}
                                onRemove={() => onRemove(id)}
                                onResize={onResize ? () => onResize(id) : undefined}
                                onExpand={onExpand ? () => onExpand(id) : undefined}
                            >
                                {renderWidgetContent(id)}
                            </SortableWidget>
                        );
                    })}
                </SortableContext>
            </div>
        </DndContext>
    );
};

export default Dashboard;
