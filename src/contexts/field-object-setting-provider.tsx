'use client';
import type { FC, PropsWithChildren } from 'react';
import type { FieldMetadataItemOption } from '@/types/graphql';
import { createContext, use, useMemo } from 'react';
import { FieldMetadataType } from '@/generated/graphql';

export type FieldObjectSettingProviderProps = PropsWithChildren & {
  isLabelIdentifier: boolean;
  fieldDefinition: {
    type: FieldMetadataType;
    iconName: string;
    fieldMetadataId: string;
    label: string;
    metadata: {
      objectMetadataNameSingular: string;
      relationObjectMetadataNameSingular: string;
      options?: FieldMetadataItemOption[];
      settings: any;
      fieldName: string;
    };
    defaultValue: any;
  };
  isReadOnly: boolean;
};

export type FieldObjectSettingProviderValue = Omit<
  FieldObjectSettingProviderProps,
  'children'
>;

// eslint-disable-next-line react-refresh/only-export-components
export const FieldContext = createContext<FieldObjectSettingProviderValue>({
  fieldDefinition: {
    defaultValue: {},
    fieldMetadataId: '',
    iconName: 'FieldIcon',
    label: '',
    metadata: {
      objectMetadataNameSingular: '',
      relationObjectMetadataNameSingular: '',
      fieldName: '',
      settings: {},
      options: [],
    },
    type: FieldMetadataType.ACTOR,
  },
  isLabelIdentifier: false,
  isReadOnly: false,
});

const FieldObjectSettingProvider: FC<FieldObjectSettingProviderProps> = ({
  children,
  ...props
}) => {
  const values = useMemo(() => props, [props]);
  return <FieldContext value={values}>{children}</FieldContext>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useFieldObjectSettingProvider = () => use(FieldContext);

export default FieldObjectSettingProvider;
