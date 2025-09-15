'use client';

import type { ObjectRecord } from '@/types/graphql/record/ObjectRecord';
import { useMutation } from '@apollo/client';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Copy,
  Edit,
  Eye,
  EyeOff,
  Globe,
} from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import WebhookForm from '@/components/settings/webhooks/webhook-form';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/shadcn-ui/card';
import { Label } from '@/components/shadcn-ui/label';
import { routerPath } from '@/configs/router-path';
import { useFindOneRecord } from '@/hooks/object-record/use-find-one-record';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';

type WebhookStatus = 'active' | 'inactive' | 'error';

type WebhookRecord = {
  targetUrl: string;
  description: string;
  operations: string[];
  secret: string;
  createdAt: string;
  updatedAt: string;
} & ObjectRecord;

export default function WebhookDetailPage() {
  const router = useRouter();
  const params = useParams();
  const webhookId = params.id as string;
  const [isEditing, setIsEditing] = useState(false);
  const [showSecret, setShowSecret] = useState(false);
  const [secretCopied, setSecretCopied] = useState(false);
  // Fetch webhook details using the webhookId
  const {
    record: webhook,
    loading,
    error,
  } = useFindOneRecord<WebhookRecord>({
    objectNameSingular: CoreObjectNameSingular.Webhook,
    objectRecordId: webhookId,
  });

  // Update webhook mutation
  const { updateOneRecordMutation } = useUpdateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.Webhook,
  });

  const [updateWebhook, { loading: isUpdating }] = useMutation(
    updateOneRecordMutation,
  );

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };
  const handleUpdateWebhook = async (data: {
    targetUrl: string;
    description: string;
    secret: string;
    operations: string[];
  }) => {
    try {
      await updateWebhook({
        variables: {
          idToUpdate: webhookId,
          input: {
            targetUrl: data.targetUrl,
            description: data.description,
            secret: data.secret,
            operations: data.operations,
          },
        },
      });

      toast.success('Webhook updated successfully');
      setIsEditing(false);
      // Note: We could trigger a refetch here if needed
    } catch (error) {
      console.error('Error updating webhook:', error);
      toast.error('Failed to update webhook. Please try again.');
      throw error; // Re-throw to let the form handle it
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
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
          <Badge variant="destructive" className="flex items-center gap-1">
            <AlertCircle className="h-3 w-3" />
            Error
          </Badge>
        );
      default:
        return (
          <Badge variant="outline" className="text-gray-500">
            Unknown
          </Badge>
        );
    }
  };
  const copySecret = async () => {
    if (webhook?.secret) {
      await navigator.clipboard.writeText(webhook.secret);
      setSecretCopied(true);
      toast.success('Secret copied to clipboard');
      setTimeout(() => setSecretCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-sm text-gray-500">Loading webhook details...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="text-sm text-red-600 mb-4">
          Failed to load webhook details
        </div>
        <Button
          variant="outline"
          onClick={() => router.push(routerPath.settingWebhooks)}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Webhooks
        </Button>
      </div>
    );
  }

  if (!webhook) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="text-sm text-gray-500 mb-4">Webhook not found</div>
        <Button
          variant="outline"
          onClick={() => router.push(routerPath.settingWebhooks)}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Webhooks
        </Button>
      </div>
    );
  }
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push(routerPath.settingWebhooks)}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-gray-400" />
            <h1 className="text-2xl font-semibold text-gray-900">
              {isEditing ? 'Edit Webhook' : 'Webhook Details'}
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {!isEditing && (
            <>
              {getStatusBadge(webhook.status || 'active')}
              <Button variant="outline" size="sm" onClick={handleEdit}>
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Main Content */}
      {isEditing ? (
        <WebhookForm
          initialData={{
            targetUrl: webhook.targetUrl,
            description: webhook.description,
            secret: webhook.secret,
            operations: webhook.operations,
          }}
          onSubmit={handleUpdateWebhook}
          onCancel={handleCancelEdit}
          isEditing={true}
          isSubmitting={isUpdating}
        />
      ) : (
        <div className="space-y-6">
          {' '}
          <WebhookForm
            initialData={{
              targetUrl: webhook.targetUrl,
              description: webhook.description,
              secret: webhook.secret,
              operations: webhook.operations,
            }}
            onSubmit={() => Promise.resolve()} // Not used in read-only mode
            onCancel={() => {}} // Not used in read-only mode
            readOnly={true}
            showSecret={showSecret}
          />
          {/* Additional Metadata Card */}
          <Card>
            <CardHeader>
              <CardTitle>Metadata</CardTitle>
              <CardDescription>
                Creation and modification information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label className="text-sm font-medium text-gray-700">
                    Status
                  </Label>
                  <div className="mt-1">
                    {getStatusBadge(webhook.status || 'active')}
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">
                    Created
                  </Label>
                  <div className="mt-1 text-sm text-gray-600">
                    {formatDate(webhook.createdAt)}
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-gray-700">
                    Last Updated
                  </Label>
                  <div className="mt-1 text-sm text-gray-600">
                    {formatDate(webhook.updatedAt)}
                  </div>
                </div>
              </div>

              {webhook.secret && (
                <div className="mt-4 pt-4 border-t">
                  <Label className="text-sm font-medium text-gray-700">
                    Quick Actions
                  </Label>
                  <div className="mt-2 flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowSecret(!showSecret)}
                    >
                      {showSecret
                        ? (
                            <EyeOff className="h-4 w-4 mr-2" />
                          )
                        : (
                            <Eye className="h-4 w-4 mr-2" />
                          )}
                      {showSecret ? 'Hide' : 'Show'}
                      {' '}
                      Secret
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={copySecret}
                      disabled={secretCopied}
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      {secretCopied ? 'Copied!' : 'Copy Secret'}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
