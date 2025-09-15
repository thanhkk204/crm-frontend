import type { SelectScrollBaseProps } from '@/types/default';
import type { CountryCodeOrEmpty } from '../settings/fields/phones/settings-data-model-field-phones-form';
import { useCountries } from '@/hooks/client/use-countries';
import { IconCircleOff } from '@tabler/icons-react';
import { useMemo } from 'react';
import { SelectField } from '../custom-fields/select-field';
import RenderWithIcon from '../custom-fields/select-field/render-with-icon';

export const SelectScrollCountry = <T extends boolean>({
  name,
  label,
  placeholder,
  ...props
}: SelectScrollBaseProps<T>) => {
  const countryApi = useCountries();

  const countries = useMemo(() => {
    return [
      { label: 'No country', value: '', Icon: IconCircleOff },
      ...countryApi
        .sort((a, b) => a.countryName.localeCompare(b.countryName))
        .map(country => ({
          label: `${country.countryName} (+${country.callingCode})`,
          value: country.countryCode as CountryCodeOrEmpty,
          Icon: (props: any) =>
            country.Flag({ width: props.size, height: props.size }),
        })),
    ];
  }, [countryApi]);

  return (
    <SelectField
      options={countries}
      name={name}
      placeholder={placeholder}
      label={label}
      renderValue={RenderWithIcon as any}
      renderItem={RenderWithIcon}
      {...props}
    />
  );
};
