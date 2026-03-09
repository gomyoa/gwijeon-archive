import { useState, useEffect } from 'react';
import { Plus, X, Sparkles } from 'lucide-react';
import { Task, Priority } from '../types/task';

interface TaskFormProps {
  onSubmit: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  editingTask?: Task | null;
  onCancel?: () => void;
  onClose?: () => void;
}

export function TaskForm({ onSubmit, editingTask, onCancel, onClose }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [dueDate, setDueDate] = useState('');

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setPriority(editingTask.priority);
      setDueDate(editingTask.dueDate);
    } else {
      resetForm();
    }
  }, [editingTask]);

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setPriority('medium');
    setDueDate('');
  };

  const getXPReward = (priority: Priority): number => {
    switch (priority) {
      case 'high':
        return 50;
      case 'medium':
        return 30;
      case 'low':
        return 15;
      default:
        return 20;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !dueDate) return;

    const xpReward = getXPReward(priority);

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate,
      completed: editingTask?.completed || false,
      xpReward,
    });

    resetForm();
    if (onClose) onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-gray-900 w-full sm:max-w-md sm:rounded-2xl rounded-t-3xl overflow-hidden shadow-2xl border border-gray-700 max-h-[90vh] flex flex-col">
        {/* 헤더 */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-yellow-300" />
            <h2 className="text-xl font-bold text-white">
              {editingTask ? '퀘스트 수정' : '새 퀘스트'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose || onCancel}
            className="text-white/80 hover:text-white transition-colors p-1"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* 폼 */}
        <form onSubmit={handleSubmit} className="p-5 overflow-y-auto flex-1">
          <div className="space-y-4">
            {/* 제목 */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-300 mb-2">
                퀘스트 이름 *
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                placeholder="무엇을 완료하시겠습니까?"
                required
              />
            </div>

            {/* 설명 */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">
                상세 설명
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                placeholder="추가 정보를 입력하세요"
                rows={3}
              />
            </div>

            {/* 우선순위 */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                난이도 / 보상 *
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPriority('low')}
                  className={`p-3 rounded-xl border-2 transition-all ${
                    priority === 'low'
                      ? 'bg-green-500/20 border-green-400 text-green-300'
                      : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-lg mb-1">✨</div>
                    <div className="text-xs font-medium">쉬움</div>
                    <div className="text-xs text-yellow-400 font-bold">+15 XP</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPriority('medium')}
                  className={`p-3 rounded-xl border-2 transition-all ${
                    priority === 'medium'
                      ? 'bg-yellow-500/20 border-yellow-400 text-yellow-300'
                      : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-lg mb-1">⚡</div>
                    <div className="text-xs font-medium">보통</div>
                    <div className="text-xs text-yellow-400 font-bold">+30 XP</div>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPriority('high')}
                  className={`p-3 rounded-xl border-2 transition-all ${
                    priority === 'high'
                      ? 'bg-red-500/20 border-red-400 text-red-300'
                      : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-lg mb-1">🔥</div>
                    <div className="text-xs font-medium">어려움</div>
                    <div className="text-xs text-yellow-400 font-bold">+50 XP</div>
                  </div>
                </button>
              </div>
            </div>

            {/* 마감일 */}
            <div>
              <label htmlFor="dueDate" className="block text-sm font-medium text-gray-300 mb-2">
                마감일 *
              </label>
              <input
                type="date"
                id="dueDate"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* 제출 버튼 */}
          <button
            type="submit"
            className="w-full mt-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 px-4 rounded-xl font-bold text-lg hover:from-purple-700 hover:to-indigo-700 flex items-center justify-center gap-2 transition-all active:scale-95 shadow-lg"
          >
            <Plus className="w-6 h-6" />
            {editingTask ? '퀘스트 수정' : '퀘스트 시작'}
          </button>
        </form>
      </div>
    </div>
  );
}
