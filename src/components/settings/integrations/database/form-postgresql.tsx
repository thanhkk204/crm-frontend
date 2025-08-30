import { InputField } from '@/components/custom-fields/text-field/input-field';
import InputPasswordField from '@/components/custom-fields/text-field/input-password-field';

const FormPostgresql = () => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <InputField
        name="ss"
        label="Database Name"
        placeholder="Default"
        classWapper="col-span-2"
      />
      <InputField name="ss" label="Host" placeholder="host" />
      <InputField name="ss" label="Port" placeholder="5432" />
      <InputField name="ss" label="User" placeholder="user" />
      <InputPasswordField name="sss" label="Password" placeholder="••••••" />
      <InputField name="ss" label="Schema" placeholder="public" />
      <InputField name="ss" label="Label" placeholder="My database" />
    </div>
  );
};

export default FormPostgresql;
