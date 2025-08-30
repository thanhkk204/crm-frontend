/**
 * Type definitions for dropdown options used in employee and department forms
 * Provides consistent typing across the application for form dropdowns
 */

import type { EmployeeStatusEnum } from '@/generated/graphql';
import { DepartmentStatusEnum } from '@/generated/graphql';

/**
 * Base interface for all dropdown options
 */
export type BaseDropdownOption = {
  /** Unique identifier for the option */
  value: string;
  /** Display text for the option */
  label: string;
  /** Whether this option is disabled */
  disabled?: boolean;
  /** Additional CSS classes for styling */
  className?: string;
  /** Accessibility label for screen readers */
  ariaLabel?: string;
};

/**
 * Employee dropdown option for manager selection in departments
 */
export type EmployeeDropdownOption = {
  /** Employee code for identification */
  employeeCode?: string;
  /** Employee email address */
  email?: string;
  /** Employee status */
  status?: EmployeeStatusEnum;
  /** Employee's current department ID */
  departmentId?: string;
  /** Full name for display purposes */
  fullName?: string;
} & BaseDropdownOption;

/**
 * Department dropdown option for employee assignment
 */
export type DepartmentDropdownOption = {
  /** Department status */
  status?: DepartmentStatusEnum;
  /** Current manager ID of the department */
  managerId?: string;
  /** Manager's full name for display */
  managerName?: string;
  /** Number of employees in the department */
  employeeCount?: number;
  /** Whether this department is currently active */
  isActive?: boolean;
} & BaseDropdownOption;

/**
 * Generic dropdown option with additional metadata
 */
export type EnhancedDropdownOption = {
  /** Additional metadata for the option */
  metadata?: Record<string, any>;
  /** Icon component or icon name */
  icon?: string | React.ComponentType<any>;
  /** Description text for the option */
  description?: string;
  /** Category for grouping options */
  category?: string;
} & BaseDropdownOption;

/**
 * Validation result for dropdown selections
 */
export type DropdownValidationResult = {
  /** Whether the selection is valid */
  isValid: boolean;
  /** Error message if validation fails */
  error?: string;
  /** Warning message for non-critical issues */
  warning?: string;
};

/**
 * Props for dropdown components with accessibility features
 */
export type AccessibleDropdownProps = {
  /** ARIA label for the dropdown */
  ariaLabel?: string;
  /** ARIA description for additional context */
  ariaDescription?: string;
  /** ID of the element that describes this dropdown */
  ariaDescribedBy?: string;
  /** Whether the dropdown is required */
  required?: boolean;
  /** Loading state for async data */
  loading?: boolean;
  /** Error state */
  hasError?: boolean;
  /** Success state */
  hasSuccess?: boolean;
};

/**
 * Configuration for dropdown behavior
 */
export type DropdownConfig = {
  /** Whether to allow empty/null selection */
  allowEmpty?: boolean;
  /** Whether to show search/filter functionality */
  searchable?: boolean;
  /** Whether to show loading indicator */
  showLoading?: boolean;
  /** Whether to show error states */
  showErrors?: boolean;
  /** Maximum number of options to display */
  maxOptions?: number;
  /** Whether to group options by category */
  groupByCategory?: boolean;
};

/**
 * Utility type for dropdown option arrays
 */
export type DropdownOptionArray<
  T extends BaseDropdownOption = BaseDropdownOption,
> = T[];

/**
 * Type guard to check if an option is an employee option
 */
export function isEmployeeOption(
  option: BaseDropdownOption,
): option is EmployeeDropdownOption {
  return 'employeeCode' in option || 'email' in option;
}

/**
 * Type guard to check if an option is a department option
 */
export function isDepartmentOption(
  option: BaseDropdownOption,
): option is DepartmentDropdownOption {
  return (
    'status' in option && ('managerId' in option || 'employeeCount' in option)
  );
}

/**
 * Helper function to create accessible dropdown props
 */
export function createAccessibleDropdownProps(
  fieldName: string,
  label: string,
  options: {
    required?: boolean;
    loading?: boolean;
    hasError?: boolean;
    description?: string;
  } = {},
): AccessibleDropdownProps {
  const {
    required = false,
    loading = false,
    hasError = false,
    description,
  } = options;

  return {
    ariaLabel: `${label}${required ? ' (bắt buộc)' : ''}`,
    ariaDescription: description,
    ariaDescribedBy: description ? `${fieldName}-description` : undefined,
    required,
    loading,
    hasError,
  };
}

/**
 * Helper function to format employee option label
 */
export function formatEmployeeOptionLabel(
  firstName?: string,
  lastName?: string,
  employeeCode?: string,
  email?: string,
): string {
  const fullName = `${firstName || ''} ${lastName || ''}`.trim();

  if (fullName && employeeCode) {
    return `${fullName} (${employeeCode})`;
  }

  if (fullName) {
    return fullName;
  }

  if (employeeCode) {
    return `Nhân viên ${employeeCode}`;
  }

  if (email) {
    return email;
  }

  return 'Nhân viên không xác định';
}

/**
 * Helper function to format department option label
 */
export function formatDepartmentOptionLabel(
  name: string,
  status?: DepartmentStatusEnum,
  employeeCount?: number,
): string {
  let label = name;

  if (status === DepartmentStatusEnum.INACTIVE) {
    label += ' (Không hoạt động)';
  }

  if (typeof employeeCount === 'number' && employeeCount >= 0) {
    label += ` (${employeeCount} nhân viên)`;
  }

  return label;
}
