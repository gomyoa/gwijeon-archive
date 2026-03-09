import { Pencil, Trash2, CheckCircle2, Circle, Calendar, AlertCircle, Coins } from 'lucide-react';
import { Task } from '../types/task';
import { format, differenceInDays, isToday, isTomorrow, isPast, startOfDay } from 'date-fns';
import { ko } from 'date-fns/locale';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case 'high':
        return {
          gradient: 'from-red-500 to-pink-500',
          text: 'text-red-100',
          badge: 'bg-red-500/20 text-red-300 border-red-400/30',
          label: '🔥 긴급',
        };
      case 'medium':
        return {
          gradient: 'from-yellow-500 to-orange-500',
          text: 'text-yellow-100',
          badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30',
          label: '⚡ 보통',
        };
      case 'low':
        return {
          gradient: 'from-green-500 to-emerald-500',
          text: 'text-green-100',
          badge: 'bg-green-500/20 text-green-300 border-green-400/30',
          label: '✨ 낮음',
        };
      default:
        return {
          gradient: 'from-gray-500 to-gray-600',
          text: 'text-gray-100',
          badge: 'bg-gray-500/20 text-gray-300 border-gray-400/30',
          label: priority,
        };
    }
  };

  const getDueDateStatus = () => {
    const dueDate = new Date(task.dueDate);
    const today = startOfDay(new Date());
    const dueDateStart = startOfDay(dueDate);
    const daysDiff = differenceInDays(dueDateStart, today);

    if (isPast(dueDateStart) && !isToday(dueDate)) {
      return {
        color: 'text-red-400',
        icon: <AlertCircle className="w-4 h-4" />,
        label: `${Math.abs(daysDiff)}일 지남`,
        isOverdue: true,
      };
    }

    if (isToday(dueDate)) {
      return {
        color: 'text-orange-400',
        icon: <AlertCircle className="w-4 h-4" />,
        label: '오늘 마감',
        isOverdue: false,
      };
    }

    if (isTomorrow(dueDate)) {
      return {
        color: 'text-yellow-400',
        icon: <Calendar className="w-4 h-4" />,
        label: '내일 마감',
        isOverdue: false,
      };
    }

    return {
      color: 'text-gray-400',
      icon: <Calendar className="w-4 h-4" />,
      label: format(dueDate, 'M월 d일', { locale: ko }),
      isOverdue: false,
    };
  };

  const priorityStyle = getPriorityStyle(task.priority);
  const dueDateStatus = getDueDateStatus();

  return (
    <div
      className={`relative rounded-2xl overflow-hidden transition-all ${
        task.completed ? 'opacity-60' : ''
      }`}
    >
      {/* 배경 그라디언트 */}
      <div className={`absolute inset-0 bg-gradient-to-br ${priorityStyle.gradient} opacity-10`} />
      
      {/* 컨텐츠 */}
      <div className="relative bg-gray-800/80 backdrop-blur-sm border border-gray-700 p-4">
        <div className="flex items-start gap-3">
          {/* 체크 버튼 */}
          <button
            onClick={() => onToggle(task.id)}
            className="mt-1 flex-shrink-0 transition-transform active:scale-95"
          >
            {task.completed ? (
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center shadow-lg">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
            ) : (
              <div className="w-7 h-7 rounded-full border-2 border-gray-600 hover:border-purple-400 transition-colors" />
            )}
          </button>

          <div className="flex-1 min-w-0">
            {/* 제목 & 우선순위 */}
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3
                className={`font-semibold ${
                  task.completed ? 'line-through text-gray-500' : 'text-white'
                }`}
              >
                {task.title}
              </h3>
              <span
                className={`px-2 py-1 rounded-lg text-xs font-medium border flex-shrink-0 ${priorityStyle.badge}`}
              >
                {priorityStyle.label}
              </span>
            </div>

            {/* 설명 */}
            {task.description && (
              <p className={`text-sm mb-3 ${task.completed ? 'text-gray-600' : 'text-gray-400'}`}>
                {task.description}
              </p>
            )}

            {/* 하단 정보 */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* 마감일 */}
                <div className={`flex items-center gap-1 text-xs ${dueDateStatus.color}`}>
                  {dueDateStatus.icon}
                  <span className="font-medium">{dueDateStatus.label}</span>
                </div>

                {/* XP 보상 */}
                <div className="flex items-center gap-1 text-yellow-400 text-xs">
                  <Coins className="w-4 h-4" />
                  <span className="font-bold">+{task.xpReward} XP</span>
                </div>
              </div>

              {/* 액션 버튼 */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onEdit(task)}
                  className="p-2 text-gray-500 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors active:scale-95"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onDelete(task.id)}
                  className="p-2 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors active:scale-95"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
