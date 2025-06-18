"use client";

import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import TodoForm from './TodoForm';
import TodoList from './TodoList';
import TodoFilters, { FilterType } from './TodoFilters';
import TodoSort, { SortType } from './TodoSort';
import { Todo } from '@/types';

const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [sort, setSort] = useState<SortType>('newest');

  // Load todos from localStorage on component mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      try {
        const parsedTodos = JSON.parse(savedTodos);
        // Convert string dates back to Date objects
        const todosWithDates = parsedTodos.map((todo: any) => ({
          ...todo,
          createdAt: new Date(todo.createdAt)
        }));
        setTodos(todosWithDates);
      } catch (error) {
        console.error('Failed to parse todos from localStorage:', error);
      }
    }
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: uuidv4(),
      text,
      completed: false,
      createdAt: new Date()
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleFilterChange = (newFilter: FilterType) => {
    if (newFilter === 'clear') {
      setTodos(todos.filter(todo => !todo.completed));
      setFilter('all');
    } else {
      setFilter(newFilter);
    }
  };

  // Filter todos based on current filter
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true; // 'all' filter
  });

  // Sort filtered todos based on current sort
  const sortedTodos = [...filteredTodos].sort((a, b) => {
    if (sort === 'newest') {
      return b.createdAt.getTime() - a.createdAt.getTime();
    } else if (sort === 'oldest') {
      return a.createdAt.getTime() - b.createdAt.getTime();
    } else {
      // alphabetical
      return a.text.localeCompare(b.text);
    }
  });

  const activeCount = todos.filter(todo => !todo.completed).length;
  const completedCount = todos.filter(todo => todo.completed).length;

  return (
    <div className="max-w-lg p-6 mx-auto mt-10 bg-gray-100 rounded-lg shadow-md">
      <h1 className="mb-6 text-3xl font-bold text-center text-gray-800">Todo List</h1>
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
        <TodoForm onAdd={addTodo} />
        <TodoSort currentSort={sort} onSortChange={setSort} />
      </div>
      <TodoList todos={sortedTodos} onToggle={toggleTodo} onDelete={deleteTodo} />
      <TodoFilters 
        currentFilter={filter}
        onFilterChange={handleFilterChange}
        activeCount={activeCount}
        completedCount={completedCount}
      />
    </div>
  );
};

export default TodoApp; 