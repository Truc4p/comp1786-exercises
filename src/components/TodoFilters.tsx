import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FilterType } from '../types';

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
  const FilterButton = ({ filter, label, icon }: { filter: FilterType; label: string; icon: string }) => (
    <TouchableOpacity
      onPress={() => onFilterChange(filter)}
      activeOpacity={0.7}
    >
      {currentFilter === filter ? (
        <LinearGradient
          colors={['#4facfe', '#00f2fe']}
          style={styles.filterButtonActive}
        >
          <Text style={styles.filterButtonTextActive}>
            {icon} {label}
          </Text>
        </LinearGradient>
      ) : (
        <View style={styles.filterButton}>
          <Text style={styles.filterButtonText}>
            {icon} {label}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.filterButtons}>
          <FilterButton filter="all" label="All" icon="📋" />
          <FilterButton filter="active" label="Active" icon="⚡" />
          <FilterButton filter="completed" label="Done" icon="✅" />
        </View>
        
        {completedCount > 0 && (
          <TouchableOpacity
            style={styles.clearButtonContainer}
            onPress={() => onFilterChange('clear')}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#ff6b6b', '#ee5a52']}
              style={styles.clearButton}
            >
              <Text style={styles.clearButtonText}>
                🧹 Clear {completedCount} completed
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 5,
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
  },
  filterButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
    minWidth: 70,
    alignItems: 'center',
  },
  filterButtonActive: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
    minWidth: 70,
    alignItems: 'center',
    shadowColor: '#4facfe',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  filterButtonText: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    fontWeight: '600',
    textAlign: 'center',
  },
  filterButtonTextActive: {
    fontSize: 13,
    color: '#ffffff',
    fontWeight: '700',
    textAlign: 'center',
  },
  clearButtonContainer: {
    alignItems: 'center',
  },
  clearButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
    shadowColor: '#ff6b6b',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  clearButtonText: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default TodoFilters; 