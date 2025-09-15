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
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { FaPlay, FaPlus } from 'react-icons/fa6';

type ApiKey = {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  expiresAt: string | null;
  revokedAt: string | null;
  deletedAt: string | null;
};

export default function ApisPage() {
  const router = useRouter();
  const [apiKey, setApiKey] = useState('');
  const [schema, setSchema] = useState('core');
  const [apiType, setApiType] = useState('rest');

  const searchParams = useSearchParams();

  // Check for new token on component mount
  useEffect(() => {
    const showToken = searchParams.get('showToken');
    if (showToken === 'true') {
      const token = sessionStorage.getItem('newApiKeyToken');
      const name = sessionStorage.getItem('newApiKeyName');

      if (token && name) {
        // Clear from sessionStorage after displaying
        sessionStorage.removeItem('newApiKeyToken');
        sessionStorage.removeItem('newApiKeyName');

        // Remove query parameter from URL
        const url = new URL(window.location.href);
        url.searchParams.delete('showToken');
        window.history.replaceState({}, '', url.toString());
      }
    }
  }, [searchParams]);

  const { data, loading, error } = useFindManyRecords({
    objectNameSingular: CoreObjectNameSingular.ApiKey,
    fetchPolicy: 'cache-and-network', // Luôn fetch từ network để đảm bảo dữ liệu mới nhất
  });
  console.warn('🚀 ~ ApisPage ~ data:', data);
  console.warn('🚀 ~ ApisPage ~ loading:', loading);
  console.warn('🚀 ~ ApisPage ~ error:', error);

  // Transform real data to match our component structure
  const apiKeys = useMemo(() => {
    if (!data?.apiKeys?.edges) {
      console.warn('No data.apiKeys.edges found:', data);
      return [];
    }

    console.warn('Raw data edges:', data.apiKeys.edges);

    // Filter for active API keys only (not revoked and not deleted)
    const activeKeys = data.apiKeys.edges
      .filter((edge: any) => !edge.node.revokedAt && !edge.node.deletedAt)
      .map((edge: any) => ({
        id: edge.node.id,
        name: edge.node.name,
        createdAt: edge.node.createdAt,
        updatedAt: edge.node.updatedAt,
        expiresAt: edge.node.expiresAt,
        revokedAt: edge.node.revokedAt,
        deletedAt: edge.node.deletedAt,
      }));

    console.warn('Filtered active API keys:', activeKeys);
    return activeKeys;
  }, [data]);

  const handleApiKeyClick = (apiKeyId: string) => {
    router.push(`${routerPath.apiKeyDetail}/${apiKeyId}`);
  };

  const handleLaunch = () => {
    console.warn('Launching API playground with:', { apiKey, schema, apiType });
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

    return expirationDate.toLocaleDateString();
  };

  const formatCreatedDate = (createdAt: string) => {
    return new Date(createdAt).toLocaleDateString();
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <h1 className="text-2xl font-semibold text-gray-900">APIs</h1>

      {/* Playground Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-medium text-gray-900">Playground</h2>
        <p className="text-sm text-gray-500">
          Try your REST or GraphQL API playgrounds.
        </p>

        {/* Playground Visual */}
        <Card className="border border-gray-200 bg-gradient-to-br from-slate-50 to-blue-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                <span className="text-xs text-gray-500 ml-2">
                  API Playground
                </span>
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
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  <span className="text-sm text-gray-600">
                    Find Many companies
                  </span>
                </div>
                <div className="text-xs text-gray-500">
                  <div>Status: 200 OK</div>
                  <div className="mt-1">Response time: 142ms</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* API Testing Controls */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">
              API Key *
            </Label>
            <Input
              placeholder="Enter your API key"
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">Schema</Label>
            <Select value={schema} onValueChange={setSchema}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="core">Core</SelectItem>
                <SelectItem value="metadata">metadata</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-medium text-gray-700">API</Label>
            <Select value={apiType} onValueChange={setApiType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="rest">REST</SelectItem>
                <SelectItem value="graphql">GraphQL</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            onClick={handleLaunch}
            className="bg-blue-600 hover:bg-blue-700"
          >
            Launch
          </Button>
        </div>
      </div>

      {/* API Keys Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-medium text-gray-900">API keys</h2>
        <p className="text-sm text-gray-500">
          Active API keys created by you or your team.
        </p>

        {/* API Keys Table */}
        <div className="space-y-2">
          {/* Table Header */}
          <div className="grid grid-cols-2 gap-4 py-2 px-4 text-sm font-medium text-gray-500 border-b">
            <div>Name</div>
            <div>Expiration</div>
          </div>

          {/* Loading State */}
          {loading && (
            <div className="text-center py-8">
              <div className="text-gray-500">Loading API keys...</div>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="text-center py-8">
              <div className="text-red-500">
                Error loading API keys:
                {error.message}
              </div>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && data?.apiKeys && apiKeys.length === 0 && (
            <div className="text-center py-8">
              <div className="text-gray-500">No active API keys found</div>
              <p className="text-sm text-gray-400 mt-1">
                Create your first API key to get started
              </p>
            </div>
          )}

          {/* API Keys List */}
          {!loading
            && !error
            && apiKeys.map((key: ApiKey) => (
              <div
                key={key.id}
                role="button"
                tabIndex={0}
                onClick={() => handleApiKeyClick(key.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleApiKeyClick(key.id);
                  }
                }}
                className="grid grid-cols-2 gap-4 py-3 px-4 border border-gray-200 rounded-md items-center cursor-pointer hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    {key.name}
                  </div>
                  <div className="text-xs text-gray-500">
                    Created
                    {' '}
                    {formatCreatedDate(key.createdAt)}
                  </div>
                </div>
                <div className="text-sm text-gray-600">
                  {formatExpiration(key.expiresAt) === 'Never'
                    ? (
                        <Badge variant="outline" className="text-gray-500">
                          Never
                        </Badge>
                      )
                    : (
                        <span>{formatExpiration(key.expiresAt)}</span>
                      )}
                </div>
              </div>
            ))}
        </div>

        {/* Create API Key Button */}
        <Button
          variant="outline"
          className="w-full justify-center text-gray-600 hover:text-gray-900"
          onClick={() => router.push(routerPath.createApiKey)}
        >
          <FaPlus className="h-4 w-4 mr-2" />
          Create API key
        </Button>
      </div>
    </div>
  );
}
