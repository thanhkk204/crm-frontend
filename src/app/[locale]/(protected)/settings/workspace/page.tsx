'use client';
import ImageUploadField from '@/components/custom-fields/image-upload-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import ModalActionDelete from '@/components/modal/actions/modal-action-delete';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import { useAuth } from '@/contexts/auth-provider';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { useFormik } from 'formik';

const PageWorkspace = () => {
  const { currentWorkspace } = useAuth();
  const { isOpen, onClose, onOpen } = useDisclosure();

  const formik = useFormik({
    initialValues: {
      name: currentWorkspace?.displayName ?? '',
    },
    onSubmit: (values) => {
      console.warn(values);
    },
  });

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-8">
      <HeadingForm title="Picture">
        <ImageUploadField thumbnailUrl={currentWorkspace?.logo ?? ''} />
      </HeadingForm>

      <HeadingForm title="Name" description="Name of your workspace">
        <InputField
          name="name"
          placeholder={currentWorkspace?.displayName ?? ''}
          formik={formik}
        />
      </HeadingForm>

      <HeadingForm title="Danger zone" description="Delete your whole workspace">
        <Button onClick={onOpen} variant="outline" className="border-red-500 text-red-500 hover:text-red-500 hover:bg-red-500/10">Delete workspace</Button>
      </HeadingForm>

      <ModalActionDelete textButton="Delete workspace" title="Workspace Deletion" description="This action cannot be undone. This will permanently delete your entire workspace." open={isOpen} onClose={onClose} />
    </form>
  );
};

export default PageWorkspace;
