'use client';

import { SearchableSelect } from '@/components/searchable-select/searchable-select';
import { Button } from '@/components/shadcn-ui/button';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import { Textarea } from '@/components/shadcn-ui/textarea';
import { routerPath } from '@/configs/router-path';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { FaBuilding, FaCalendar, FaEye, FaHeart, FaPhone, FaPlus, FaRotate, FaStar, FaUserSecret } from 'react-icons/fa6';
import { FcSettings, FcViewDetails } from 'react-icons/fc';
import { FiEyeOff, FiFileText, FiMessageSquare, FiTrash2 } from 'react-icons/fi';
import { LuWebhook } from 'react-icons/lu';

const objectOptions = [
  { value: 'all-objects', label: 'All Objects', icon: <FaStar className="h-4 w-4" /> },
  { value: 'favorites', label: 'Favorites', icon: <FaHeart className="h-4 w-4" /> },
  {
    value: 'message-channel',
    label: 'Message Channel Message Associations',
    icon: <FiMessageSquare className="h-4 w-4" />,
  },
  { value: 'webhooks', label: 'Webhooks', icon: <LuWebhook className="h-4 w-4" /> },
  { value: 'view-fields', label: 'View Fields', icon: <FcViewDetails className="h-4 w-4" /> },
  { value: 'companies', label: 'Companies', icon: <FaBuilding className="h-4 w-4" /> },
  { value: 'contacts', label: 'Contacts', icon: <FaUserSecret className="h-4 w-4" /> },
  { value: 'deals', label: 'Deals', icon: <FiFileText className="h-4 w-4" /> },
  { value: 'tasks', label: 'Tasks', icon: <FaCalendar className="h-4 w-4" /> },
  { value: 'calls', label: 'Calls', icon: <FaPhone className="h-4 w-4" /> },
  { value: 'settings', label: 'Settings', icon: <FcSettings className="h-4 w-4" /> },
];

const actionOptions = [
  { value: 'all-actions', label: 'All Actions', icon: <FaStar className="h-4 w-4" /> },
  { value: 'created', label: 'Created', icon: <FaPlus className="h-4 w-4" /> },
  { value: 'updated', label: 'Updated', icon: <FaRotate className="h-4 w-4" /> },
  { value: 'deleted', label: 'Deleted', icon: <FiTrash2 className="h-4 w-4" /> },
];

type FilterRow = {
  id: number;
  object: string;
  action: string;
};

