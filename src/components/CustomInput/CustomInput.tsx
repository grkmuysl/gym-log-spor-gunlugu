import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { s, vs } from 'react-native-size-matters';
import { AppColors } from '../../styles/colors';
import { LinearGradient } from 'react-native-linear-gradient';
import { Ionicons } from '@react-native-vector-icons/ionicons';

const CustomInput = ({
  value,
  onValueChange,
  error,
  editable = true,
  style,
  inputStyle,
  errorStyle,
  placeholder,
  mode = 'default', // "default", "stepper"
  step = 1,
  unit = '',
}) => {
  const [inputValue, setInputValue] = useState(value || 1);
  const [isFocused, setIsFocused] = useState(false);

  const scaleAnim = useRef(new Animated.Value(1)).current;

  const intervalRef = useRef(null);
  const timeoutRef = useRef(null);
  const currentValueRef = useRef(value);

  useEffect(() => {
    if (value !== undefined && value !== null) {
      setInputValue(value.toString());
      currentValueRef.current = value;
    } else if (value === null && inputValue !== '') {
      setInputValue('');
      currentValueRef.current = null;
    }
  }, [value]);

  // Cleanup intervals on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleValueChange = useCallback(
    text => {
      let processedValue = text.replace(/[^0-9.]/g, '');

      const dotCount = (processedValue.match(/\./g) || []).length;
      if (dotCount > 1) {
        processedValue = processedValue.substring(
          0,
          processedValue.lastIndexOf('.'),
        );
      }

      setInputValue(processedValue);

      if (onValueChange) {
        if (processedValue === '') {
          currentValueRef.current = null;
          onValueChange(null);
        } else {
          const numValue = parseFloat(processedValue);
          const finalValue = isNaN(numValue) ? null : numValue;
          currentValueRef.current = finalValue;
          onValueChange(finalValue);
        }
      }
    },
    [onValueChange],
  );

  const animateButton = useCallback(() => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.9,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnim]);

  const handleIncrement = useCallback(() => {
    const currentValue = parseFloat(currentValueRef.current) || 1;
    const newValue = currentValue + step;
    handleValueChange(newValue.toString());
    animateButton();
  }, [step, handleValueChange, animateButton]);

  const handleDecrement = useCallback(() => {
    const currentValue = parseFloat(currentValueRef.current) || 1;
    const newValue = Math.max(currentValue - step, 1); // Min 1
    handleValueChange(newValue.toString());
    animateButton();
  }, [step, handleValueChange, animateButton]);

  const startIncrement = useCallback(() => {
    handleIncrement();

    timeoutRef.current = setTimeout(() => {
      intervalRef.current = setInterval(() => {
        const currentValue = parseFloat(currentValueRef.current) || 1;
        const newValue = currentValue + step;

        currentValueRef.current = newValue;
        handleValueChange(newValue.toString());
      }, 100);
    }, 500);
  }, [handleIncrement, step, handleValueChange]);

  const startDecrement = useCallback(() => {
    handleDecrement();

    timeoutRef.current = setTimeout(() => {
      intervalRef.current = setInterval(() => {
        const currentValue = parseFloat(currentValueRef.current) || 1;
        const newValue = Math.max(currentValue - step, 1); // Min 1

        if (newValue <= 1) {
          stopDecrement();
          currentValueRef.current = 1;
          handleValueChange('1');
          return;
        }

        currentValueRef.current = newValue;
        handleValueChange(newValue.toString());
      }, 100);
    }, 500);
  }, [handleDecrement, step, handleValueChange]);

  const stopIncrement = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const stopDecrement = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  if (mode === 'stepper') {
    const currentNumValue = parseFloat(inputValue) || 1;
    const isAtMin = currentNumValue <= 1;

    return (
      <View style={[styles.container, style]}>
        <View
          style={[
            styles.stepperContainer,
            isFocused && styles.stepperContainerFocused,
            error && styles.inputContainerError,
          ]}
        >
          {/* Azalt Butonu */}
          <TouchableOpacity
            style={styles.stepperButton}
            onPressIn={startDecrement}
            onPressOut={stopDecrement}
            disabled={!editable || isAtMin}
            activeOpacity={0.7}
          >
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
              <LinearGradient
                colors={
                  isAtMin
                    ? ['#333', '#222']
                    : ['rgba(255,255,255,0.1)', 'rgba(255,255,255,0.05)']
                }
                style={styles.stepperButtonGradient}
              >
                <Ionicons
                  name="remove"
                  size={20}
                  color={isAtMin ? '#555' : '#FFF'}
                />
              </LinearGradient>
            </Animated.View>
          </TouchableOpacity>

          {/* Input */}
          <View style={styles.stepperInputWrapper}>
            <TextInput
              style={[styles.stepperInput, inputStyle]}
              value={inputValue}
              placeholder={placeholder}
              placeholderTextColor="#666"
              onChangeText={handleValueChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              keyboardType="numeric"
              editable={editable}
              textAlign="center"
            />
            {unit && inputValue && <Text style={styles.unitText}>{unit}</Text>}
          </View>

          {/* Arttır Butonu */}
          <TouchableOpacity
            style={styles.stepperButton}
            onPressIn={startIncrement}
            onPressOut={stopIncrement}
            disabled={!editable}
            activeOpacity={0.7}
          >
            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
              <LinearGradient
                colors={[AppColors.limeGreenColor, '#4ECDC4']}
                style={styles.stepperButtonGradient}
              >
                <Ionicons name="add" size={20} color="#FFF" />
              </LinearGradient>
            </Animated.View>
          </TouchableOpacity>
        </View>

        {error && <Text style={[styles.errorText, errorStyle]}>{error}</Text>}
      </View>
    );
  }

  // DEFAULT MODE
  return (
    <View style={[styles.container, style]}>
      <View
        style={[
          styles.inputContainer,
          isFocused && styles.inputContainerFocused,
          error && styles.inputContainerError,
          !editable && styles.inputContainerDisabled,
        ]}
      >
        <TextInput
          style={[styles.input, inputStyle]}
          value={inputValue}
          placeholder={placeholder}
          placeholderTextColor="#666"
          onChangeText={handleValueChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          keyboardType="numeric"
          editable={editable}
        />
        {unit && inputValue && (
          <Text style={styles.unitTextDefault}>{unit}</Text>
        )}
      </View>

      {error && <Text style={[styles.errorText, errorStyle]}>{error}</Text>}
    </View>
  );
};

export default CustomInput;

const styles = StyleSheet.create({
  container: {
    marginBottom: vs(12),
  },

  // DEFAULT MODE
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: s(12),
    paddingHorizontal: s(16),
  },
  inputContainerFocused: {
    borderColor: AppColors.limeGreenColor,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  inputContainerError: {
    borderColor: '#ff4444',
    backgroundColor: 'rgba(255,68,68,0.1)',
  },
  inputContainerDisabled: {
    backgroundColor: 'rgba(255,255,255,0.02)',
    opacity: 0.5,
  },
  input: {
    flex: 1,
    fontSize: s(16),
    color: '#FFF',
    paddingVertical: vs(14),
    fontFamily: 'Roboto-Regular',
  },
  unitTextDefault: {
    fontSize: s(14),
    color: '#999',
    marginLeft: s(8),
    fontFamily: 'Roboto-Regular',
  },

  // STEPPER MODE
  stepperContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: s(16),
    padding: s(8),
    gap: s(12),
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  stepperContainerFocused: {
    borderColor: AppColors.limeGreenColor,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  stepperButton: {
    borderRadius: s(12),
  },
  stepperButtonGradient: {
    width: s(44),
    height: s(44),
    borderRadius: s(12),
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: s(12),
    paddingVertical: vs(8),
    paddingHorizontal: s(12),
  },
  stepperInput: {
    fontSize: s(16),
    fontFamily: 'Roboto-Bold',
    color: '#FFF',
    minWidth: s(60),
  },
  unitText: {
    fontSize: s(14),
    color: '#999',
    marginLeft: s(4),
    fontFamily: 'Roboto-Regular',
  },

  // ERROR
  errorText: {
    fontSize: s(12),
    color: '#ff4444',
    marginTop: vs(6),
    marginLeft: s(4),
    fontFamily: 'Roboto-Regular',
  },
});
