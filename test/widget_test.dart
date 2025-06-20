// This is a basic Flutter widget test.
//
// To perform an interaction with a widget in your test, use the WidgetTester
// utility in the flutter_test package. For example, you can send tap and scroll
// gestures. You can also use WidgetTester to find child widgets in the widget
// tree, read text, and verify that the values of widget properties are correct.

import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:flutter_todo_app/main.dart';

void main() {
  testWidgets('Todo app loads correctly', (WidgetTester tester) async {
    // Build our app and trigger a frame.
    await tester.pumpWidget(const TodoApp());

    // Verify that the app title is present.
    expect(find.text('Todo List'), findsOneWidget);
    
    // Verify that the add todo text field is present.
    expect(find.byType(TextField), findsOneWidget);
    
    // Verify that the Add button is present.
    expect(find.text('Add'), findsOneWidget);
    
    // Verify that the filter chips are present.
    expect(find.text('All'), findsOneWidget);
    expect(find.text('Active'), findsOneWidget);
    expect(find.text('Done'), findsOneWidget);
  });

  testWidgets('Add todo functionality works', (WidgetTester tester) async {
    // Build our app and trigger a frame.
    await tester.pumpWidget(const TodoApp());
    
    // Wait for the app to load (since it loads todos from SharedPreferences)
    await tester.pumpAndSettle();

    // Enter a todo item
    await tester.enterText(find.byType(TextField), 'Test Todo Item');
    
    // Tap the Add button
    await tester.tap(find.text('Add'));
    await tester.pumpAndSettle();

    // Verify that the todo item was added
    expect(find.text('Test Todo Item'), findsOneWidget);
    
    // Verify that the items left counter is updated
    expect(find.text('1 item left'), findsOneWidget);
  });
}
