import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  change: number;
  icon: LucideIcon;
  color: 'green' | 'blue' | 'purple' | 'orange' | 'red';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon: Icon, color }) => {
  const colorClasses = {
    green: 'text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-400',
    blue: 'text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-400',
    purple: 'text-purple-600 bg-purple-100 dark:bg-purple-900 dark:text-purple-400',
    orange: 'text-orange-600 bg-orange-100 dark:bg-orange-900 dark:text-orange-400',
    red: 'text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-400',
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-soft p-6">
      <div className="flex items-center">
        <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
            {title}
          </p>
          <p className="text-2xl font-semibold text-gray-900 dark:text-white">
            {value}
          </p>
          {change !== 0 && (
            <p className={`text-sm ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change > 0 ? '+' : ''}{change}%
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard; 