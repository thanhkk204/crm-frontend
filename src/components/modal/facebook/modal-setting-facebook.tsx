import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';

type ModalSettingFacebookProps = {} & IModalDefaultProps;

const ModalSettingFacebook: FC<ModalSettingFacebookProps> = (
  // { open, onClose }
) => {
  // const { data, loading: isLoadingSetting } = useGetFaceBookSettingQuery({ skip: open });
  // const formId = useId();
  // const [setFacebookSetting, { loading }] = useSetFaceBookSettingMutation();
  // const formik = useFormik({
  //   initialValues: {
  //     pageId: '',
  //   },
  //   onSubmit: (values, { resetForm }) => {
  //     setFacebookSetting({
  //       variables: {
  //         setting: values,
  //       },
  //       onCompleted: () => {
  //         toast.success('Cài đặt facebook thành công');
  //         onClose?.();
  //         resetForm();
  //       },
  //     });
  //   },
  // });

  // useEffect(() => {
  //   if (data) {
  //     formik?.setValues({
  //       pageId: data?.getFaceBookSetting?.pageId,
  //     });
  //   }
  // // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [data]);
  return (<></>
  // <Dialog open={open} onOpenChange={onClose}>
  //   <DialogContent size="xl" isLoading={isLoadingSetting}>
  //     <DialogHeader>
  //       <DialogTitle>Cấu hình facebook</DialogTitle>
  //     </DialogHeader>
  //     <DialogBody>
  //       <form id={formId} onSubmit={formik?.handleSubmit}>
  //         <InputField
  //           name="pageId"
  //           formik={formik}
  //           label="Id trang"
  //           placeholder="Nhập id trang"
  //           required
  //         />
  //       </form>
  //     </DialogBody>
  //     <DialogControl
  //       formId={formId}
  //       isLoading={loading}
  //       handleClose={onClose}
  //     />
  //   </DialogContent>
  // </Dialog>
  );
};

export default ModalSettingFacebook;
