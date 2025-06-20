import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete }) => {
  return (
    <View style={styles.container}>
      <View style={[styles.card, todo.completed && styles.cardCompleted]}>
        <TouchableOpacity
          style={styles.todoContainer}
          onPress={() => onToggle(todo.id)}
          activeOpacity={0.7}
        >
          <View style={styles.checkbox}>
            {todo.completed ? (
              <LinearGradient
                colors={['#4facfe', '#00f2fe']}
                style={styles.checkboxChecked}
              >
                <Text style={styles.checkmark}>✓</Text>
              </LinearGradient>
            ) : (
              <View style={styles.checkboxUnchecked} />
            )}
          </View>
          <View style={styles.textContainer}>
            <Text 
              style={[styles.text, todo.completed && styles.textCompleted]}
              numberOfLines={2}
              ellipsizeMode="tail"
            >
              {todo.text}
            </Text>
            <Text style={styles.dateText}>
              {todo.createdAt.toLocaleDateString()}
            </Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => onDelete(todo.id)}
          activeOpacity={0.8}
          style={styles.deleteButtonContainer}
        >
          <LinearGradient
            colors={['#ff6b6b', '#ee5a52']}
            style={styles.deleteButton}
          >
            <Text style={styles.deleteButtonText}>×</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginVertical: 8,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    shadowColor: 'rgba(0, 0, 0, 0.3)',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
    minHeight: 80,
  },
  cardCompleted: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  todoContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    minHeight: 80,
  },
  checkbox: {
    marginRight: 16,
  },
  checkboxChecked: {
    width: 32,
    height: 32,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4facfe',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  checkboxUnchecked: {
    width: 32,
    height: 32,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    backgroundColor: 'transparent',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
  textContainer: {
    flex: 1,
    paddingRight: 10,
  },
  text: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '500',
    lineHeight: 22,
    marginBottom: 4,
    flexWrap: 'wrap',
  },
  textCompleted: {
    textDecorationLine: 'line-through',
    color: 'rgba(255, 255, 255, 0.5)',
    fontWeight: '400',
  },
  dateText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    fontWeight: '400',
  },
  deleteButtonContainer: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  deleteButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#ff6b6b',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },
  deleteButtonText: {
    color: '#ffffff',
    fontSize: 24,
    fontWeight: '300',
    lineHeight: 24,
  },
});

export default TodoItem; 