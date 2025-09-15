'use client';

import { useFormik } from 'formik';
import { useState } from 'react';
import {
  FaBuilding,
  FaCalendar,
  FaEye,
  FaHeart,
  FaPhone,
  FaPlus,
  FaRotate,
  FaStar,
  FaUserSecret,
} from 'react-icons/fa6';
import { FcSettings, FcViewDetails } from 'react-icons/fc';
import {
  FiEyeOff,
  FiFileText,
  FiMessageSquare,
  FiTrash2,
} from 'react-icons/fi';
import { LuWebhook } from 'react-icons/lu';
import { toast } from 'sonner';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { SearchableSelect } from '@/components/searchable-select/searchable-select';
import { Button } from '@/components/shadcn-ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/shadcn-ui/card';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import { Textarea } from '@/components/shadcn-ui/textarea';

const objectOptions = [
  {
    value: 'all-objects',
    label: 'All Objects',
    icon: <FaStar className="h-4 w-4" />,
  },
  {
    value: 'favorites',
    label: 'Favorites',
    icon: <FaHeart className="h-4 w-4" />,
  },
  {
    value: 'message-channel',
    label: 'Message Channel Message Associations',
    icon: <FiMessageSquare className="h-4 w-4" />,
  },
  {
    value: 'webhooks',
    label: 'Webhooks',
    icon: <LuWebhook className="h-4 w-4" />,
  },
  {
    value: 'view-fields',
    label: 'View Fields',
    icon: <FcViewDetails className="h-4 w-4" />,
  },
  {
    value: 'companies',
    label: 'Companies',
    icon: <FaBuilding className="h-4 w-4" />,
  },
  {
    value: 'contacts',
    label: 'Contacts',
    icon: <FaUserSecret className="h-4 w-4" />,
  },
  { value: 'deals', label: 'Deals', icon: <FiFileText className="h-4 w-4" /> },
  { value: 'tasks', label: 'Tasks', icon: <FaCalendar className="h-4 w-4" /> },
  { value: 'calls', label: 'Calls', icon: <FaPhone className="h-4 w-4" /> },
  {
    value: 'settings',
    label: 'Settings',
    icon: <FcSettings className="h-4 w-4" />,
  },
];

const actionOptions = [
  {
    value: 'all-actions',
    label: 'All Actions',
    icon: <FaStar className="h-4 w-4" />,
  },
  { value: 'created', label: 'Created', icon: <FaPlus className="h-4 w-4" /> },
  {
    value: 'updated',
    label: 'Updated',
    icon: <FaRotate className="h-4 w-4" />,
  },
  {
    value: 'deleted',
    label: 'Deleted',
    icon: <FiTrash2 className="h-4 w-4" />,
  },
];

type FilterRow = {
  id: number;
  object: string;
  action: string;
};

type WebhookFormData = {
  targetUrl: string;
  description: string;
  secret: string;
};

type WebhookFormProps = {
  initialData?: WebhookFormData & { operations?: string[] };
  onSubmit: (data: WebhookFormData & { operations: string[] }) => Promise<void>;
  onCancel: () => void;
  isEditing?: boolean;
  isSubmitting?: boolean;
  readOnly?: boolean;
  showSecret?: boolean;
};

// Helper function to transform operations to filter rows
const transformOperationsToFilterRows = (operations: string[]): FilterRow[] => {
  if (!operations || operations.length === 0) {
    return [{ id: 1, object: 'all-objects', action: 'all-actions' }];
  }

  // Handle wildcard cases - both "*" and "*.*" mean all objects, all actions
  if (operations.includes('*') || operations.includes('*.*')) {
    return [{ id: 1, object: 'all-objects', action: 'all-actions' }];
  }

  const filterRows: FilterRow[] = [];
  let id = 1;

  operations.forEach((operation) => {
    if (operation === '*.*') {
      // All objects, all actions (explicit dot notation)
      filterRows.push({
        id: id++,
        object: 'all-objects',
        action: 'all-actions',
      });
    } else if (operation.startsWith('*.')) {
      // All objects, specific action
      const action = operation.replace('*.', '');
      filterRows.push({ id: id++, object: 'all-objects', action });
    } else if (operation.endsWith('.*')) {
      // Specific object, all actions
      const object = operation.replace('.*', '');
      filterRows.push({ id: id++, object, action: 'all-actions' });
    } else {
      // Specific object and action
      const [object, action] = operation.split('.');
      filterRows.push({
        id: id++,
        object: object || 'all-objects',
        action: action || 'all-actions',
      });
    }
  });

  return filterRows.length > 0
    ? filterRows
    : [{ id: 1, object: 'all-objects', action: 'all-actions' }];
};

