package com.example.android_todo_app;

import android.content.Context;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.CheckBox;
import android.widget.ImageButton;
import android.widget.TextView;

import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;

import java.util.ArrayList;
import java.util.List;

public class TodoAdapter extends RecyclerView.Adapter<TodoAdapter.TodoViewHolder> {

    private List<TodoItem> todoItems;
    private List<TodoItem> filteredItems;
    private Context context;
    private OnTodoItemClickListener listener;
    private String currentFilter = "All";

    public interface OnTodoItemClickListener {
        void onItemClick(TodoItem todoItem);
        void onDeleteClick(TodoItem todoItem);
        void onCheckboxClick(TodoItem todoItem, boolean isChecked);
    }

    public TodoAdapter(Context context, OnTodoItemClickListener listener) {
        this.context = context;
        this.listener = listener;
        this.todoItems = new ArrayList<>();
        this.filteredItems = new ArrayList<>();
    }

    public void setTodoItems(List<TodoItem> todoItems) {
        this.todoItems = todoItems;
        applyFilter(currentFilter);
    }

    public void applyFilter(String filter) {
        currentFilter = filter;
        filteredItems.clear();

        switch (filter) {
            case "Active":
                for (TodoItem item : todoItems) {
                    if (!item.isCompleted()) {
                        filteredItems.add(item);
                    }
                }
                break;
            case "Done":
                for (TodoItem item : todoItems) {
                    if (item.isCompleted()) {
                        filteredItems.add(item);
                    }
                }
                break;
            case "All":
            default:
                filteredItems.addAll(todoItems);
                break;
        }
        notifyDataSetChanged();
    }

    @NonNull
    @Override
    public TodoViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(context).inflate(R.layout.item_todo, parent, false);
        return new TodoViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull TodoViewHolder holder, int position) {
        TodoItem todoItem = filteredItems.get(position);
        holder.bind(todoItem);
    }

    @Override
    public int getItemCount() {
        return filteredItems.size();
    }

    public int getTotalCount() {
        return todoItems.size();
    }

    public int getActiveCount() {
        int count = 0;
        for (TodoItem item : todoItems) {
            if (!item.isCompleted()) {
                count++;
            }
        }
        return count;
    }

    public int getCompletedCount() {
        int count = 0;
        for (TodoItem item : todoItems) {
            if (item.isCompleted()) {
                count++;
            }
        }
        return count;
    }

    class TodoViewHolder extends RecyclerView.ViewHolder {
        private CheckBox checkBox;
        private TextView titleTextView;
        private TextView dateTextView;
        private ImageButton deleteButton;

        public TodoViewHolder(@NonNull View itemView) {
            super(itemView);
            checkBox = itemView.findViewById(R.id.checkbox_todo);
            titleTextView = itemView.findViewById(R.id.text_todo_title);
            dateTextView = itemView.findViewById(R.id.text_todo_date);
            deleteButton = itemView.findViewById(R.id.button_delete);

            itemView.setOnClickListener(v -> {
                int position = getAdapterPosition();
                if (position != RecyclerView.NO_POSITION && listener != null) {
                    listener.onItemClick(filteredItems.get(position));
                }
            });

            deleteButton.setOnClickListener(v -> {
                int position = getAdapterPosition();
                if (position != RecyclerView.NO_POSITION && listener != null) {
                    listener.onDeleteClick(filteredItems.get(position));
                }
            });

            checkBox.setOnClickListener(v -> {
                int position = getAdapterPosition();
                if (position != RecyclerView.NO_POSITION && listener != null) {
                    boolean isChecked = checkBox.isChecked();
                    listener.onCheckboxClick(filteredItems.get(position), isChecked);
                }
            });
        }

        public void bind(TodoItem todoItem) {
            titleTextView.setText(todoItem.getTitle());
            dateTextView.setText(todoItem.getFormattedDate());
            checkBox.setChecked(todoItem.isCompleted());

            // Apply different styling for completed items
            if (todoItem.isCompleted()) {
                checkBox.setButtonDrawable(R.drawable.ic_checkbox_checked);
            } else {
                checkBox.setButtonDrawable(R.drawable.ic_checkbox_unchecked);
            }
        }
    }
} 