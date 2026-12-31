type FieldState = { invalid: boolean; isDirty: boolean; isTouched: boolean; error?: { message?: string } };

// Green as soon as the value is valid. Red only after leaving the field or submitting,
// so nobody sees an error on the first letter they type.
export function fieldStatus({ invalid, isDirty, isTouched, error }: FieldState, isSubmitted: boolean) {
  return {
    error: isTouched || isSubmitted ? error?.message : undefined,
    valid: isDirty && !invalid,
  };
}
