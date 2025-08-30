import type { ApprovedAccessDomain } from '@/generated/graphql';

// Domain status enum for better type safety
export enum DomainStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  PENDING = 'pending',
  ERROR = 'error',
}

// Note: SecuritySettings is a Next.js page component and doesn't need custom props
// It receives standard Next.js PageProps automatically

// Props for SSO section component
export type SSOSectionProps = {
  ssoActive: boolean;
  onSSOToggle: (active: boolean) => void;
};

// Props for approved domains section component
export type ApprovedDomainsSectionProps = {
  domains: ApprovedAccessDomain[];
  loading: boolean;
  onDeleteDomain: (domain: ApprovedAccessDomain) => void;
  onAddDomain: () => void;
};

// Props for individual domain list item component
export type DomainListItemProps = {
  domain: ApprovedAccessDomain;
  onDelete: (domain: ApprovedAccessDomain) => void;
};

// Props for status badge component
export type StatusBadgeProps = {
  status: DomainStatus;
  className?: string;
};

// Hook return types
export type UseApprovedDomainsReturn = {
  domains: ApprovedAccessDomain[];
  loading: boolean;
  error: Error | null;
  deleteDomain: (domainId: string) => Promise<void>;
  refreshDomains: () => void;
};

export type UseDeleteDomainModalReturn = {
  isDeleteModalOpen: boolean;
  domainToDelete: ApprovedAccessDomain | null;
  openDeleteModal: (domain: ApprovedAccessDomain) => void;
  closeDeleteModal: () => void;
  confirmDelete: () => Promise<void>;
};

export type UseSSOSettingsReturn = {
  ssoActive: boolean;
  setSsoActive: (active: boolean) => void;
};

// Service function types
export type ApprovedDomainsService = {
  getApprovedDomains: () => Promise<ApprovedAccessDomain[]>;
  deleteDomain: (domainId: string) => Promise<void>;
  createDomain: (
    domain: string,
    email: string,
  ) => Promise<ApprovedAccessDomain>;
};

// Error handling types
export type SecuritySettingsError = {
  message: string;
  code?: string;
  field?: string;
};

// API response types
export type DeleteDomainResponse = {
  success: boolean;
  error?: SecuritySettingsError;
};

export type GetDomainsResponse = {
  domains: ApprovedAccessDomain[];
  error?: SecuritySettingsError;
};
