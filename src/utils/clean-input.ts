/**
 * Utility functions for cleaning input data before sending to GraphQL
 */

/**
 * Remove null, undefined, and empty string values from an object
 * @param obj - The object to clean
 * @returns A new object with only non-empty values
 */
export function cleanInput<T extends Record<string, any>>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) =>
      value !== null
      && value !== undefined
      && value !== '',
    ),
  ) as Partial<T>;
}

/**
 * Remove null, undefined, empty string, and zero values from an object
 * @param obj - The object to clean
 * @returns A new object with only meaningful values
 */
export function cleanInputStrict<T extends Record<string, any>>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) =>
      value !== null
      && value !== undefined
      && value !== ''
      && value !== 0,
    ),
  ) as Partial<T>;
}

/**
 * Remove only null and undefined values, keep empty strings and zeros
 * @param obj - The object to clean
 * @returns A new object without null/undefined values
 */
export function cleanInputMinimal<T extends Record<string, any>>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) =>
      value !== null
      && value !== undefined,
    ),
  ) as Partial<T>;
}

/**
 * Custom cleaner for organization unit input
 * Removes empty values but keeps meaningful zeros and false values
 */
export function cleanOrganizationUnitInput<T extends Record<string, any>>(obj: T): Partial<T> {
  return Object.fromEntries(
    Object.entries(obj).filter(([key, value]) => {
      // Always keep these fields even if they're 0 or false
      const keepZeroFields = ['headCount', 'budget', 'position'];
      const keepBooleanFields = ['isActive'];

      if (keepZeroFields.includes(key) && typeof value === 'number') {
        return value >= 0; // Keep zero and positive numbers
      }

      if (keepBooleanFields.includes(key) && typeof value === 'boolean') {
        return true; // Keep all boolean values
      }

      // For other fields, remove null, undefined, and empty strings
      return value !== null
        && value !== undefined
        && value !== '';
    }),
  ) as Partial<T>;
}

/**
 * Type-safe input cleaner with validation
 */
export function cleanInputWithValidation<T extends Record<string, any>>(
  obj: T,
  requiredFields: (keyof T)[] = [],
): { cleanedInput: Partial<T>; missingFields: string[] } {
  const cleanedInput = cleanInput(obj);
  const missingFields = requiredFields.filter(field =>
    !(field in cleanedInput) || cleanedInput[field] === undefined,
  ) as string[];

  return {
    cleanedInput,
    missingFields,
  };
}

/**
 * Example usage:
 *
 * const formData = {
 *   name: 'Department A',
 *   description: '',
 *   email: null,
 *   headCount: 0,
 *   budget: undefined
 * };
 *
 * const cleaned = cleanInput(formData);
 * // Result: { name: 'Department A', headCount: 0 }
 *
 * const cleanedStrict = cleanInputStrict(formData);
 * // Result: { name: 'Department A' }
 *
 * const cleanedOrgUnit = cleanOrganizationUnitInput(formData);
 * // Result: { name: 'Department A', headCount: 0 }
 */
