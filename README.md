# Flutter Todo List App 📱

A beautiful, cross-platform Todo List application built with Flutter that runs on Android, iOS, Web, and Desktop.

## ✨ Features

### Core Functionality
- ✅ **Add Tasks** - Create new todo items with ease
- ✅ **Mark Complete** - Toggle tasks between completed and active states
- ✅ **Delete Tasks** - Remove tasks you no longer need
- ✅ **Persistent Storage** - Your todos are saved locally and persist between app sessions

### Advanced Features
- 🔍 **Smart Filtering** - View All, Active, or Completed tasks
- 📊 **Flexible Sorting** - Sort by Newest, Oldest, or Alphabetical order
- 🧹 **Bulk Actions** - Clear all completed tasks at once
- 📱 **Responsive Design** - Works beautifully on all screen sizes
- 🎨 **Material Design 3** - Modern, clean interface following Google's design principles

## 🚀 Getting Started

### Prerequisites
- Flutter SDK (3.32.4 or later)
- Dart SDK (3.8.1 or later)
- Android Studio / Xcode (for mobile development)
- Chrome browser (for web development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd flutter_todo_app
   ```

2. **Install dependencies**
   ```bash
   flutter pub get
   ```

3. **Run the app**
   
   **On Chrome (Web):**
   ```bash
   flutter run -d chrome
   ```
   
   **On Android Emulator:**
   ```bash
   flutter run -d emulator-5554
   ```
   
   **On iOS Simulator:**
   ```bash
   flutter run -d ios
   ```

## 📱 Platform Support

| Platform | Status | Notes |
|----------|--------|-------|
| 🤖 Android | ✅ Full Support | API 21+ |
| 🍎 iOS | ✅ Full Support | iOS 12+ |
| 🌐 Web | ✅ Full Support | All modern browsers |
| 💻 macOS | ✅ Full Support | macOS 10.14+ |
| 🖥️ Windows | ✅ Full Support | Windows 10+ |
| 🐧 Linux | ✅ Full Support | Ubuntu 18.04+ |

## 🏗️ Architecture

### Project Structure
```
lib/
├── main.dart              # App entry point
├── models/
│   └── todo.dart          # Todo data model
└── screens/
    └── todo_home_page.dart # Main todo interface
```

### Key Technologies
- **Flutter Framework** - Cross-platform UI toolkit
- **Material Design 3** - Modern design system
- **SharedPreferences** - Local data persistence
- **Dart Language** - Programming language

## 📸 Screenshots

### Mobile View (Android/iOS)
- Clean, touch-friendly interface
- Material Design components
- Optimized for thumb navigation

### Web View (Chrome/Safari/Firefox)
- Responsive layout
- Desktop-optimized interactions
- Full keyboard support

### Desktop View (macOS/Windows/Linux)
- Native window controls
- Keyboard shortcuts
- Multi-window support

## 🎯 Usage

1. **Adding Todos**: Type in the text field and tap "Add" or press Enter
2. **Completing Todos**: Tap the checkbox next to any todo item
3. **Filtering**: Use the "All", "Active", "Done" chips to filter your view
4. **Sorting**: Use the dropdown to sort by date or alphabetically
5. **Deleting**: Tap the red delete icon next to any todo
6. **Bulk Clear**: Use "Clear Completed" to remove all finished tasks

## 🔧 Development

### Running Tests
```bash
flutter test
```

### Building for Production

**Android APK:**
```bash
flutter build apk --release
```

**iOS App:**
```bash
flutter build ios --release
```

**Web App:**
```bash
flutter build web --release
```

## 📝 Course Requirements Met

This project fulfills the mobile application design coursework requirements:

- ✅ **Add Tasks** - Users can create new todo items
- ✅ **Edit Tasks** - Users can mark tasks as complete/incomplete
- ✅ **Delete Tasks** - Users can remove unwanted tasks
- ✅ **User-friendly GUI** - Clean, intuitive Material Design interface
- ✅ **Cross-platform** - Runs on both Android and iOS
- ✅ **Data Persistence** - Tasks are saved between app sessions

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

Created as part of Mobile Application Design coursework.

## 🙏 Acknowledgments

- Flutter team for the amazing framework
- Material Design team for the design system
- Course instructors for guidance and requirements
