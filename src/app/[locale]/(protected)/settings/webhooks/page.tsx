'use client';

import { useMutation } from '@apollo/client';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Globe,
  MoreVertical,
  Plus,
  Trash2,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { DeleteConfirmationModal } from '@/components/modal/actions/delete-confirmation-modal';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/shadcn-ui/dropdown-menu';
import { routerPath } from '@/configs/router-path';
import { useDeleteOneRecordMutation } from '@/hooks/object-record/use-delete-one-record-mutation';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { CoreObjectNameSingular } from '@/types/graphql';

type WebhookStatus = 'active' | 'inactive' | 'error';

type Webhook = {
  id: string;
  targetUrl: string;
  description: string;
  operations: string[];
  secret: string;
  status: WebhookStatus;
  createdAt: string;
  updatedAt: string;
};

export default function WebhooksPage() {
  const router = useRouter();
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [webhookToDelete, setWebhookToDelete] = useState<Webhook | null>(null);

  // Fetch real webhook data from API
  const { data, loading, error, refetch } = useFindManyRecords({
    objectNameSingular: CoreObjectNameSingular.Webhook,
    fetchPolicy: 'cache-and-network', // Always fetch from network to ensure latest data
  });

  // Set up delete mutation
  const { deleteOneRecordMutation } = useDeleteOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.Webhook,
  });
  const [deleteRecord] = useMutation(deleteOneRecordMutation);

  // Transform real data to match our component structure
  const webhooks = useMemo(() => {
    if (!data?.webhooks?.edges) {
      console.warn('No data.webhooks.edges found:', data);
      return [];
    }

    // Filter for active webhooks only (not deleted)
    const activeWebhooks = data.webhooks.edges
      .filter((edge: any) => !edge.node.deletedAt)
      .map((edge: any) => ({
        id: edge.node.id,
        targetUrl: edge.node.targetUrl,
        description: edge.node.description || '',
        operations: edge.node.operations || [],
        secret: edge.node.secret || '',
        status: 'active' as WebhookStatus, // For now, assume all active webhooks are working
        createdAt: edge.node.createdAt,
        updatedAt: edge.node.updatedAt,
      }));

    return activeWebhooks;
  }, [data]);

  const handleWebhookClick = (webhookId: string) => {
    router.push(`${routerPath.webhookDetail}/${webhookId}`);
  };

  const handleDeleteClick = (webhook: Webhook) => {
    setWebhookToDelete(webhook);
    setDeleteModalOpen(true);
  };
  const handleConfirmDelete = async () => {
    if (webhookToDelete) {
      try {
        await deleteRecord({
          variables: {
            idToDelete: webhookToDelete.id,
          },
        });

        toast.success('Webhook deleted successfully');

        // Refetch the webhook list to update the UI
        refetch();

        setDeleteModalOpen(false);
        setWebhookToDelete(null);
      } catch (error) {
        console.error('Error deleting webhook:', error);
        toast.error('Failed to delete webhook');
      }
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
          <Badge
            variant="outline"
            className="text-gray-500 flex items-center gap-1"
          >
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
  const formatCreatedDate = (createdAt: string) => {
    return new Date(createdAt).toLocaleDateString();
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <h1 className="text-2xl font-semibold text-gray-900">Webhooks</h1>

      {/* Webhooks Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-medium text-gray-900">Webhooks</h2>
        <p className="text-sm text-gray-500">
          Establish Webhook endpoints for notifications on asynchronous events.
        </p>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-8">
            <div className="text-sm text-gray-500">Loading webhooks...</div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-8">
            <div className="text-sm text-red-500">
              Error loading webhooks:
              {error.message}
            </div>
          </div>
        )}

        {/* Webhooks Table */}
        {!loading && !error && (
          <div className="space-y-2">
            {/* Table Header */}
            <div className="grid grid-cols-4 gap-4 py-2 px-4 text-sm font-medium text-gray-500 border-b">
              <div>URL</div>
              <div>Description</div>
              <div>Status</div>
              <div></div>
            </div>

            {/* Webhooks List */}
            {webhooks.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-sm text-gray-500">No webhooks found</div>
              </div>
            ) : (
              webhooks.map(webhook => (
                <div
                  key={webhook.id}
                  className="grid grid-cols-4 gap-4 py-3 px-4 border border-gray-200 rounded-md items-center hover:bg-gray-50 cursor-pointer transition-colors"
                  onClick={() => handleWebhookClick(webhook.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      handleWebhookClick(webhook.id);
                      e.preventDefault();
                    }
                  }}
                  role="button"
                  tabIndex={0}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-gray-400" />
                      <div
                        className="text-sm font-medium text-gray-900 truncate"
                        title={webhook.targetUrl}
                      >
                        {webhook.targetUrl.length > 40
                          ? `${webhook.targetUrl.substring(0, 40)}...`
                          : webhook.targetUrl}
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 ml-6">
                      Created
                      {' '}
                      {formatCreatedDate(webhook.createdAt)}
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    {webhook.description}
                  </div>
                  <div>{getStatusBadge(webhook.status)}</div>
                  <div className="flex justify-end">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={e => e.stopPropagation()} // Prevent row click when clicking menu
                        >
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          className="text-red-600 focus:text-red-600"
                          onClick={(e) => {
                            e.stopPropagation(); // Prevent row click
                            handleDeleteClick(webhook);
                          }}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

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
        itemName={webhookToDelete?.targetUrl}
      />
    </div>
  );
}
