import AsyncStorage from '@react-native-async-storage/async-storage';
import { Todo } from '../types';

const TODOS_KEY = 'todos';

export const loadTodos = async (): Promise<Todo[]> => {
  try {
    const savedTodos = await AsyncStorage.getItem(TODOS_KEY);
    if (savedTodos) {
      const parsedTodos = JSON.parse(savedTodos);
      // Convert string dates back to Date objects
      return parsedTodos.map((todo: any) => ({
        ...todo,
        createdAt: new Date(todo.createdAt)
      }));
    }
    return [];
  } catch (error) {
    console.error('Failed to load todos from AsyncStorage:', error);
    return [];
  }
};

export const saveTodos = async (todos: Todo[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(TODOS_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Failed to save todos to AsyncStorage:', error);
  }
}; 