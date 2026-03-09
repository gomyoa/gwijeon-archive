import { Trophy, Zap, Flame, Star } from 'lucide-react';
import { PlayerStats as PlayerStatsType } from '../types/task';

interface PlayerStatsProps {
  stats: PlayerStatsType;
}

export function PlayerStats({ stats }: PlayerStatsProps) {
  const xpPercentage = (stats.xp / stats.xpToNextLevel) * 100;

  return (
    <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-2xl p-5 mb-4 shadow-xl">
      {/* 레벨 & XP */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="bg-yellow-400 rounded-full w-14 h-14 flex items-center justify-center shadow-lg">
            <Star className="w-8 h-8 text-purple-900" fill="currentColor" />
          </div>
          <div>
            <div className="text-yellow-300 text-sm font-medium">레벨</div>
            <div className="text-white text-2xl font-bold">{stats.level}</div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-purple-200 text-sm">총 완료</div>
          <div className="text-white text-xl font-bold">{stats.tasksCompleted}</div>
        </div>
      </div>

      {/* XP 바 */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-purple-200">XP</span>
          <span className="text-white font-medium">
            {stats.xp} / {stats.xpToNextLevel}
          </span>
        </div>
        <div className="bg-purple-900/50 rounded-full h-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-yellow-400 to-yellow-300 h-full transition-all duration-500 ease-out shadow-lg"
            style={{ width: `${xpPercentage}%` }}
          />
        </div>
      </div>

      {/* 통계 */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 flex items-center gap-2">
          <div className="bg-orange-500 rounded-lg p-2">
            <Flame className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-purple-200 text-xs">연속 달성</div>
            <div className="text-white font-bold">{stats.currentStreak}일</div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 flex items-center gap-2">
          <div className="bg-blue-500 rounded-lg p-2">
            <Trophy className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-purple-200 text-xs">최고 기록</div>
            <div className="text-white font-bold">{stats.longestStreak}일</div>
          </div>
        </div>
      </div>
    </div>
  );
}
