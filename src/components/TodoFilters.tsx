"use client";

import React from 'react';

export type FilterType = 'all' | 'active' | 'completed' | 'clear';

interface TodoFiltersProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
}

const TodoFilters: React.FC<TodoFiltersProps> = ({
  currentFilter,
  onFilterChange,
  activeCount,
  completedCount
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-4 pt-4 border-t border-gray-200">
      <div className="mb-2 sm:mb-0 text-sm text-gray-600">
        <span className="font-medium">{activeCount}</span> item{activeCount !== 1 ? 's' : ''} left
      </div>
      
      <div className="flex space-x-2">
        <button
          onClick={() => onFilterChange('all')}
          className={`px-3 py-1 text-sm rounded ${
            currentFilter === 'all' 
              ? 'bg-blue-500 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          All
        </button>
        <button
          onClick={() => onFilterChange('active')}
          className={`px-3 py-1 text-sm rounded ${
            currentFilter === 'active' 
              ? 'bg-blue-500 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Active
        </button>
        <button
          onClick={() => onFilterChange('completed')}
          className={`px-3 py-1 text-sm rounded ${
            currentFilter === 'completed' 
              ? 'bg-blue-500 text-white' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Completed
        </button>
      </div>
      
      {completedCount > 0 && (
        <button
          onClick={() => onFilterChange('clear')}
          className="mt-2 sm:mt-0 px-3 py-1 text-sm text-red-600 hover:text-red-800"
        >
          Clear completed
        </button>
      )}
    </div>
  );
};

export default TodoFilters; 