export default function CreateWebhookPage() {
  const router = useRouter();
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');
  const [filterRows, setFilterRows] = useState<FilterRow[]>([
    { id: 1, object: 'all-objects', action: 'all-actions' },
  ]);
  const [secret, setSecret] = useState('');
  const [showSecret, setShowSecret] = useState(false);
  const handleObjectChange = (rowId: number, value: string) => {
    setFilterRows((prev) => {
      const newRows = prev.map(row =>
        row.id === rowId ? { ...row, object: value } : row,
      );

      // If "all-objects" is selected, remove all other rows
      if (value === 'all-objects') {
        return [{ id: rowId, object: value, action: 'all-actions' }];
      }

      return newRows;
    });
  };

  const handleActionChange = (rowId: number, value: string) => {
    setFilterRows(prev =>
      prev.map(row =>
        row.id === rowId ? { ...row, action: value } : row,
      ),
    );
  };

  const addNewRow = () => {
    const newId = Math.max(...filterRows.map(row => row.id)) + 1;
    setFilterRows(prev => [...prev, { id: newId, object: '', action: 'all-actions' }]);
  };

  const removeRow = (rowId: number) => {
    if (filterRows.length > 1) {
      setFilterRows(prev => prev.filter(row => row.id !== rowId));
    }
  };

  const hasAllObjects = filterRows.some(row => row.object === 'all-objects');
  const handleSave = () => {
    // Prepare final data based on selections
    const finalFilters = filterRows.map(row => ({
      object: row.object,
      action: row.action,
    }));

    console.error('Creating webhook:', {
      url,
      description,
      filters: finalFilters,
      secret,
    });
    router.push(routerPath.settingWebhooks);
  };

  const handleDelete = () => {
    // Handle delete action (for editing existing webhooks)
    console.error('Deleting webhook');
    router.push(routerPath.settingWebhooks);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <h1 className="text-2xl font-semibold text-gray-900">New Webhook</h1>

      <div className="space-y-6">
        {/* Endpoint URL */}
        <div className="space-y-2">
          <Label htmlFor="url" className="text-base font-medium text-gray-900">
            Endpoint URL
          </Label>
          <p className="text-sm text-gray-500">We will send POST requests to this endpoint for every new event</p>
          <Input id="url" placeholder="URL" className="mt-1" value={url} onChange={e => setUrl(e.target.value)} />
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description" className="text-base font-medium text-gray-900">
            Description
          </Label>
          <p className="text-sm text-gray-500">An optional description</p>
          {' '}
          <Textarea
            id="description"
            placeholder="Write a description"
            className="mt-1 min-h-[100px]"
            value={description}
            onChange={e => setDescription(e.target.value)}
          />
        </div>

        {/* Filters */}
        <div className="space-y-4">
          <div>
            <Label className="text-base font-medium text-gray-900">Filters</Label>
            <p className="text-sm text-gray-500">Select the events you wish to send to this endpoint</p>
          </div>
          {' '}
          <div className="space-y-3">
            {filterRows.map(row => (
              <div key={row.id} className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border border-gray-200 rounded-lg">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-700">Objects</Label>
                  <SearchableSelect
                    options={objectOptions}
                    value={row.object}
                    onValueChange={value => handleObjectChange(row.id, value)}
                    placeholder="Select objects..."
                    searchPlaceholder="Search"
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium text-gray-700">Actions</Label>
                    {filterRows.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeRow(row.id)}
                        className="text-red-600 hover:text-red-800 h-6 w-6 p-0"
                      >
                        <FiTrash2 className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                  <SearchableSelect
                    options={actionOptions}
                    value={row.action}
                    onValueChange={value => handleActionChange(row.id, value)}
                    placeholder="Select actions..."
                    searchPlaceholder="Search"
                  />
                </div>
              </div>
            ))}

            {!hasAllObjects && (
              <Button
                type="button"
                variant="outline"
                onClick={addNewRow}
                className="w-full border-dashed border-2"
              >
                <FaPlus className="h-4 w-4 mr-2" />
                Add another filter
              </Button>
            )}
          </div>
        </div>

        {/* Secret */}
        <div className="space-y-2">
          <Label htmlFor="secret" className="text-base font-medium text-gray-900">
            Secret
          </Label>
          <p className="text-sm text-gray-500">
            Optional: Define a secret string that we will include in every webhook. Use this to authenticate and verify
            the webhook upon receipt.
          </p>
          <div className="relative">
            <Input
              id="secret"
              type={showSecret ? 'text' : 'password'}
              placeholder="Write a secret"
              className="mt-1 pr-10"
              value={secret}
              onChange={e => setSecret(e.target.value)}
            />
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
              onClick={() => setShowSecret(!showSecret)}
            >
              {showSecret ? <FiEyeOff className="h-4 w-4 text-gray-400" /> : <FaEye className="h-4 w-4 text-gray-400" />}
            </Button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end space-x-3 pt-4">
          <Button variant="outline" onClick={() => router.push(routerPath.settingWebhooks)}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save</Button>
        </div>

        {/* Danger Zone */}
        <div className="border-t pt-6 mt-8">
          <div className="space-y-4">
            <div>
              <Label className="text-base font-medium text-gray-900">Danger zone</Label>
              <p className="text-sm text-gray-500">Delete this integration</p>
            </div>
            <Button variant="destructive" onClick={handleDelete} className="flex items-center gap-2">
              <FiTrash2 className="h-4 w-4" />
              Delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
