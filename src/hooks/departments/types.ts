/**
 * Department-specific types and enums
 */

import type { DepartmentStatusEnum } from '@/generated/graphql';

// Re-export DepartmentStatusEnum from GraphQL schema
export { DepartmentStatusEnum } from '@/generated/graphql';

// Department status type
export type DepartmentStatus = DepartmentStatusEnum;

// Department filters type (client-side only for now, backend doesn't support filtering)
export type DepartmentFilters = {
  search?: string;
  status?: DepartmentStatus;
  // Note: type filter removed since we're only dealing with departments
};

// Department data structure based on GraphQL DepartmentOutput
export type Department = {
  id: string;
  name: string;
  description?: string;
  status: DepartmentStatus;
  managerId?: string;
  manager?: {
    id: string;
    firstName?: string;
    lastName?: string;
  };
  employeeCount?: number;
  budget?: number;
  employees?: Array<{
    id: string;
    employeeCode?: string;
    email?: string;
    phone?: string;
    firstName?: string;
    lastName?: string;
    status?: string;
    employmentType?: string;
    position?: string;
    level?: string;
  }>;
};

// Department card display data
export type DepartmentCardData = {
  id: string;
  name: string;
  description: string;
  manager?: string;
  employeeCount: number;
  isActive: boolean;
  status: DepartmentStatus;
  budget?: number;
  managerId?: string;
  employees?: Array<{
    id: string;
    employeeCode?: string;
    email?: string;
    phone?: string;
    firstName?: string;
    lastName?: string;
    status?: string;
    employmentType?: string;
    position?: string;
    level?: string;
  }>;
};

// Department form values based on GraphQL CreateDepartmentInput
export type DepartmentFormValues = {
  name: string;
  description?: string;
  managerId?: string;
  status?: DepartmentStatus;
  budget?: number;
};
