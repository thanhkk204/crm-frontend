'use client';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import { DatePickerField } from '@/components/custom-fields/date-picker-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import InputPasswordField from '@/components/custom-fields/text-field/input-password-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import SelectScrollBaseOption from '@/components/selects-scroll/select-scroll-base-option';
import { Button } from '@/components/shadcn-ui/button';
import { Paper } from '@/components/ui/paper';
import { optionStatus } from '@/configs/options/default';
import { useFormik } from 'formik';

const PageUseCustomForm = () => {
  const formik = useFormik({
    initialValues: {
      hello: {
        chuan: '',
      },
    },
    onSubmit: (values) => {
      console.warn('🚀 ~ About ~ values:', values);
    },
  });
  return (
    <Paper>
      <form onSubmit={formik.handleSubmit} className="space-y-5">
        <InputField formik={formik} label="Test input" placeholder="Nhập" name="hello.chuan" />
        <SelectScrollBaseOption formik={formik} name="Test select" label="Chọn" required placeholder="Chọn" options={optionStatus} />
        <TextAreaField formik={formik} label="Test text area" placeholder="Nhập" name="hello.chuan-area" />
        <InputPasswordField formik={formik} name="password" placeholder="Nhập mật khẩu" label="Test mật khẩu" />
        <DatePickerField label="Thời gian" placeholder="Chọn thời gian" />

        <CheckboxField name="test" label="Chọn checkbox" formik={formik} />

        <SwitchField name="test22" label="Chọn Switch" formik={formik} />
        <Button type="submit">Kiểm tra</Button>
      </form>
    </Paper>

  );
};

export default PageUseCustomForm;
