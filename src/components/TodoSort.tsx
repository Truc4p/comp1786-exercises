"use client";

import React from 'react';

export type SortType = 'newest' | 'oldest' | 'alphabetical';

interface TodoSortProps {
  currentSort: SortType;
  onSortChange: (sort: SortType) => void;
}

const TodoSort: React.FC<TodoSortProps> = ({ currentSort, onSortChange }) => {
  return (
    <div className="flex items-center mt-2 sm:mt-0">
      <span className="mr-2 text-xs sm:text-sm text-gray-600">Sort:</span>
      <select
        value={currentSort}
        onChange={(e) => onSortChange(e.target.value as SortType)}
        className="p-1 text-xs sm:text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="alphabetical">A-Z</option>
      </select>
    </div>
  );
};

export default TodoSort; 