package com.example.android_todo_app;

import android.os.Bundle;
import android.view.KeyEvent;
import android.view.View;
import android.view.inputmethod.EditorInfo;
import android.widget.Button;
import android.widget.EditText;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;

public class MainActivity extends AppCompatActivity implements TodoAdapter.OnTodoItemClickListener {

    private EditText editNewTask;
    private Button btnFilterAll, btnFilterActive, btnFilterDone, btnFilterNewest;
    private Button btnClearCompleted;
    private TextView textTotalCount, textActiveCount, textDoneCount;
    private TextView textTasksRemaining, textCompleted;
    private RecyclerView recyclerTodos;

    private TodoAdapter todoAdapter;
    private List<TodoItem> todoItems;
    private String currentFilter = "All";

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        // Initialize UI components
        initializeViews();
        
        // Setup RecyclerView
        setupRecyclerView();
        
        // Load initial sample data
        loadSampleData();
        
        // Setup listeners
        setupListeners();
        
        // Update counters
        updateCounters();
    }

    private void initializeViews() {
        editNewTask = findViewById(R.id.edit_new_task);
        
        btnFilterAll = findViewById(R.id.button_filter_all);
        btnFilterActive = findViewById(R.id.button_filter_active);
        btnFilterDone = findViewById(R.id.button_filter_done);
        btnFilterNewest = findViewById(R.id.button_filter_newest);
        
        btnClearCompleted = findViewById(R.id.button_clear_completed);
        
        textTotalCount = findViewById(R.id.text_total_count);
        textActiveCount = findViewById(R.id.text_active_count);
        textDoneCount = findViewById(R.id.text_done_count);
        
        textTasksRemaining = findViewById(R.id.text_tasks_remaining);
        textCompleted = findViewById(R.id.text_completed);
        
        recyclerTodos = findViewById(R.id.recycler_todos);
    }

    private void setupRecyclerView() {
        todoItems = new ArrayList<>();
        todoAdapter = new TodoAdapter(this, this);
        recyclerTodos.setLayoutManager(new LinearLayoutManager(this));
        recyclerTodos.setAdapter(todoAdapter);
    }

    private void loadSampleData() {
        // Start with an empty todo list
        todoAdapter.setTodoItems(todoItems);
    }

    private void setupListeners() {
        // Add new task on FAB click
        findViewById(R.id.button_add_task).setOnClickListener(v -> addNewTask());
        
        // Add new task on keyboard done button
        editNewTask.setOnEditorActionListener((v, actionId, event) -> {
            if (actionId == EditorInfo.IME_ACTION_DONE || 
                    (event != null && event.getKeyCode() == KeyEvent.KEYCODE_ENTER)) {
                addNewTask();
                return true;
            }
            return false;
        });
        
        // Filter buttons
        btnFilterAll.setOnClickListener(v -> applyFilter("All"));
        btnFilterActive.setOnClickListener(v -> applyFilter("Active"));
        btnFilterDone.setOnClickListener(v -> applyFilter("Done"));
        btnFilterNewest.setOnClickListener(v -> applyFilter("Newest"));
        
        // Clear completed button
        btnClearCompleted.setOnClickListener(v -> clearCompletedTasks());
    }

    private void addNewTask() {
        String taskTitle = editNewTask.getText().toString().trim();
        if (!taskTitle.isEmpty()) {
            TodoItem newItem = new TodoItem(taskTitle);
            todoItems.add(0, newItem); // Add to the beginning of the list
            todoAdapter.setTodoItems(todoItems);
            editNewTask.setText("");
            updateCounters();
        } else {
            Toast.makeText(this, "Please enter a task", Toast.LENGTH_SHORT).show();
        }
    }

    private void applyFilter(String filter) {
        currentFilter = filter;
        
        // Update button styles
        updateFilterButtonStyles(filter);
        
        // If newest filter, sort by date first
        if (filter.equals("Newest")) {
            Collections.sort(todoItems, (item1, item2) -> 
                    item2.getCreatedAt().compareTo(item1.getCreatedAt()));
            todoAdapter.setTodoItems(todoItems);
        } else {
            todoAdapter.applyFilter(filter);
        }
    }

    private void updateFilterButtonStyles(String filter) {
        btnFilterAll.setBackground(getDrawable(filter.equals("All") ? 
                R.drawable.filter_button_selected : R.drawable.filter_button_unselected));
        btnFilterAll.setTextColor(getColor(filter.equals("All") ? 
                R.color.white : R.color.dark_gray));
        
        btnFilterActive.setBackground(getDrawable(filter.equals("Active") ? 
                R.drawable.filter_button_selected : R.drawable.filter_button_unselected));
        btnFilterActive.setTextColor(getColor(filter.equals("Active") ? 
                R.color.white : R.color.dark_gray));
        
        btnFilterDone.setBackground(getDrawable(filter.equals("Done") ? 
                R.drawable.filter_button_selected : R.drawable.filter_button_unselected));
        btnFilterDone.setTextColor(getColor(filter.equals("Done") ? 
                R.color.white : R.color.dark_gray));
        
        btnFilterNewest.setBackground(getDrawable(filter.equals("Newest") ? 
                R.drawable.filter_button_selected : R.drawable.filter_button_unselected));
        btnFilterNewest.setTextColor(getColor(filter.equals("Newest") ? 
                R.color.white : R.color.dark_gray));
    }

    private void clearCompletedTasks() {
        List<TodoItem> activeTasks = new ArrayList<>();
        for (TodoItem item : todoItems) {
            if (!item.isCompleted()) {
                activeTasks.add(item);
            }
        }
        todoItems = activeTasks;
        todoAdapter.setTodoItems(todoItems);
        updateCounters();
    }

    private void updateCounters() {
        int totalCount = todoItems.size();
        int activeCount = 0;
        int completedCount = 0;
        
        for (TodoItem item : todoItems) {
            if (item.isCompleted()) {
                completedCount++;
            } else {
                activeCount++;
            }
        }
        
        textTotalCount.setText(String.valueOf(totalCount));
        textActiveCount.setText(String.valueOf(activeCount));
        textDoneCount.setText(String.valueOf(completedCount));
        
        textTasksRemaining.setText(activeCount + " " + getString(R.string.tasks_remaining));
        textCompleted.setText(completedCount + " " + getString(R.string.completed));
    }

    @Override
    public void onItemClick(TodoItem todoItem) {
        // Toggle completion status
        todoItem.setCompleted(!todoItem.isCompleted());
        todoAdapter.notifyDataSetChanged();
        updateCounters();
    }

    @Override
    public void onDeleteClick(TodoItem todoItem) {
        todoItems.remove(todoItem);
        todoAdapter.setTodoItems(todoItems);
        updateCounters();
    }

    @Override
    public void onCheckboxClick(TodoItem todoItem, boolean isChecked) {
        todoItem.setCompleted(isChecked);
        todoAdapter.notifyDataSetChanged();
        updateCounters();
    }
}