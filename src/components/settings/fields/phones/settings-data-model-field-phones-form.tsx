import type { FieldMetadataItem } from '@/types/graphql';
import type { CountryCode } from 'libphonenumber-js';
import { SelectField } from '@/components/custom-fields/select-field';
import { useCountries } from '@/hooks/client/use-countries';
import { phonesSchema as phonesFieldDefaultValueSchema } from '@/utils/fields/guards/is-field-phones-value';
import { IconCircleOff, IconMap } from '@tabler/icons-react';
import { useMemo } from 'react';
import { z } from 'zod';
import SelectorDefaultBox from '../../default/selector-default-box';

type SettingsDataModelFieldPhonesFormProps = {
  disabled?: boolean;
  defaultCountryCode?: string;
  fieldMetadataItem?: Pick<
    FieldMetadataItem,
    'icon' | 'label' | 'type' | 'defaultValue' | 'settings'
  >;
};

// eslint-disable-next-line react-refresh/only-export-components
export const settingsDataModelFieldPhonesFormSchema = z.object({
  defaultValue: phonesFieldDefaultValueSchema,
});

export type SettingsDataModelFieldTextFormValues = z.infer<
  typeof settingsDataModelFieldPhonesFormSchema
>;

export type CountryCodeOrEmpty = CountryCode | '';

export const SettingsDataModelFieldPhonesForm = ({
  disabled,
  fieldMetadataItem,
}: SettingsDataModelFieldPhonesFormProps) => {
  console.warn('🚀 ~ disabled:', disabled);
  console.warn('🚀 ~ fieldMetadataItem:', fieldMetadataItem);
  const countryApi = useCountries();

  const countries = useMemo(() => {
    return [
      { label: 'No country', value: '', Icon: IconCircleOff },
      ...(countryApi
        .sort((a, b) => a.countryName.localeCompare(b.countryName))
        .map(country => ({
          label: `${country.countryName} (+${country.callingCode})`,
          value: country.countryCode as CountryCodeOrEmpty,
          Icon: (props: any) =>
            country.Flag({ width: props.size, height: props.size }),
        }))),
    ];
  }, [countryApi]);

  return (
    <SelectorDefaultBox
      icon={<IconMap size={19} className="text-666666 -rotate-3" />}
      title="Default Country Code"
      description="The default country code for new phone numbers."
    >
      <SelectField
        selected={true}
        classWapper="w-[150px]"
        options={countries}
        name="curreny"
        placeholder="Select"
      />
    </SelectorDefaultBox>

  );
};
