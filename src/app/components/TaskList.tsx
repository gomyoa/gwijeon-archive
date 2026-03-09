import { Task } from '../types/task';
import { TaskItem } from './TaskItem';
import { Swords } from 'lucide-react';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function TaskList({ tasks, onToggle, onEdit, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-16 bg-gray-800/50 rounded-2xl border border-gray-700">
        <Swords className="w-20 h-20 text-gray-600 mx-auto mb-4" />
        <p className="text-gray-400 text-lg font-medium">진행 중인 퀘스트가 없습니다</p>
        <p className="text-gray-600 text-sm mt-2">새로운 퀘스트를 시작하세요!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
