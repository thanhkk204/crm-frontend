'use client';

import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent } from '@/components/shadcn-ui/card';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shadcn-ui/select';
import { routerPath } from '@/configs/router-path';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useRouter } from 'next/navigation';
import { memo, useCallback, useMemo, useState } from 'react';
import { FaPlay, FaPlus } from 'react-icons/fa6';

// Types
type ApiKey = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  expiresAt: string | null;
  revokedAt: string | null;
  deletedAt: string | null;
};

type PlaygroundFormData = {
  apiKey: string;
  schema: string;
  apiType: string;
};

// Custom hooks
const useApiKeys = () => {
  const {
    data,
    loading,
    error: apolloError,
  } = useFindManyRecords({
    objectNameSingular: CoreObjectNameSingular.ApiKey,
    fetchPolicy: 'cache-and-network',
  });

  const apiKeys = useMemo(() => {
    if (!data?.apiKeys?.edges) {
      return [];
    }

    // Filter for active API keys only (not revoked and not deleted)
    return data.apiKeys.edges
      .filter((edge: any) => !edge.node.revokedAt && !edge.node.deletedAt)
      .map((edge: any) => ({
        id: edge.node.id,
        name: edge.node.name,
        createdAt: edge.node.createdAt,
        updatedAt: edge.node.updatedAt,
        expiresAt: edge.node.expiresAt,
        revokedAt: edge.node.revokedAt,
        deletedAt: edge.node.deletedAt,
      })) as ApiKey[];
  }, [data]);

  // Convert ApolloError | undefined to Error | null
  const error = apolloError ? (apolloError as Error) : null;

  return { apiKeys, loading, error };
};

const usePlaygroundForm = () => {
  const [formData, setFormData] = useState<PlaygroundFormData>({
    apiKey: '',
    schema: 'core',
    apiType: 'rest',
  });

  const updateField = useCallback(
    (field: keyof PlaygroundFormData, value: string) => {
      setFormData(prev => ({ ...prev, [field]: value }));
    },
    [],
  );

  const handleLaunch = useCallback(() => {
    // TODO: Implement actual API playground launch logic
    console.warn('Launching API playground with:', formData);
  }, [formData]);

  return { formData, updateField, handleLaunch };
};

// Utility functions
const formatExpiration = (expiresAt: string | null): string => {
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

  return expirationDate.toLocaleDateString();
};

const formatCreatedDate = (createdAt: string): string => {
  return new Date(createdAt).toLocaleDateString();
};

// Components
const PlaygroundMockup = memo(() => (
  <Card className="border border-gray-200 bg-gradient-to-br from-slate-50 to-blue-50">
    <CardContent className="p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-400 rounded-full" />
          <div className="w-3 h-3 bg-yellow-400 rounded-full" />
          <div className="w-3 h-3 bg-green-400 rounded-full" />
          <span className="text-xs text-gray-500 ml-2">API Playground</span>
        </div>
        <Button size="sm" className="bg-blue-500 hover:bg-blue-600">
          <FaPlay className="h-3 w-3 mr-1" />
          Send API Request
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Code Editor Mock */}
        <div className="bg-slate-800 rounded-lg p-4 text-sm font-mono">
          <div className="text-green-400">GET</div>
          <div className="text-blue-300">
            https://api.twenty.com/rest/companies
          </div>
          <div className="text-gray-400 mt-2">
            <div>{'{'}</div>
            <div className="ml-2">"method": "GET",</div>
            <div className="ml-2">
              "headers":
              {'{'}
            </div>
            <div className="ml-4">"Authorization": "Bearer..."</div>
            <div className="ml-2">{'}'}</div>
            <div>{'}'}</div>
          </div>
        </div>

        {/* Response Mock */}
        <div className="bg-white border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 bg-purple-400 rounded-full" />
            <span className="text-sm text-gray-600">Find Many companies</span>
          </div>
          <div className="text-xs text-gray-500">
            <div>Status: 200 OK</div>
            <div className="mt-1">Response time: 142ms</div>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
));

PlaygroundMockup.displayName = 'PlaygroundMockup';

type PlaygroundControlsProps = {
  formData: PlaygroundFormData;
  updateField: (field: keyof PlaygroundFormData, value: string) => void;
  onLaunch: () => void;
};

const PlaygroundControls = memo<PlaygroundControlsProps>(
  ({ formData, updateField, onLaunch }) => (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
      <div className="space-y-2">
        <Label className="text-sm font-medium text-gray-700">API Key *</Label>
        <Input
          placeholder="Enter your API key"
          value={formData.apiKey}
          onChange={e => updateField('apiKey', e.target.value)}
          aria-label="API Key"
        />
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-medium text-gray-700">Schema</Label>
        <Select
          value={formData.schema}
          onValueChange={value => updateField('schema', value)}
        >
          <SelectTrigger aria-label="Schema">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="core">Core</SelectItem>
            <SelectItem value="metadata">Metadata</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-sm font-medium text-gray-700">API</Label>
        <Select
          value={formData.apiType}
          onValueChange={value => updateField('apiType', value)}
        >
          <SelectTrigger aria-label="API Type">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="rest">REST</SelectItem>
            <SelectItem value="graphql">GraphQL</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button onClick={onLaunch} className="bg-blue-600 hover:bg-blue-700">
        Launch
      </Button>
    </div>
  ),
);

