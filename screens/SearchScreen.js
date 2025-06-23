import { useSQLiteContext } from "expo-sqlite";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const SearchScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const db = useSQLiteContext();

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      const results = await db.getAllAsync(
        `SELECT * FROM todos WHERE title LIKE ? OR description LIKE ?`,
        [`%${searchQuery}%`, `%${searchQuery}%`]
      );
      setSearchResults(results);
    } catch (error) {
      console.log("Error searching todos", error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      const statement = await db.prepareAsync(`DELETE FROM todos WHERE id = ?`);
      await statement.executeAsync([id]);
      console.log("Todo deleted successfully");
      // Refresh search results after deletion
      handleSearch();
    } catch (error) {
      console.log("Error deleting todo", error);
    }
  };

  const renderTodoItem = ({ item }) => (
    <TouchableOpacity
      style={styles.todoItem}
      onPress={() => navigation.navigate("Detail", { todo: item })}
    >
      <View style={styles.todoContent}>
        <Text style={styles.todoTitle}>{item.title}</Text>
        <Text style={styles.todoDescription} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => deleteTodo(item.id)}
      >
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search todos..."
          onSubmitEditing={handleSearch}
        />
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Search</Text>
        </TouchableOpacity>
      </View>
      
      {searchResults.length > 0 ? (
        <FlatList
          data={searchResults}
          renderItem={renderTodoItem}
          keyExtractor={(item) => item.id.toString()}
          style={styles.resultsList}
        />
      ) : searchQuery.trim() ? (
        <View style={styles.noResultsContainer}>
          <Text style={styles.noResultsText}>No todos found for "{searchQuery}"</Text>
        </View>
      ) : (
        <View style={styles.noResultsContainer}>
          <Text style={styles.noResultsText}>Enter a search term to find todos</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  searchContainer: {
    flexDirection: "row",
    marginBottom: 16,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 8,
  },
  searchButton: {
    backgroundColor: "blue",
    padding: 8,
    borderRadius: 4,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  searchButtonText: {
    color: "white",
    fontWeight: "bold",
  },
  resultsList: {
    flex: 1,
  },
  todoItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    padding: 12,
    backgroundColor: "#f5f5f5",
    borderRadius: 4,
  },
  todoContent: {
    flex: 1,
    marginRight: 12,
  },
  todoTitle: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 4,
  },
  todoDescription: {
    fontSize: 14,
    color: "#666",
  },
  deleteButton: {
    backgroundColor: "red",
    padding: 8,
    borderRadius: 4,
  },
  deleteButtonText: {
    color: "white",
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  noResultsText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
});

export default SearchScreen; 