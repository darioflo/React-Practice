import { useState } from 'react';

export default function useForm<T>(initialValues: T) {
  const [values, setValues] = useState<T>(initialValues);

  const updateField = <K extends keyof T>(property: K, value: T[K]) => {
    setValues(state => ({ ...state, [property]: value }));
  };
  const resetForm = () => {
    setValues(initialValues);
  };
  return { values, updateField, resetForm };
}
