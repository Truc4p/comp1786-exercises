import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { SortType } from '../types';

interface TodoSortProps {
  currentSort: SortType;
  onSortChange: (sort: SortType) => void;
}

const TodoSort: React.FC<TodoSortProps> = ({ currentSort, onSortChange }) => {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.label}>⚡ Sort</Text>
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={currentSort}
            onValueChange={(value) => onSortChange(value as SortType)}
            style={styles.picker}
            dropdownIconColor="rgba(255, 255, 255, 0.8)"
          >
            <Picker.Item label="Newest first" value="newest" color="#333333" />
            <Picker.Item label="Oldest first" value="oldest" color="#333333" />
            <Picker.Item label="Alphabetical A-Z" value="alphabetical" color="#333333" />
          </Picker>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    paddingVertical: 5,
    paddingHorizontal: 20,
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
    minHeight: 68,
  },
  label: {
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '600',
    marginRight: 16,
    minWidth: 60,
  },
  pickerContainer: {
    flex: 1,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    overflow: 'hidden',
    height: 60,
  },
  picker: {
    height: 60,
    color: '#ffffff',
    fontSize: 16,
  },
});

export default TodoSort; 