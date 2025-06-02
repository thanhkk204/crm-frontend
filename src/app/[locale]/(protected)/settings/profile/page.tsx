'use client';
import ImageUploadField from '@/components/custom-fields/image-upload-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import ModalActionDelete from '@/components/modal/actions/modal-action-delete';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import { useAuth } from '@/contexts/auth-provider';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { joinImageApi } from '@/utils/functions';
import { useFormik } from 'formik';

const PageProfile = () => {
  const { workspaceMember } = useAuth();
  const { isOpen, onClose, onOpen } = useDisclosure();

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

  return (
    <>
      <HeadingForm title="Picture">
        <ImageUploadField thumbnailUrl={joinImageApi(workspaceMember?.avatarUrl ?? '')} />
      </HeadingForm>

      <HeadingForm title="Name" description="Your name as it will be displayed" classNameContent="grid grid-cols-2 gap-5">
        <InputField label="First Name" name="firstName" formik={formik} />
        <InputField label="Last Name" name="lastName" formik={formik} />
      </HeadingForm>

      <HeadingForm title="Email" description="The email associated to your account">
        <InputField readOnly disabled name="userEmail" formik={formik} />
      </HeadingForm>

      <HeadingForm title="Change Password" description="Receive an email containing password update link">
        <Button variant="outline">Change Password</Button>
      </HeadingForm>

      <HeadingForm title="Danger zone" description="Delete account and all the associated data">
        <Button onClick={onOpen} variant="outline" className="border-red-500 text-red-500 hover:text-red-500 hover:bg-red-500/10">Delete account</Button>
      </HeadingForm>

      <ModalActionDelete textButton="Delete account" title="Account Deletion" description="This action cannot be undone. This will permanently delete your entire account." open={isOpen} onClose={onClose} />
    </>
  );
};

export default PageProfile;
