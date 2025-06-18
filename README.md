# Length Unit Converter

A simple and user-friendly Android application that converts values between different length units including Meter, Kilometer, Centimeter, Millimeter, Inch, Foot, Yard, and Mile.

## Features

- **Clean Material Design UI**: Modern and intuitive user interface following Material Design guidelines
- **Multiple Length Units**: Supports 8 different length units (Metric and Imperial)
- **Input Validation**: Comprehensive validation to ensure user enters valid positive numbers
- **Real-time Conversion**: Instant conversion with high precision
- **Error Prevention**: Handles edge cases and prevents crashes with proper error handling
- **Responsive Design**: Works on different screen sizes and orientations

## Supported Units

### Metric System
- Meter (m)
- Kilometer (km)
- Centimeter (cm)
- Millimeter (mm)

### Imperial System
- Inch (in)
- Foot (ft)
- Yard (yd)
- Mile (mi)

## Technical Implementation

### Architecture
- **MVVM Pattern**: Clean separation of concerns
- **Material Components**: Latest Material Design components for better UX
- **Kotlin**: Modern Android development with Kotlin
- **ViewBinding**: Type-safe view binding for better performance

### Key Classes
- `MainActivity`: Main UI controller
- `LengthConverter`: Core conversion logic
- `LengthUnit`: Enum defining all supported units with conversion factors

### Features Implemented
- Input validation with user feedback
- Dropdown selection for units
- Clear functionality to reset all fields
- Comprehensive error handling
- Unit tests for conversion logic

## How to Use

1. Enter a numerical value in the input field
2. Select the "From Unit" from the dropdown
3. Select the "To Unit" from the dropdown
4. Tap "Convert" to see the result
5. Use "Clear" to reset all fields

## Installation

### Prerequisites
- Android Studio Arctic Fox (2020.3.1) or later
- Android SDK API level 24 or higher
- Kotlin 1.9.10 or later

### Steps
1. Clone or download this project
2. Open in Android Studio
3. Build and run on an Android device or emulator

## Project Structure

```
app/
├── src/
│   ├── main/
│   │   ├── java/com/example/lengthunitconverter/
│   │   │   ├── MainActivity.kt
│   │   │   ├── LengthConverter.kt
│   │   │   └── LengthUnit.kt
│   │   ├── res/
│   │   │   ├── layout/
│   │   │   │   └── activity_main.xml
│   │   │   ├── values/
│   │   │   │   ├── strings.xml
│   │   │   │   ├── colors.xml
│   │   │   │   └── themes.xml
│   │   │   └── xml/
│   │   └── AndroidManifest.xml
│   └── test/
│       └── java/com/example/lengthunitconverter/
│           └── LengthConverterTest.kt
└── build.gradle
```

## Testing

The project includes comprehensive unit tests for the conversion logic:
- Tests for all unit conversions
- Input validation tests
- Edge case handling
- Error condition tests

Run tests using:
```bash
./gradlew test
```

## Assignment Requirements Met

✅ **User-friendly GUI**: Material Design components with intuitive layout  
✅ **Suitable controls/views**: TextInputLayout, AutoCompleteTextView, MaterialButtons  
✅ **Theme/style and resources**: Custom theme with colors, strings, and styles  
✅ **Input validation**: Comprehensive validation with user feedback  
✅ **Error prevention**: Proper exception handling and input validation  
✅ **Coding standards**: Clean, well-commented Kotlin code  
✅ **Accurate conversion**: Precise conversion using proper conversion factors  

## Future Enhancements

- Add more unit categories (Weight, Temperature, etc.)
- History of conversions
- Favorite unit pairs
- Dark theme support
- Unit conversion formulas display

## License

This project is created for educational purposes as part of Mobile Application Design and Development coursework. 