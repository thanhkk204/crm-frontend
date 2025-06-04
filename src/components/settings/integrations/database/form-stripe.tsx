import { InputField } from '@/components/custom-fields/text-field/input-field';

const FormStripe = () => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <InputField name="ss" label="API Key" placeholder="API Key" />
      <InputField name="ss" label="Label" placeholder="My Database" />
    </div>
  );
};

export default FormStripe;
