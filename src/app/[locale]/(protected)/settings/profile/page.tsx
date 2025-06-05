'use client';
import ImageUploadField from '@/components/custom-fields/image-upload-field';
import InputDebouncedField from '@/components/custom-fields/text-field/input-debounced-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import ModalActionDelete from '@/components/modal/actions/modal-action-delete';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import { useAuth } from '@/contexts/auth-provider';
import { useUploadProfilePictureMutation } from '@/generated/graphql';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { useMutationMember } from '@/services/client/member/use-mutation-member';
import { useFormik } from 'formik';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

const PageProfile = () => {
  const { workspaceMember } = useAuth();
  const router = useRouter();
  const { isOpen, onClose, onOpen } = useDisclosure();
  const [uploadPicture, { loading: isUploading }]
    = useUploadProfilePictureMutation();
  const [mutateUpdateRecord] = useMutationMember();

  const formik = useFormik({
    initialValues: {
      firstName: workspaceMember?.name?.firstName ?? '',
      lastName: workspaceMember?.name?.lastName ?? '',
      userEmail: workspaceMember?.userEmail ?? '',
    },
    onSubmit: (values) => {
      console.warn(values);
    },
  });

  const handleUploadPicture = useCallback(async (file?: File) => {
    if (isUploading) {
      return;
    }

    const result = await uploadPicture({
      variables: {
        file,
      },
    });

    const avatarUrl = result?.data?.uploadProfilePicture.split('?')[0] ?? '';

    await mutateUpdateRecord({
      variables: {
        idToUpdate: workspaceMember?.id,
        input: {
          avatarUrl,
        },
      },
    });

    router.refresh();
  }, [mutateUpdateRecord, router, isUploading, workspaceMember?.id, uploadPicture]);

  return (
    <>
      <HeadingForm title="Picture">
        <ImageUploadField
          disabled={isUploading}
          thumbnailUrl={workspaceMember?.avatarUrl ?? ''}
          changeFile={async ({ fileList }) => {
            handleUploadPicture(fileList?.[0]?.originFileObj);
          }}
        />
      </HeadingForm>

      <HeadingForm title="Name" description="Your name as it will be displayed" classNameContent="grid grid-cols-2 gap-5">
        <InputDebouncedField
          label="First Name"
          name="firstName"
          formik={formik}
        />
        <InputDebouncedField label="Last Name" name="lastName" formik={formik} />
      </HeadingForm>

      <HeadingForm title="Email" description="The email associated to your account">
        <InputField readOnly disabled name="userEmail" formik={formik} />
      </HeadingForm>

      <HeadingForm title="Change Password" description="Receive an email containing password update link">
        <Button variant="outline">Change Password</Button>
      </HeadingForm>

      <HeadingForm title="Danger zone" description="Delete account and all the associated data">
        <Button onClick={onOpen} variant="outline" styleBtn="outline-destructive">Delete account</Button>
      </HeadingForm>

      <ModalActionDelete textButton="Delete account" title="Account Deletion" description="This action cannot be undone. This will permanently delete your entire account." open={isOpen} onClose={onClose} />
    </>
  );
};

export default PageProfile;
