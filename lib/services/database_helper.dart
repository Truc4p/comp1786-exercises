import 'package:sqflite/sqflite.dart';
import 'package:path/path.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'dart:convert';
import '../models/todo.dart';

class DatabaseHelper {
  static final DatabaseHelper _instance = DatabaseHelper._internal();
  static Database? _database;

  DatabaseHelper._internal();

  factory DatabaseHelper() => _instance;

  Future<Database> get database async {
    _database ??= await _initDatabase();
    return _database!;
  }

  Future<Database> _initDatabase() async {
    final databasePath = await getDatabasesPath();
    final path = join(databasePath, 'todos.db');

    return await openDatabase(
      path,
      version: 1,
      onCreate: _onCreate,
    );
  }

  Future<void> _onCreate(Database db, int version) async {
    await db.execute('''
      CREATE TABLE todos (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        isCompleted INTEGER NOT NULL DEFAULT 0,
        createdAt TEXT NOT NULL
      )
    ''');
  }

  Future<List<Todo>> getAllTodos() async {
    final db = await database;
    final result = await db.query(
      'todos',
      orderBy: 'createdAt DESC',
    );

    return result.map((json) => Todo.fromJson({
      'id': json['id'],
      'title': json['title'],
      'isCompleted': json['isCompleted'] == 1,
      'createdAt': json['createdAt'],
    })).toList();
  }

  Future<int> insertTodo(Todo todo) async {
    final db = await database;
    return await db.insert(
      'todos',
      {
        'id': todo.id,
        'title': todo.title,
        'isCompleted': todo.isCompleted ? 1 : 0,
        'createdAt': todo.createdAt.toIso8601String(),
      },
      conflictAlgorithm: ConflictAlgorithm.replace,
    );
  }

  Future<int> updateTodo(Todo todo) async {
    final db = await database;
    return await db.update(
      'todos',
      {
        'title': todo.title,
        'isCompleted': todo.isCompleted ? 1 : 0,
        'createdAt': todo.createdAt.toIso8601String(),
      },
      where: 'id = ?',
      whereArgs: [todo.id],
    );
  }

  Future<int> deleteTodo(String id) async {
    final db = await database;
    return await db.delete(
      'todos',
      where: 'id = ?',
      whereArgs: [id],
    );
  }

  Future<int> deleteCompletedTodos() async {
    final db = await database;
    return await db.delete(
      'todos',
      where: 'isCompleted = ?',
      whereArgs: [1],
    );
  }

  Future<void> migrateFromSharedPreferences() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final todosJson = prefs.getStringList('todos');
      
      if (todosJson != null && todosJson.isNotEmpty) {
        final todos = todosJson.map((todoString) {
          final todoMap = json.decode(todoString);
          return Todo.fromJson(todoMap);
        }).toList();
        
        // Insert all todos into SQLite
        for (final todo in todos) {
          await insertTodo(todo);
        }
        
        // Clear the SharedPreferences data after successful migration
        await prefs.remove('todos');
      }
    } catch (e) {
      // Migration failed, but app should continue to work
    }
  }

  Future<void> close() async {
    final db = await database;
    await db.close();
  }
} 