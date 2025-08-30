'use client';
import ImageUploadField from '@/components/custom-fields/image-upload-field';
import InputDebouncedField from '@/components/custom-fields/text-field/input-debounced-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import ModalActionDelete from '@/components/modal/actions/modal-action-delete';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import { useAuth } from '@/contexts/auth-provider';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { useEmailPasswordResetLink } from '@/services/client/member/use-email-password-reset-link';
import { useMutationMember } from '@/services/client/member/use-mutation-member';
import { useUploadProfile } from '@/services/client/member/use-upload-profile';
import { useCallback } from 'react';

const PageProfile = () => {
  const { workspaceMember } = useAuth();
  const { isOpen, onClose, onOpen } = useDisclosure();
  const { handleUploadPicture, loading } = useUploadProfile(
    workspaceMember?.id,
  );
  const { handleEmailPasswordResetLink, loading: isLoadingEmailPassword }
    = useEmailPasswordResetLink();
  const { handleUpdateMember } = useMutationMember(true);
  const firstName = workspaceMember?.name?.firstName ?? '';
  const lastName = workspaceMember?.name?.lastName ?? '';
  const userEmail = workspaceMember?.userEmail ?? '';

  const handleMember = useCallback(
    async (name: string, search?: string) => {
      await handleUpdateMember(workspaceMember?.id, {
        name: { [name]: search },
      });
    },
    [workspaceMember?.id, handleUpdateMember],
  );

  return (
    <>
      <HeadingForm title="Picture">
        <ImageUploadField
          disabled={loading}
          thumbnailUrl={workspaceMember?.avatarUrl ?? ''}
          changeFile={async ({ fileList }) =>
            handleUploadPicture(fileList?.[0]?.originFileObj)}
        />
      </HeadingForm>

      <HeadingForm
        title="Name"
        description="Your name as it will be displayed"
        classNameContent="grid grid-cols-2 gap-5"
      >
        <InputDebouncedField
          label="First Name"
          name="firstName"
          placeholder={firstName}
          value={firstName}
          onValueChange={value => handleMember('firstName', value)}
          timer={1000}
        />
        <InputDebouncedField
          label="Last Name"
          name="lastName"
          placeholder={lastName}
          value={lastName}
          onValueChange={value => handleMember('lastName', value)}
          timer={1000}
        />
      </HeadingForm>

      <HeadingForm
        title="Email"
        description="The email associated to your account"
      >
        <InputField
          readOnly
          disabled
          name="userEmail"
          placeholder={userEmail}
          value={userEmail}
        />
      </HeadingForm>

      <HeadingForm
        title="Change Password"
        description="Receive an email containing password update link"
      >
        <Button
          variant="outline"
          disabled={isLoadingEmailPassword}
          onClick={() => handleEmailPasswordResetLink()}
        >
          Change Password
        </Button>
      </HeadingForm>

      <HeadingForm
        title="Danger zone"
        description="Delete account and all the associated data"
      >
        <Button
          onClick={onOpen}
          variant="outline"
          styleBtn="outline-destructive"
        >
          Delete account
        </Button>
      </HeadingForm>

      <ModalActionDelete
        textButton="Delete account"
        title="Account Deletion"
        description="This action cannot be undone. This will permanently delete your entire account."
        open={isOpen}
        onClose={onClose}
      />
    </>
  );
};

export default PageProfile;
