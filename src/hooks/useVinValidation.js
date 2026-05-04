import { useState, useCallback } from 'react';
import { validateVIN, formatVIN } from '../utils/vinValidator';

export const useVinValidation = () => {
  const [validation, setValidation] = useState(null);
  const [isValidating, setIsValidating] = useState(false);

  const validate = useCallback((vin) => {
    setIsValidating(true);
    
    // Simulate brief validation delay for UX
    return new Promise((resolve) => {
      setTimeout(() => {
        const formatted = formatVIN(vin);
        const result = validateVIN(formatted);
        setValidation(result);
        setIsValidating(false);
        resolve(result);
      }, 300);
    });
  }, []);

  const reset = useCallback(() => {
    setValidation(null);
    setIsValidating(false);
  }, []);

  return { validation, isValidating, validate, reset };
};