PlaygroundControls.displayName = 'PlaygroundControls';

const PlaygroundSection = memo(() => {
  const { formData, updateField, handleLaunch } = usePlaygroundForm();

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-medium text-gray-900">Playground</h2>
        <p className="text-sm text-gray-500">
          Try your REST or GraphQL API playgrounds.
        </p>
      </div>

      <PlaygroundMockup />
      <PlaygroundControls
        formData={formData}
        updateField={updateField}
        onLaunch={handleLaunch}
      />
    </section>
  );
});

PlaygroundSection.displayName = 'PlaygroundSection';

type ApiKeyItemProps = {
  apiKey: ApiKey;
  onClick: (id: string) => void;
};

const ApiKeyItem = memo<ApiKeyItemProps>(({ apiKey, onClick }) => {
  const handleClick = useCallback(() => {
    onClick(apiKey.id);
  }, [apiKey.id, onClick]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleClick();
      }
    },
    [handleClick],
  );

  const expirationDisplay = useMemo(() => {
    const expiration = formatExpiration(apiKey.expiresAt);
    return expiration === 'Never'
      ? (
          <Badge variant="outline" className="text-gray-500">
            Never
          </Badge>
        )
      : (
          <span>{expiration}</span>
        );
  }, [apiKey.expiresAt]);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className="grid grid-cols-2 gap-4 py-3 px-4 border border-gray-200 rounded-md items-center cursor-pointer hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
      aria-label={`API Key: ${apiKey.name}`}
    >
      <div>
        <div className="text-sm font-medium text-gray-900">{apiKey.name}</div>
        <div className="text-xs text-gray-500">
          Created
          {' '}
          {formatCreatedDate(apiKey.createdAt)}
        </div>
      </div>
      <div className="text-sm text-gray-600">{expirationDisplay}</div>
    </div>
  );
});

ApiKeyItem.displayName = 'ApiKeyItem';

type ApiKeysListProps = {
  apiKeys: ApiKey[];
  loading: boolean;
  error: Error | null;
  onApiKeyClick: (id: string) => void;
  onCreateClick: () => void;
};

const ApiKeysList = memo<ApiKeysListProps>(
  ({ apiKeys, loading, error, onApiKeyClick }) => {
    if (loading) {
      return (
        <div
          className="text-center py-8"
          role="status"
          aria-label="Loading API keys"
        >
          <div className="text-gray-500">Loading API keys...</div>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-8" role="alert">
          <div className="text-red-500">
            Error loading API keys:
            {' '}
            {error.message}
          </div>
        </div>
      );
    }

    if (apiKeys.length === 0) {
      return (
        <div className="text-center py-8">
          <div className="text-gray-500">No active API keys found</div>
          <p className="text-sm text-gray-400 mt-1">
            Create your first API key to get started
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-2">
        {apiKeys.map(apiKey => (
          <ApiKeyItem key={apiKey.id} apiKey={apiKey} onClick={onApiKeyClick} />
        ))}
      </div>
    );
  },
);

ApiKeysList.displayName = 'ApiKeysList';

const ApiKeysSection = memo(() => {
  const router = useRouter();
  const { apiKeys, loading, error } = useApiKeys();

  const handleApiKeyClick = useCallback(
    (apiKeyId: string) => {
      router.push(`${routerPath.apiKeyDetail}/${apiKeyId}`);
    },
    [router],
  );

  const handleCreateClick = useCallback(() => {
    router.push(routerPath.createApiKey);
  }, [router]);

  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-lg font-medium text-gray-900">API keys</h2>
        <p className="text-sm text-gray-500">
          Active API keys created by you or your team.
        </p>
      </div>

      <div className="space-y-2">
        {/* Table Header */}
        <div className="grid grid-cols-2 gap-4 py-2 px-4 text-sm font-medium text-gray-500 border-b">
          <div>Name</div>
          <div>Expiration</div>
        </div>

        <ApiKeysList
          apiKeys={apiKeys}
          loading={loading}
          error={error}
          onApiKeyClick={handleApiKeyClick}
          onCreateClick={handleCreateClick}
        />
      </div>

      {/* Create API Key Button */}
      <Button
        variant="outline"
        className="w-full justify-center text-gray-600 hover:text-gray-900"
        onClick={handleCreateClick}
      >
        <FaPlus className="h-4 w-4 mr-2" />
        Create API key
      </Button>
    </section>
  );
});

ApiKeysSection.displayName = 'ApiKeysSection';

// Main component
export default function RefactoredApisPage() {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <header>
        <h1 className="text-2xl font-semibold text-gray-900">APIs</h1>
      </header>

      <PlaygroundSection />
      <ApiKeysSection />
    </div>
  );
}
