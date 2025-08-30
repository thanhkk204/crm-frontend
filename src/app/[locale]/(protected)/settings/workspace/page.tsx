'use client';
import ImageUploadField from '@/components/custom-fields/image-upload-field';
import InputDebouncedField from '@/components/custom-fields/text-field/input-debounced-field';
import ModalActionDelete from '@/components/modal/actions/modal-action-delete';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import { useAuth } from '@/contexts/auth-provider';
import { useUpdateWorkspaceMutation } from '@/generated/graphql';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { useUploadWorkspace } from '@/services/client/workspace/use-upload-workspace';
import { useCallback } from 'react';

const PageWorkspace = () => {
  const { currentWorkspace } = useAuth();
  const { isOpen, onClose, onOpen } = useDisclosure();
  const { handleUploadPicture, loading } = useUploadWorkspace();
  const [updateWorkspace, { loading: isLoadingWorkspace }]
    = useUpdateWorkspaceMutation();

  const handleUpdateWorkspace = useCallback(
    (name: string, value: string) => {
      if (!isLoadingWorkspace) {
        updateWorkspace({ variables: { input: { [name]: value } } });
      }
    },
    [isLoadingWorkspace, updateWorkspace],
  );

  return (
    <>
      <HeadingForm title="Picture">
        <ImageUploadField
          disabled={loading}
          changeFile={async ({ fileList }) =>
            handleUploadPicture(fileList?.[0]?.originFileObj)}
          thumbnailUrl={currentWorkspace?.logo ?? ''}
        />
      </HeadingForm>

      <HeadingForm title="Name" description="Name of your workspace">
        <InputDebouncedField
          timer={1000}
          name="name"
          placeholder={currentWorkspace?.displayName ?? ''}
          value={currentWorkspace?.displayName ?? ''}
          onValueChange={(value) => {
            handleUpdateWorkspace('displayName', value);
          }}
        />
      </HeadingForm>

      <HeadingForm
        title="Danger zone"
        description="Delete your whole workspace"
      >
        <Button
          onClick={onOpen}
          variant="outline"
          styleBtn="outline-destructive"
        >
          Delete workspace
        </Button>
      </HeadingForm>

      <ModalActionDelete
        textButton="Delete workspace"
        title="Workspace Deletion"
        description="This action cannot be undone. This will permanently delete your entire workspace."
        open={isOpen}
        onClose={onClose}
      />
    </>
  );
};

export default PageWorkspace;
