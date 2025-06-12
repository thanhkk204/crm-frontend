import type { FieldMetadataItem } from '@/types/graphql';
import { SelectField } from '@/components/custom-fields/select-field';

import { SelectorWithIcon } from '@/components/ui/selector';
import { useCountries } from '@/hooks/client/use-countries';
import { addressSchema as addressFieldDefaultValueSchema } from '@/utils/fields/guards/is-field-address-value';
import { IconCircleOff, IconMap } from '@tabler/icons-react';
import { useMemo } from 'react';
import { z } from 'zod';
import SelectorDefaultBox from '../../default/selector-default-box';

type SettingsDataModelFieldAddressFormProps = {
  disabled?: boolean;
  defaultCountry?: string;
  fieldMetadataItem?: Pick<
    FieldMetadataItem,
    'icon' | 'label' | 'type' | 'defaultValue' | 'settings'
  >;
};

// eslint-disable-next-line react-refresh/only-export-components
export const settingsDataModelFieldAddressFormSchema = z.object({
  defaultValue: addressFieldDefaultValueSchema,
});

export type SettingsDataModelFieldTextFormValues = z.infer<
  typeof settingsDataModelFieldAddressFormSchema
>;

export const SettingsDataModelFieldAddressForm = ({
  disabled,
  fieldMetadataItem,
}: SettingsDataModelFieldAddressFormProps) => {
  console.warn('🚀 ~ disabled:', disabled);
  console.warn('🚀 ~ fieldMetadataItem:', fieldMetadataItem);
  const countryApi = useCountries();
  const countries = useMemo(() => ([
    {
      label: 'No country',
      value: '',
      Icon: IconCircleOff,
    },
    ...(countryApi?.sort((a, b) => a.countryName.localeCompare(b.countryName))
      .map(({ countryName, Flag }) => ({
        label: countryName,
        value: countryName,
        Icon: (props: any) =>
          Flag({ width: props.size, height: props.size }),
      }))),
  ]), [countryApi]);

  // const defaultDefaultValue = {
  //   addressStreet1: '\'\'',
  //   addressStreet2: null,
  //   addressCity: null,
  //   addressState: null,
  //   addressPostcode: null,
  //   addressCountry: null,
  //   addressLat: null,
  //   addressLng: null,
  // };

  return (

    <SelectorDefaultBox
      icon={<IconMap size={19} className="text-666666 -rotate-3" />}
      title="Default Country"
      description="The default country for new addresses"
    >
      <SelectField
        selected={true}
        classWapper="w-[150px]"
        options={countries}
        name="curreny"
        placeholder="Select"
        renderValue={(item) => {
          const Icon = (item as any)?.Icon;
          return <SelectorWithIcon className="text-333333" title={item?.label} icon={<>{Icon && <Icon size={16} />}</>} />;
        }}
      />
    </SelectorDefaultBox>
  );
};
