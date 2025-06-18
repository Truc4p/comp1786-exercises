package com.example.lengthunitconverter

import java.text.DecimalFormat

class LengthConverter {
    
    private val decimalFormat = DecimalFormat("#.##########")
    
    /**
     * Converts a value from one length unit to another
     * @param value The value to convert
     * @param fromUnit The source unit
     * @param toUnit The target unit
     * @return The converted value as a formatted string
     */
    fun convert(value: Double, fromUnit: LengthUnit, toUnit: LengthUnit): String {
        if (value < 0) {
            throw IllegalArgumentException("Value cannot be negative")
        }
        
        // Convert to meters first, then to target unit
        val valueInMeters = value * fromUnit.conversionFactorToMeters
        val convertedValue = valueInMeters / toUnit.conversionFactorToMeters
        
        return decimalFormat.format(convertedValue)
    }
    
    /**
     * Validates if the input string is a valid number
     * @param input The input string to validate
     * @return True if valid, false otherwise
     */
    fun isValidInput(input: String): Boolean {
        return try {
            val value = input.toDouble()
            value >= 0
        } catch (e: NumberFormatException) {
            false
        }
    }
    
    /**
     * Converts string input to double
     * @param input The input string
     * @return The double value
     * @throws NumberFormatException if input is not a valid number
     */
    fun parseInput(input: String): Double {
        return input.toDouble()
    }
} 