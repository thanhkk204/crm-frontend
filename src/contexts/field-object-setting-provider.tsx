'use client';
import type { FieldMetadataItemOption } from '@/types/graphql';
import type { FC, PropsWithChildren } from 'react';
import { FieldMetadataType } from '@/generated/graphql';
import { createContext, use, useMemo } from 'react';

type FieldObjectSettingProviderProps = PropsWithChildren & {
  recordId: string;
  isLabelIdentifier: boolean;
  fieldDefinition: {
    type: FieldMetadataType;
    iconName: string;
    fieldMetadataId: string;
    label: string;
    metadata: {
      fieldName: string;
      objectMetadataNameSingular: string;
      relationObjectMetadataNameSingular: string;
      options?: FieldMetadataItemOption[];
      settings: any;
    };
    defaultValue: any;
  };
  isReadOnly: boolean;
};

export type FieldObjectSettingProviderValue = Omit<FieldObjectSettingProviderProps, 'children'>;

// eslint-disable-next-line react-refresh/only-export-components
export const FieldContext = createContext<FieldObjectSettingProviderValue>({
  recordId: '',
  fieldDefinition: {
    defaultValue: {},
    fieldMetadataId: '',
    iconName: 'FieldIcon',
    label: '',
    metadata: {
      fieldName: '',
      objectMetadataNameSingular: '',
      relationObjectMetadataNameSingular: '',
      settings: {},
      options: [],
    },
    type: FieldMetadataType.ACTOR,
  },
  isLabelIdentifier: false,
  isReadOnly: false,
});

const FieldObjectSettingProvider: FC<FieldObjectSettingProviderProps> = ({ children, ...props }) => {
  const values = useMemo(() => props, [props]);
  return (<FieldContext value={values}>{children}</FieldContext>);
};

// eslint-disable-next-line react-refresh/only-export-components
export const useFieldObjectSettingProvider = () => use(FieldContext);

export default FieldObjectSettingProvider;
