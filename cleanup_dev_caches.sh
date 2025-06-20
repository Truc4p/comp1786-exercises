#!/bin/bash

echo "🧹 Development Cache Cleanup Script"
echo "==================================="

# Function to show size before deletion
show_size() {
    if [ -d "$1" ]; then
        size=$(du -sh "$1" 2>/dev/null | cut -f1)
        echo "📁 $2: $size"
    else
        echo "📁 $2: Not found"
    fi
}

# Function to safely delete directory contents
safe_delete() {
    if [ -d "$1" ]; then
        echo "🗑️  Cleaning $2..."
        rm -rf "$1"/*
        echo "✅ $2 cleaned"
    else
        echo "⚠️  $2 not found, skipping"
    fi
}

echo ""
echo "📊 Current Cache Sizes:"
show_size "~/.gradle/caches" "Gradle Caches"
show_size "~/Library/Developer/Xcode/DerivedData" "Xcode DerivedData"
show_size "~/Library/Caches/com.apple.dt.Xcode" "Xcode Caches"
show_size "~/.pub-cache" "Dart Pub Cache"
show_size "~/.android/build-cache" "Android Build Cache"

echo ""
read -p "🤔 Do you want to proceed with cleanup? (y/N): " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    echo "🚀 Starting cleanup..."
    
    # Clean Gradle caches
    safe_delete ~/.gradle/caches "Gradle Caches"
    
    # Clean Xcode DerivedData
    safe_delete ~/Library/Developer/Xcode/DerivedData "Xcode DerivedData"
    
    # Clean Xcode Caches
    safe_delete ~/Library/Caches/com.apple.dt.Xcode "Xcode Caches"
    
    # Clean Android build cache
    safe_delete ~/.android/build-cache "Android Build Cache"
    
    # Repair Dart pub cache (safer than deleting)
    echo "🔧 Repairing Dart pub cache..."
    dart pub cache repair 2>/dev/null || echo "⚠️  Dart not found or pub cache repair failed"
    
    # Clean Flutter project caches
    echo "🧹 Cleaning Flutter project caches..."
    flutter clean
    
    echo ""
    echo "✨ Cleanup completed!"
    echo "💾 You should have freed up several GB of disk space."
    echo ""
    echo "📝 Next steps:"
    echo "1. Run 'flutter pub get' in your projects"
    echo "2. First builds will be slower as caches rebuild"
    echo "3. Subsequent builds should be faster"
    
else
    echo "❌ Cleanup cancelled"
fi

echo ""
echo "�� Script finished" 