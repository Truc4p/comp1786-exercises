import { StatusBar } from 'expo-status-bar';
import TodoApp from './src/components/TodoApp';

export default function App() {
  return (
    <>
      <TodoApp />
      <StatusBar style="auto" />
    </>
  );
}
