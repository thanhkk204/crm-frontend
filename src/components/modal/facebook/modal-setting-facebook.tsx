import type { FC } from 'react';
import type { IModalDefaultProps } from '@/types/default';
// import { useGetFaceBookSettingQuery, useSetFaceBookSettingMutation } from '@/generated/graphql';
import { useFormik } from 'formik';
import { useId } from 'react';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogControl,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';

type ModalSettingFacebookProps = {} & IModalDefaultProps;

const ModalSettingFacebook: FC<ModalSettingFacebookProps> = ({
  open,
  onClose,
}) => {
  // const { data, loading: isLoadingSetting } = useGetFaceBookSettingQuery({ skip: !open });
  const formId = useId();
  // const [setFacebookSetting, { loading }] = useSetFaceBookSettingMutation();
  const formik = useFormik({
    initialValues: {
      pageId: '',
    },
    onSubmit: (values, { resetForm }) => {
      console.warn('🚀 ~ ModalSettingFacebook ~ resetForm:', resetForm);
      console.warn('🚀 ~ ModalSettingFacebook ~ values:', values);
      // setFacebookSetting({
      //   variables: {
      //     setting: values,
      //   },
      //   onCompleted: () => {
      //     toast.success('Cài đặt facebook thành công');
      //     onClose?.();
      //     resetForm();
      //   },
      // });
    },
  });

  // useEffect(() => {
  //   if (data) {
  //     formik?.setValues({
  //       pageId: data?.getFaceBookSetting?.pageId,
  //     });
  //   }
  // // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [data]);

  // isLoading={isLoadingSetting}
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent size="xl">
        <DialogHeader>
          <DialogTitle>Cấu hình facebook</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <form id={formId} onSubmit={formik?.handleSubmit}>
            <InputField
              name="pageId"
              formik={formik}
              label="Id trang"
              placeholder="Nhập id trang"
              required
            />
          </form>
        </DialogBody>
        <DialogControl
          formId={formId}
          // isLoading={loading}
          handleClose={onClose}
        />
      </DialogContent>
    </Dialog>
  );
};

export default ModalSettingFacebook;
