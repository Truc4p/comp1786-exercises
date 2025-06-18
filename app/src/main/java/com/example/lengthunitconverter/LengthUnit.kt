package com.example.lengthunitconverter

enum class LengthUnit(val displayName: String, val symbol: String, val conversionFactorToMeters: Double) {
    METER("Meter (m)", "m", 1.0),
    KILOMETER("Kilometer (km)", "km", 1000.0),
    CENTIMETER("Centimeter (cm)", "cm", 0.01),
    MILLIMETER("Millimeter (mm)", "mm", 0.001),
    INCH("Inch (in)", "in", 0.0254),
    FOOT("Foot (ft)", "ft", 0.3048),
    YARD("Yard (yd)", "yd", 0.9144),
    MILE("Mile (mi)", "mi", 1609.344);

    companion object {
        fun fromDisplayName(displayName: String): LengthUnit? {
            return values().find { it.displayName == displayName }
        }

        fun getAllDisplayNames(): Array<String> {
            return values().map { it.displayName }.toTypedArray()
        }
    }
} 