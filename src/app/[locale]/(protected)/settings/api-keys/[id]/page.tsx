'use client';

import { useMutation } from '@apollo/client';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { FiArrowLeft, FiCopy, FiTrash2 } from 'react-icons/fi';
import { toast } from 'sonner';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn-ui/card';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import { routerPath } from '@/configs/router-path';
import { useFindManyRecordsQuery } from '@/hooks/object-record/use-find-many-records-query';
import { useFindOneRecord } from '@/hooks/object-record/use-find-one-record';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';

type ApiKeyDetailProps = {
  params: Promise<{ id: string; locale: string }>;
};

type ApiKey = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  expiresAt: string | null;
  revokedAt: string | null;
  deletedAt: string | null;
};

export default function ApiKeyDetailPage({ params }: ApiKeyDetailProps) {
  const router = useRouter();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [apiKeyName, setApiKeyName] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [apiKeyId, setApiKeyId] = useState<string>('');

  // State for token display
  const [showTokenSection, setShowTokenSection] = useState(false);
  const [apiKeyToken, setApiKeyToken] = useState<string | null>(null);
  const [tokenCopied, setTokenCopied] = useState(false);

  // Import hooks dynamically to avoid build issues
  const searchParams = useSearchParams();

  // Check for token display on mount
  useEffect(() => {
    const showToken = searchParams.get('showToken');
    if (showToken === 'true') {
      const token = sessionStorage.getItem('newApiKeyToken');
      const tokenApiKeyId = sessionStorage.getItem('newApiKeyId');

      // Only show token if it matches the current API key ID
      if (token && tokenApiKeyId === apiKeyId) {
        // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
        setApiKeyToken(token);
        // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
        setShowTokenSection(true);

        // Clear from sessionStorage after displaying
        sessionStorage.removeItem('newApiKeyToken');
        sessionStorage.removeItem('newApiKeyId');

        // Remove query parameter from URL
        const url = new URL(window.location.href);
        url.searchParams.delete('showToken');
        window.history.replaceState({}, '', url.toString());
      }
    }
  }, [searchParams, apiKeyId]);
  const { updateOneRecordMutation } = useUpdateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.ApiKey,
  });

  const { findManyRecordsQuery } = useFindManyRecordsQuery({
    objectNameSingular: CoreObjectNameSingular.ApiKey,
  });

  const [mutateUpdateRecord] = useMutation(updateOneRecordMutation);

  // Get the ID from params
  useEffect(() => {
    params.then(({ id }) => {
      setApiKeyId(id);
    });
  }, [params]);

  const { record: data } = useFindOneRecord({
    objectNameSingular: CoreObjectNameSingular.ApiKey,
    objectRecordId: apiKeyId,
  });

  console.warn('🚀 ~ ApiKeyDetailPage ~ data:', data);

  const apiKey = useMemo(() => {
    if (!data) {
      return null;
    }

    // The data is directly the API key object
    return {
      id: data.id,
      name: data.name,
      createdAt: data.createdAt,
      updatedAt: data.updatedAt,
      expiresAt: data.expiresAt,
      revokedAt: data.revokedAt,
      deletedAt: data.deletedAt,
    } as ApiKey;
  }, [data]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatExpiration = (expiresAt: string | null) => {
    if (!expiresAt) {
      return 'Never';
    }

    const expirationDate = new Date(expiresAt);
    const now = new Date();

    // Check if it's far in the future (more than 50 years from now) - treat as "Never"
    const fiftyYearsFromNow = new Date(
      now.getTime() + 50 * 365 * 24 * 60 * 60 * 1000,
    );
    if (expirationDate > fiftyYearsFromNow) {
      return 'Never';
    }

    return formatDate(expiresAt);
  };

  const handleCopyApiKey = async () => {
    if (!apiKeyToken) {
      toast.error('No API key token available');
      return;
    }

    try {
      await navigator.clipboard.writeText(apiKeyToken);
      setTokenCopied(true);
      toast.success('API key copied to clipboard');

      // Reset copy state after 2 seconds
      setTimeout(() => {
        setTokenCopied(false);
      }, 2000);
    } catch (error) {
      toast.error(`Failed to copy API key: ${error}`);
    }
  };

  const handleSaveName = async () => {
    if (!apiKey?.id || !apiKeyName.trim()) {
      toast.error('Please enter a valid name');
      return;
    }

    try {
      await mutateUpdateRecord({
        variables: {
          idToUpdate: apiKey.id,
          input: {
            name: apiKeyName.trim(),
          },
        },
        refetchQueries: [
          {
            query: findManyRecordsQuery,
            variables: {},
          },
        ],
        awaitRefetchQueries: true,
        onCompleted: () => {
          toast.success('API key name updated successfully');
          setIsEditing(false);
        },
        onError: (error: any) => {
          toast.error(`Failed to update name: ${error.message}`);
        },
      });
    } catch (error) {
      toast.error(`Failed to update name: ${(error as Error).message}`);
    }
  };

  const handleDelete = async () => {
    if (!apiKey?.id) {
      toast.error('API key not found');
      return;
    }

    try {
      const now = new Date().toISOString();

      await mutateUpdateRecord({
        variables: {
          idToUpdate: apiKey.id,
          input: {
            revokedAt: now,
          },
        },
        refetchQueries: [
          {
            query: findManyRecordsQuery,
            variables: {},
          },
        ],
        awaitRefetchQueries: true,
        onCompleted: () => {
          toast.success('API key revoked successfully');
          router.push(routerPath.settingsAPIs);
        },
        onError: (error: any) => {
          toast.error(`Failed to revoke API key: ${error.message}`);
        },
      });
    } catch (error) {
      toast.error(`Failed to revoke API key: ${(error as Error).message}`);
    }
  };

  if (!apiKey) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push(routerPath.settingsAPIs)}
          className="p-2"
        >
          <FiArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-2xl font-semibold text-gray-900">{apiKey.name}</h1>
      </div>

      {/* API Key Section - Only show if token is available */}
      {showTokenSection && apiKeyToken && (
        <Card className="border-green-200 bg-green-50">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg text-green-800 flex items-center gap-2">
                <span>🔑</span>
                Your API Key Token
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowTokenSection(false)}
                className="h-6 w-6 p-0"
              >
                ✕
              </Button>
            </div>
            <p className="text-sm text-red-600 font-medium">
              ⚠️ This token will only be displayed once. Make sure to copy it
              now!
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-2 p-3 bg-white border rounded-md">
              <code className="flex-1 text-sm font-mono break-all">
                {apiKeyToken}
              </code>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyApiKey}
                className="shrink-0"
              >
                {tokenCopied
                  ? (
                      <>
                        <span className="text-green-600 mr-1">✓</span>
                        Copied
                      </>
                    )
                  : (
                      <>
                        <FiCopy className="h-4 w-4 mr-1" />
                        Copy
                      </>
                    )}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Details Section */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Name */}
          <div className="space-y-2">
            <Label
              htmlFor="name"
              className="text-base font-medium text-gray-900"
            >
              Name
            </Label>
            <p className="text-sm text-gray-500">Name of your API key</p>
            {isEditing
              ? (
                  <div className="flex gap-2">
                    <Input
                      id="name"
                      value={apiKeyName}
                      onChange={e => setApiKeyName(e.target.value)}
                      className="flex-1"
                    />
                    <Button onClick={handleSaveName} size="sm">
                      Save
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsEditing(false);
                        setApiKeyName(apiKey.name);
                      }}
                      size="sm"
                    >
                      Cancel
                    </Button>
                  </div>
                )
              : (
                  <div className="flex items-center justify-between">
                    <Input value={apiKey.name} readOnly className="flex-1 mr-2" />
                    <Button
                      variant="outline"
                      onClick={() => {
                        setIsEditing(true);
                        setApiKeyName(apiKey.name);
                      }}
                      size="sm"
                    >
                      Edit
                    </Button>
                  </div>
                )}
          </div>

          {/* Expiration */}
          <div className="space-y-2">
            <Label className="text-base font-medium text-gray-900">
              Expiration
            </Label>
            <p className="text-sm text-gray-500">
              When the key will be disabled
            </p>
            <div className="flex items-center">
              {formatExpiration(apiKey.expiresAt) === 'Never'
                ? (
                    <Badge variant="outline" className="text-gray-500">
                      Never expires
                    </Badge>
                  )
                : (
                    <span className="text-sm text-gray-900">
                      {formatExpiration(apiKey.expiresAt)}
                    </span>
                  )}
            </div>
          </div>

          {/* Created */}
          <div className="space-y-2">
            <Label className="text-base font-medium text-gray-900">
              Created
            </Label>
            <p className="text-sm text-gray-900">
              {formatDate(apiKey.createdAt)}
            </p>
          </div>

          {/* Last Updated */}
          <div className="space-y-2">
            <Label className="text-base font-medium text-gray-900">
              Last Updated
            </Label>
            <p className="text-sm text-gray-900">
              {formatDate(apiKey.updatedAt)}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-red-200">
        <CardHeader>
          <CardTitle className="text-lg text-red-600">Danger zone</CardTitle>
          <p className="text-sm text-gray-500">Delete this integration</p>
        </CardHeader>
        <CardContent>
          {showDeleteConfirm
            ? (
                <div className="space-y-4">
                  <p className="text-sm text-gray-700">
                    Are you sure you want to delete this API key? This action cannot
                    be undone and will revoke access for applications using this
                    key.
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="destructive"
                      onClick={handleDelete}
                      className="bg-red-600 hover:bg-red-700"
                    >
                      <FiTrash2 className="h-4 w-4 mr-2" />
                      Yes, delete API key
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setShowDeleteConfirm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )
            : (
                <Button
                  variant="destructive"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="bg-red-600 hover:bg-red-700"
                >
                  <FiTrash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              )}
        </CardContent>
      </Card>
    </div>
  );
}