// Helper function to transform filter rows to operations
const transformFiltersToOperations = (filterRows: FilterRow[]): string[] => {
  const operations: string[] = [];

  for (const row of filterRows) {
    if (row.object === 'all-objects' && row.action === 'all-actions') {
      return ['*.*']; // If all objects and all actions, return wildcard with dot notation
    }

    if (row.object === 'all-objects') {
      // For all objects with specific action
      if (row.action === 'created') {
        operations.push('*.created');
      } else if (row.action === 'updated') {
        operations.push('*.updated');
      } else if (row.action === 'deleted') {
        operations.push('*.deleted');
      } else {
        operations.push('*.*'); // all-actions fallback
      }
    } else if (row.action === 'all-actions') {
      // For specific object with all actions
      operations.push(`${row.object}.*`);
    } else {
      // Specific object and action
      operations.push(`${row.object}.${row.action}`);
    }
  }
  return [...new Set(operations)]; // Remove duplicates
};

export default function WebhookForm({
  initialData,
  onSubmit,
  onCancel,
  isEditing = false,
  isSubmitting = false,
  readOnly = false,
  showSecret = false,
}: WebhookFormProps) {
  // Initialize filter rows based on initial data
  const initialFilterRows = initialData?.operations
    ? transformOperationsToFilterRows(initialData.operations)
    : [{ id: 1, object: 'all-objects', action: 'all-actions' }];

  const [filterRows, setFilterRows] = useState<FilterRow[]>(initialFilterRows);
  const [localShowSecret, setLocalShowSecret] = useState(false);

  const formik = useFormik({
    initialValues: {
      targetUrl: initialData?.targetUrl || '',
      description: initialData?.description || '',
      secret: initialData?.secret || '',
    },
    validationSchema: toFormikValidationSchema(
      z.object({
        targetUrl: z
          .string()
          .min(1, 'Endpoint URL is required')
          .regex(
            /^([a-z0-9]([a-z0-9\-]{0,61}[a-z0-9])?\.)+[a-z]{2,}(\/.*)?$/i,
            'Please enter a valid domain (e.g., example.com or api.example.com/webhooks)',
          ),
        description: z.string().optional(),
        secret: z.string().optional(),
      }),
    ),
    onSubmit: async (values) => {
      try {
        const operations = transformFiltersToOperations(filterRows);
        await onSubmit({
          ...values,
          operations,
        });
      } catch (error) {
        console.error('Error submitting webhook form:', error);
        toast.error(
          `Failed to ${isEditing ? 'update' : 'create'} webhook. Please try again.`,
        );
      }
    },
  });

  const addFilterRow = () => {
    const newId = Math.max(...filterRows.map(row => row.id)) + 1;
    setFilterRows([
      ...filterRows,
      { id: newId, object: 'all-objects', action: 'all-actions' },
    ]);
  };

  const removeFilterRow = (id: number) => {
    if (filterRows.length > 1) {
      setFilterRows(filterRows.filter(row => row.id !== id));
    }
  };

  const updateFilterRow = (
    id: number,
    field: 'object' | 'action',
    value: string,
  ) => {
    setFilterRows(
      filterRows.map(row =>
        row.id === id ? { ...row, [field]: value } : row,
      ),
    );
  };

  if (readOnly) {
    return (
      <div className="space-y-6">
        {/* Basic Information - Read Only */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Information</CardTitle>
            <CardDescription>
              Basic configuration and metadata for this webhook
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label className="text-sm font-medium text-gray-700">
                Endpoint URL
              </Label>
              <div className="mt-1 p-3 bg-gray-50 rounded-md border">
                <div className="text-sm font-mono break-all">
                  {formik.values.targetUrl}
                </div>
              </div>
            </div>

            <div>
              <Label className="text-sm font-medium text-gray-700">
                Description
              </Label>
              <div className="mt-1 p-3 bg-gray-50 rounded-md border">
                <div className="text-sm">
                  {formik.values.description || 'No description provided'}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Operations - Read Only */}
        <Card>
          <CardHeader>
            <CardTitle>Event Operations</CardTitle>
            <CardDescription>
              Object operations that trigger this webhook
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filterRows.map(row => (
                <div
                  key={row.id}
                  className="flex items-center gap-3 p-3 bg-gray-50 rounded-md border"
                >
                  <div className="flex-1 flex items-center gap-2">
                    {
                      objectOptions.find(opt => opt.value === row.object)
                        ?.icon
                    }
                    <span className="text-sm font-medium">
                      {objectOptions.find(opt => opt.value === row.object)
                        ?.label || row.object}
                    </span>
                  </div>
                  <div className="flex-1 flex items-center gap-2">
                    {
                      actionOptions.find(opt => opt.value === row.action)
                        ?.icon
                    }
                    <span className="text-sm font-medium">
                      {actionOptions.find(opt => opt.value === row.action)
                        ?.label || row.action}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Security - Read Only */}
        <Card>
          <CardHeader>
            <CardTitle>Security</CardTitle>
            <CardDescription>
              Secret used for webhook signature verification
            </CardDescription>
          </CardHeader>
          {' '}
          <CardContent>
            <div>
              <Label className="text-sm font-medium text-gray-700">
                Webhook Secret
              </Label>
              <div className="mt-1 p-3 bg-gray-50 rounded-md border">
                <div className="text-sm font-mono">
                  {formik.values.secret
                    ? showSecret
                      ? formik.values.secret
                      : '•'.repeat(32)
                    : 'No secret configured'}
                </div>
              </div>
              {formik.values.secret && (
                <div className="mt-2 text-xs text-gray-500">
                  Use this secret to verify webhook signatures in your
                  application
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
          <CardDescription>
            Configure the basic settings for your webhook
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="targetUrl">Endpoint URL *</Label>
            <Input
              id="targetUrl"
              name="targetUrl"
              type="text"
              placeholder="example.com/webhook or api.example.com/webhooks"
              value={formik.values.targetUrl}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={
                formik.touched.targetUrl && formik.errors.targetUrl
                  ? 'border-red-500'
                  : ''
              }
            />
            {formik.touched.targetUrl && formik.errors.targetUrl && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.targetUrl}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              placeholder="Optional description for this webhook"
              value={formik.values.description}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Event Filters */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Event Operations</CardTitle>
              <CardDescription>
                Configure which object operations trigger this webhook
              </CardDescription>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addFilterRow}
            >
              <FaPlus className="h-4 w-4 mr-2" />
              Add Filter
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filterRows.map(row => (
              <div key={row.id} className="flex items-center gap-3">
                <div className="flex-1">
                  <SearchableSelect
                    options={objectOptions}
                    value={row.object}
                    onValueChange={value =>
                      updateFilterRow(row.id, 'object', value)}
                    placeholder="Select object..."
                  />
                </div>
                <div className="flex-1">
                  <SearchableSelect
                    options={actionOptions}
                    value={row.action}
                    onValueChange={value =>
                      updateFilterRow(row.id, 'action', value)}
                    placeholder="Select action..."
                  />
                </div>

                {filterRows.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFilterRow(row.id)}
                    className="text-red-600 hover:text-red-700 p-2"
                  >
                    <FiTrash2 className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Security */}
      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
          <CardDescription>
            Configure security settings for your webhook
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div>
            <Label htmlFor="secret">Webhook Secret</Label>
            {' '}
            <div className="relative">
              <Input
                id="secret"
                name="secret"
                type={localShowSecret ? 'text' : 'password'}
                placeholder="Optional secret for request signing"
                value={formik.values.secret}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                className="pr-10"
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3"
                onClick={() => setLocalShowSecret(!localShowSecret)}
              >
                {localShowSecret
                  ? (
                      <FiEyeOff className="h-4 w-4" />
                    )
                  : (
                      <FaEye className="h-4 w-4" />
                    )}
              </Button>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              Used to sign webhook payloads for security verification
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Submit Buttons */}
      <div className="flex gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting
            ? isEditing
              ? 'Updating...'
              : 'Creating...'
            : isEditing
              ? 'Update Webhook'
              : 'Create Webhook'}
        </Button>
      </div>
    </form>
  );
}
