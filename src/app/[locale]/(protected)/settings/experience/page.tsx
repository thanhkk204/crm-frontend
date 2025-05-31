import { SelectField } from '@/components/custom-fields/select-field';
import HeadingForm from '@/components/ui/heading-form';

const PageExperience = () => {
  return (
    <>
      <HeadingForm title="Date and time" description="Configure how dates are displayed across the app" classNameContent="grid grid-cols-1 gap-5">
        <SelectField
          options={[]}
          label="Time zone"
        />

        <SelectField
          options={[]}
          label="Date format"
        />

        <SelectField
          options={[]}
          label="Time format"
        />
      </HeadingForm>

      <HeadingForm title="Language" description="Select your preferred language">
        <SelectField
          options={[]}
        />
      </HeadingForm>
    </>
  );
};

export default PageExperience;
