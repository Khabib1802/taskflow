import { TaskFormModal } from '@/features/manage-task/ui/TaskFormModal';
import { Button } from '@heroui/react';
import { useState } from 'react';

export const TaskFormPlayground = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onPress={() => setIsOpen(true)}>Open task form</Button>

      <TaskFormModal isOpen={isOpen} onOpenChange={setIsOpen} />
    </>
  );
};
