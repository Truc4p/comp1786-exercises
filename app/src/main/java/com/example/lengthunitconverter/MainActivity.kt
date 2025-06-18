package com.example.lengthunitconverter

import android.os.Bundle
import android.widget.ArrayAdapter
import android.widget.AutoCompleteTextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.google.android.material.button.MaterialButton
import com.google.android.material.textfield.TextInputEditText
import android.widget.TextView

class MainActivity : AppCompatActivity() {
    
    private lateinit var etInputValue: TextInputEditText
    private lateinit var spinnerFromUnit: AutoCompleteTextView
    private lateinit var spinnerToUnit: AutoCompleteTextView
    private lateinit var btnConvert: MaterialButton
    private lateinit var btnClear: MaterialButton
    private lateinit var tvResult: TextView
    
    private val lengthConverter = LengthConverter()
    
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)
        
        initializeViews()
        setupDropdowns()
        setupClickListeners()
    }
    
    private fun initializeViews() {
        etInputValue = findViewById(R.id.etInputValue)
        spinnerFromUnit = findViewById(R.id.spinnerFromUnit)
        spinnerToUnit = findViewById(R.id.spinnerToUnit)
        btnConvert = findViewById(R.id.btnConvert)
        btnClear = findViewById(R.id.btnClear)
        tvResult = findViewById(R.id.tvResult)
    }
    
    private fun setupDropdowns() {
        val units = LengthUnit.getAllDisplayNames()
        
        // Setup From Unit dropdown
        val fromAdapter = ArrayAdapter(this, android.R.layout.simple_dropdown_item_1line, units)
        spinnerFromUnit.setAdapter(fromAdapter)
        spinnerFromUnit.setText(units[0], false) // Default to Meter
        
        // Setup To Unit dropdown
        val toAdapter = ArrayAdapter(this, android.R.layout.simple_dropdown_item_1line, units)
        spinnerToUnit.setAdapter(toAdapter)
        spinnerToUnit.setText(units[1], false) // Default to Kilometer
    }
    
    private fun setupClickListeners() {
        btnConvert.setOnClickListener {
            performConversion()
        }
        
        btnClear.setOnClickListener {
            clearAll()
        }
    }
    
    private fun performConversion() {
        val inputText = etInputValue.text.toString().trim()
        
        // Validate input
        if (inputText.isEmpty()) {
            showToast(getString(R.string.invalid_input))
            return
        }
        
        if (!lengthConverter.isValidInput(inputText)) {
            showToast(getString(R.string.invalid_input))
            return
        }
        
        // Get selected units
        val fromUnitText = spinnerFromUnit.text.toString()
        val toUnitText = spinnerToUnit.text.toString()
        
        if (fromUnitText.isEmpty() || toUnitText.isEmpty()) {
            showToast(getString(R.string.select_unit))
            return
        }
        
        val fromUnit = LengthUnit.fromDisplayName(fromUnitText)
        val toUnit = LengthUnit.fromDisplayName(toUnitText)
        
        if (fromUnit == null || toUnit == null) {
            showToast(getString(R.string.select_unit))
            return
        }
        
        try {
            val inputValue = lengthConverter.parseInput(inputText)
            val result = lengthConverter.convert(inputValue, fromUnit, toUnit)
            
            // Display result with unit information
            val resultText = "$result ${toUnit.displayName}"
            tvResult.text = resultText
            
        } catch (e: Exception) {
            showToast(getString(R.string.invalid_input))
        }
    }
    
    private fun clearAll() {
        etInputValue.setText("")
        tvResult.text = "0.0"
        etInputValue.requestFocus()
    }
    
    private fun showToast(message: String) {
        Toast.makeText(this, message, Toast.LENGTH_SHORT).show()
    }
} 