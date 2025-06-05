import type { SSOSectionProps } from '../types';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent } from '@/components/shadcn-ui/card';
import { Switch } from '@/components/shadcn-ui/switch';
import { ChevronRight, Link2 } from 'lucide-react';
import React, { useCallback } from 'react';

/**
 * SSOSection component for managing Single Sign-On configuration
 * Displays SSO settings with toggle functionality and enterprise badge
 *
 * @param ssoActive - Whether SSO is currently active
 * @param onSSOToggle - Callback function when SSO toggle state changes
 */
export const SSOSection: React.FC<SSOSectionProps> = ({
  ssoActive,
  onSSOToggle,
}) => {
  /**
   * Handles SSO toggle change with proper event handling
   */
  const handleSSOToggle = useCallback((checked: boolean) => {
    onSSOToggle(checked);
  }, [onSSOToggle]);

  /**
   * Handles SSO provider button click (future functionality)
   */
  const handleSSOProviderClick = useCallback(() => {
    if (ssoActive) {
      // Future: Navigate to SSO provider configuration
      console.warn('Navigate to SSO provider configuration');
    }
  }, [ssoActive]);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <h2 className="text-lg font-medium text-gray-900">SSO</h2>
        <Badge
          variant="secondary"
          className="text-xs bg-gray-100 text-gray-600 hover:bg-gray-100"
        >
          Enterprise
        </Badge>
      </div>

      <p className="text-sm text-gray-500">
        Configure an SSO connection
      </p>

      <Card
        className={`border transition-colors ${
          ssoActive
            ? 'border-gray-200 hover:border-gray-300 cursor-pointer'
            : 'border-gray-100 bg-gray-50 cursor-not-allowed'
        }`}
      >
        <CardContent className="py-5 px-4">
          <Button
            variant="ghost"
            className={`w-full justify-between h-auto p-0 transition-colors ${
              ssoActive
                ? 'text-gray-600 hover:text-gray-900'
                : 'text-gray-400 cursor-not-allowed hover:text-gray-400 hover:bg-transparent'
            }`}
            disabled={!ssoActive}
            onClick={handleSSOProviderClick}
            aria-label="Add SSO Identity Provider"
          >
            <div className="flex items-center gap-3">
              <Link2
                className={`h-4 w-4 ${ssoActive ? '' : 'text-gray-300'}`}
                aria-hidden="true"
              />
              <span className="text-sm">Add SSO Identity Provider</span>
            </div>
            <ChevronRight
              className={`h-4 w-4 ${ssoActive ? '' : 'text-gray-300'}`}
              aria-hidden="true"
            />
          </Button>
        </CardContent>
      </Card>

      {/* Toggle button to demonstrate active/inactive states */}
      <div className="flex items-center gap-2 pt-2">
        <Switch
          checked={ssoActive}
          onCheckedChange={handleSSOToggle}
          className="data-[state=checked]:bg-blue-600"
          aria-label="Enable SSO Configuration"
        />
        <span className="text-sm text-gray-600">
          Enable SSO Configuration
        </span>
      </div>
    </div>
  );
};

export default SSOSection;
