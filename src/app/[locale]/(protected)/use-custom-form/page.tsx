'use client';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import { DatePickerField } from '@/components/custom-fields/date-picker-field';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import InputPasswordField from '@/components/custom-fields/text-field/input-password-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import SelectScrollBaseOption from '@/components/selects-scroll/select-scroll-base-option';
import { Button } from '@/components/shadcn-ui/button';
import { Paper } from '@/components/ui/paper';
import { optionStatus } from '@/configs/options/default';
import { useFormik } from 'formik';

type IFormTest = {
  hello: {
    chuan: string;
  };
  date?: Date;
  password?: string;
  checkbox?: boolean;
  checkboxValue?: string;
  switch?: boolean;
  SwitchValue?: number;
  textArea?: string;
  input?: string;
};

const PageUseCustomForm = () => {
  const formik = useFormik<IFormTest>({
    initialValues: {
      hello: {
        chuan: '',
      },
      textArea: '',
      password: '',
      input: '',
      switch: false,
    },
    onSubmit: (values) => {
      console.warn('🚀 ~ About ~ values:', values);
    },
  });
  return (
    <Paper>
      <form onSubmit={formik.handleSubmit} className="space-y-5">
        <InputField formik={formik} label="Test input" placeholder="Nhập" name="input" />
        <SelectScrollBaseOption formik={formik} name="Test select" label="Chọn" required placeholder="Chọn" options={optionStatus} />
        <TextAreaField formik={formik} label="Test text area" placeholder="Nhập" name="textArea" />
        <InputPasswordField formik={formik} name="password" placeholder="Nhập mật khẩu" label="Test mật khẩu" />
        <DatePickerField
          selected={formik?.values?.date}
          label="Thời gian"
          placeholder="Chọn thời gian"
          numberOfMonths={2}
          onSelect={(date) => {
            formik.setFieldValue('date', date);
          }}
        />
        <DatePickerV2Field
          selected={formik?.values?.date}
          label="Thời gian"
          placeholder="Chọn thời gian"
          onSelect={(date) => {
            formik.setFieldValue('date', date);
          }}
        />

        <CheckboxField value={true} name="checkbox" label="Chọn checkbox" formik={formik} />
        <CheckboxField value="Oke" name="checkboxValue" label="Chọn checkbox values" formik={formik} />

        <SwitchField name="switch" label="Chọn Switch" formik={formik} />
        <Button type="submit">Kiểm tra</Button>
      </form>
    </Paper>

  );
};

export default PageUseCustomForm;
