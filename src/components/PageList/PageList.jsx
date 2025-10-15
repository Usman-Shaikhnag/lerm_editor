import React from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import PageItem from './PageItem';
import './PageList.css';

const PageList = ({
  pages,
  currentPageId,
  onSelectPage,
  onAddPage,
  onDeletePage,
  onUpdateTitle,
  onReorder
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = pages.findIndex((page) => page.id === active.id);
      const newIndex = pages.findIndex((page) => page.id === over.id);
      const newOrder = arrayMove(pages, oldIndex, newIndex);
      onReorder(newOrder);
    }
  };

  return (
    <div className="page-list">
      <div className="page-list-header">
        <h3>Pages</h3>
        <button onClick={onAddPage} className="btn-add-page" title="Add new page">
          ➕ Add Page
        </button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={pages} strategy={verticalListSortingStrategy}>
          <div className="page-list-items">
            {pages.map((page) => (
              <PageItem
                key={page.id}
                page={page}
                isActive={page.id === currentPageId}
                onSelect={onSelectPage}
                onDelete={onDeletePage}
                onUpdateTitle={onUpdateTitle}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};

export default PageList;
