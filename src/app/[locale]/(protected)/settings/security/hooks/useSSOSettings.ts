import type { UseSSOSettingsReturn } from '../types';
import { useCallback, useState } from 'react';

/**
 * Custom hook for managing SSO settings state
 * Handles SSO toggle state and provides controlled state management
 *
 * @param initialValue - Initial SSO active state (defaults to false)
 * @returns Object containing SSO state and setter function
 */
export const useSSOSettings = (
  initialValue: boolean = false,
): UseSSOSettingsReturn => {
  const [ssoActive, setSsoActiveState] = useState(initialValue);

  /**
   * Sets the SSO active state with additional validation/side effects if needed
   * @param active - Whether SSO should be active
   */
  const setSsoActive = useCallback((active: boolean) => {
    setSsoActiveState(active);

    // Future: Add any side effects here such as:
    // - API calls to update SSO settings
    // - Analytics tracking
    // - Local storage persistence
    // - Validation logic
  }, []);

  return {
    ssoActive,
    setSsoActive,
  };
};
