package com.example.android_todo_app;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.UUID;

public class TodoItem {
    private String id;
    private String title;
    private boolean completed;
    private Date createdAt;

    public TodoItem(String title) {
        this.id = UUID.randomUUID().toString();
        this.title = title;
        this.completed = false;
        this.createdAt = new Date();
    }

    public String getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }

    public Date getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(Date createdAt) {
        this.createdAt = createdAt;
    }

    public String getFormattedDate() {
        SimpleDateFormat sdf;
        Date now = new Date();
        long diffInMillis = now.getTime() - createdAt.getTime();
        long diffInHours = diffInMillis / (60 * 60 * 1000);
        
        if (diffInHours < 24) {
            // If less than 24 hours, show "X hours ago"
            return diffInHours + "h ago";
        } else {
            // Otherwise show the date in dd/MM/yyyy format
            sdf = new SimpleDateFormat("dd/MM/yyyy", Locale.getDefault());
            return sdf.format(createdAt);
        }
    }
} 