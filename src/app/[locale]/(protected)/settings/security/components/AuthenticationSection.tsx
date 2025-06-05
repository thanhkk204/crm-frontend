import { Card, CardContent } from '@/components/shadcn-ui/card';
import { Switch } from '@/components/shadcn-ui/switch';
import { Link2, MoreHorizontal } from 'lucide-react';
import React from 'react';

/**
 * AuthenticationSection component for managing authentication options
 * Displays password and invite by link authentication settings
 *
 * @param props - Authentication section props (currently empty, for future extensibility)
 */
export const AuthenticationSection = () => {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium text-gray-900">
        Authentication
      </h2>

      <p className="text-sm text-gray-500">
        Customize your workspace security
      </p>

      <div className="space-y-3">
        {/* Password Option */}
        <Card className="border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MoreHorizontal
                  className="h-4 w-4 text-gray-400"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    Password
                  </div>
                  <div className="text-sm text-gray-500">
                    Allow users to sign in with an email and password.
                  </div>
                </div>
              </div>
              <Switch
                defaultChecked
                className="data-[state=checked]:bg-yellow-500"
                aria-label="Enable password authentication"
              />
            </div>
          </CardContent>
        </Card>

        {/* Invite by Link Option */}
        <Card className="border border-gray-200">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Link2
                  className="h-4 w-4 text-gray-400"
                  aria-hidden="true"
                />
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    Invite by Link
                  </div>
                  <div className="text-sm text-gray-500">
                    Allow the invitation of new users by sharing an invite link.
                  </div>
                </div>
              </div>
              <Switch
                aria-label="Enable invite by link"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AuthenticationSection;
