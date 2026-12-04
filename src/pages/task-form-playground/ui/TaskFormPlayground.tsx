import { TaskFormModal } from '@/features/manage-task/ui/TaskFormModal';
import type { Task } from '@/shared/api/types';
import { Button } from '@heroui/react';
import { useState } from 'react';

const tasks: Task[] = [
  {
    id: 'task-101',
    column_id: 'col-in-progress',
    user_id: 'user-55',
    title: 'Сверстать главный экран',
    description: 'Адаптировать верстку под мобильные устройства и добавить темную тему',
    priority: 'high',
    position: 1,
    created_at: '2026-12-04T13:49:00Z',
  },

  {
    id: 'task-102',
    column_id: 'col-todo',
    user_id: 'user-55',
    title: 'Обновить зависимости',
    description: null,
    priority: null,
    position: 0,
    created_at: null,
  },
];

export const TaskFormPlayground = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const handleOpenChange = (nextIsOpen: boolean) => {
    setIsOpen(nextIsOpen);

    if (!nextIsOpen) {
      setSelectedTask(null);
    }
  };

  return (
    <>
      {tasks.map((task, index) => (
        <Button
          key={task.id}
          onPress={() => {
            setSelectedTask(task);
            setIsOpen(true);
          }}
        >
          Edit Task {index + 1}
        </Button>
      ))}

      <Button
        onPress={() => {
          setSelectedTask(null);
          setIsOpen(true);
        }}
      >
        Create Task
      </Button>

      <TaskFormModal
        isOpen={isOpen}
        onOpenChange={handleOpenChange}
        key={selectedTask?.id ?? 'create'}
        task={selectedTask}
      />
    </>
  );
};
