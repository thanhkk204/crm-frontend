'use client';

import { DeleteConfirmationModal } from '@/components/modal/actions/delete-confirmation-modal';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/shadcn-ui/dropdown-menu';
import { routerPath } from '@/configs/router-path';
import { AlertCircle, CheckCircle2, Clock, Globe, MoreVertical, Plus, Trash2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

type WebhookStatus = 'active' | 'inactive' | 'error';

type Webhook = {
  id: string;
  url: string;
  description: string;
  status: WebhookStatus;
  createdAt: string;
};

export default function WebhooksPage() {
  const router = useRouter();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [webhookToDelete, setWebhookToDelete] = useState<Webhook | null>(null);

  const [webhooks, setWebhooks] = useState<Webhook[]>([
    {
      id: '1',
      url: 'https://api.example.com/webhooks/orders',
      description: 'Order notifications',
      status: 'active',
      createdAt: '2024-01-15',
    },
    {
      id: '2',
      url: 'https://hooks.slack.com/services/T00000000/B00000000/XXXXXXXXXXXXXXXXXXXXXXXX',
      description: 'Slack notifications',
      status: 'active',
      createdAt: '2024-01-10',
    },
    {
      id: '3',
      url: 'https://api.broken-service.com/webhook',
      description: 'Failed integration',
      status: 'error',
      createdAt: '2024-01-05',
    },
  ]);

  const handleDeleteClick = (webhook: Webhook) => {
    setWebhookToDelete(webhook);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (webhookToDelete) {
      setWebhooks(webhooks.filter(webhook => webhook.id !== webhookToDelete.id));
      setDeleteModalOpen(false);
      setWebhookToDelete(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteModalOpen(false);
    setWebhookToDelete(null);
  };

  const getStatusBadge = (status: WebhookStatus) => {
    switch (status) {
      case 'active':
        return (
          <Badge className="bg-green-50 text-green-700 hover:bg-green-50 hover:text-green-700 flex items-center gap-1">
            <CheckCircle2 className="h-3 w-3" />
            Active
          </Badge>
        );
      case 'inactive':
        return (
          <Badge variant="outline" className="text-gray-500 flex items-center gap-1">
            <Clock className="h-3 w-3" />
            Inactive
          </Badge>
        );
      case 'error':
        return (
          <Badge className="bg-red-50 text-red-700 hover:bg-red-50 hover:text-red-700 flex items-center gap-1">
            <AlertCircle className="h-3 w-3" />
            Error
          </Badge>
        );
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <h1 className="text-2xl font-semibold text-gray-900">Webhooks</h1>

      {/* Webhooks Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-medium text-gray-900">Webhooks</h2>
        <p className="text-sm text-gray-500">Establish Webhook endpoints for notifications on asynchronous events.</p>

        {/* Webhooks Table */}
        <div className="space-y-2">
          {/* Table Header */}
          <div className="grid grid-cols-4 gap-4 py-2 px-4 text-sm font-medium text-gray-500 border-b">
            <div>URL</div>
            <div>Description</div>
            <div>Status</div>
            <div></div>
          </div>

          {/* Webhooks List */}
          {webhooks.map(webhook => (
            <div
              key={webhook.id}
              className="grid grid-cols-4 gap-4 py-3 px-4 border border-gray-200 rounded-md items-center"
            >
              <div>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-gray-400" />
                  <div className="text-sm font-medium text-gray-900 truncate" title={webhook.url}>
                    {webhook.url.length > 40 ? `${webhook.url.substring(0, 40)}...` : webhook.url}
                  </div>
                </div>
                <div className="text-xs text-gray-500 ml-6">
                  Created
                  {webhook.createdAt}
                </div>
              </div>
              <div className="text-sm text-gray-600">{webhook.description}</div>
              <div>{getStatusBadge(webhook.status)}</div>
              <div className="flex justify-end">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem
                      className="text-red-600 focus:text-red-600"
                      onClick={() => handleDeleteClick(webhook)}
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          ))}
        </div>

        {/* Create Webhook Button */}
        <Button
          variant="outline"
          className="w-full justify-center text-gray-600 hover:text-gray-900"
          onClick={() => router.push(routerPath.createWebhook)}
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Webhook
        </Button>
      </div>

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={deleteModalOpen}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        title="Delete Webhook"
        description="Are you sure you want to delete this webhook? This action cannot be undone and will stop sending events to"
        itemName={webhookToDelete?.url}
      />
    </div>
  );
}
