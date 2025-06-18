package com.example.lengthunitconverter

import org.junit.Test
import org.junit.Assert.*

class LengthConverterTest {
    
    private val converter = LengthConverter()
    
    @Test
    fun testMeterToKilometer() {
        val result = converter.convert(1000.0, LengthUnit.METER, LengthUnit.KILOMETER)
        assertEquals("1", result)
    }
    
    @Test
    fun testKilometerToMeter() {
        val result = converter.convert(1.0, LengthUnit.KILOMETER, LengthUnit.METER)
        assertEquals("1000", result)
    }
    
    @Test
    fun testMeterToCentimeter() {
        val result = converter.convert(1.0, LengthUnit.METER, LengthUnit.CENTIMETER)
        assertEquals("100", result)
    }
    
    @Test
    fun testInchToFoot() {
        val result = converter.convert(12.0, LengthUnit.INCH, LengthUnit.FOOT)
        assertEquals("1", result)
    }
    
    @Test
    fun testMileToKilometer() {
        val result = converter.convert(1.0, LengthUnit.MILE, LengthUnit.KILOMETER)
        assertEquals("1.609344", result)
    }
    
    @Test
    fun testSameUnitConversion() {
        val result = converter.convert(5.0, LengthUnit.METER, LengthUnit.METER)
        assertEquals("5", result)
    }
    
    @Test
    fun testValidInput() {
        assertTrue(converter.isValidInput("123.45"))
        assertTrue(converter.isValidInput("0"))
        assertTrue(converter.isValidInput("1000"))
    }
    
    @Test
    fun testInvalidInput() {
        assertFalse(converter.isValidInput(""))
        assertFalse(converter.isValidInput("abc"))
        assertFalse(converter.isValidInput("-5"))
    }
    
    @Test
    fun testParseInput() {
        assertEquals(123.45, converter.parseInput("123.45"), 0.001)
        assertEquals(0.0, converter.parseInput("0"), 0.001)
    }
    
    @Test(expected = IllegalArgumentException::class)
    fun testNegativeValueConversion() {
        converter.convert(-5.0, LengthUnit.METER, LengthUnit.KILOMETER)
    }
} 