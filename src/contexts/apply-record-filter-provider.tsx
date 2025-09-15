import type { Dispatch, FC, PropsWithChildren, SetStateAction } from 'react';
import type { FilterableFieldType } from '@/types/fields';
import type { FieldMetadataItem } from '@/types/graphql';
import type { ViewFilterOperand } from '@/types/views';
import { createContext, use, useCallback, useMemo } from 'react';
import { getRecordFilterOperands } from '@/utils/multiple-objects/get-record-filter-operands';

const ApplyRecordFilterContext = createContext<ApplyFilterValues>({});

export type ApplyFilterPayload = {
  id: string;
  fieldMetadataId: string;
  value: string;
  displayValue: string;
  type: FilterableFieldType;
  recordFilterGroupId?: string;
  displayAvatarUrl?: string;
  operand: ViewFilterOperand;
  positionInRecordFilterGroup?: number | null;
  label: string;
  subFieldName?: string | null | undefined;
  icon?: string;
  operands?: ViewFilterOperand[];
};

type ApplyRecordFilterProviderProps = {
  applyRecordFilter?: ApplyFilterPayload;
  setApplyRecordFilter: Dispatch<
    SetStateAction<ApplyFilterPayload | undefined>
  >;
} & PropsWithChildren;

export type ApplyFilterValues = Partial<
  Pick<
    ApplyRecordFilterProviderProps,
    'applyRecordFilter' | 'setApplyRecordFilter'
  >
> & {
  handleSetApplyRecordFilter?: (obj: Partial<ApplyFilterPayload>) => void;
  handleSetFieldApplyRecordFilter?: (
    field?: FieldMetadataItem,
    obj?: Partial<ApplyFilterPayload>,
  ) => void;
  handleResetApplyRecordFilter?: () => void;
  handleSetSubFieldName?: (
    subFieldName: string,
    field?: FieldMetadataItem,
  ) => void;
};

const ApplyRecordFilterProvider: FC<ApplyRecordFilterProviderProps> = ({
  children,
  setApplyRecordFilter,
  applyRecordFilter,
}) => {
  const handleSetApplyRecordFilter = useCallback(
    (obj: Partial<ApplyFilterPayload>) => {
      setApplyRecordFilter({
        ...(applyRecordFilter ?? {}),
        ...obj,
      } as ApplyFilterPayload);
    },
    [applyRecordFilter, setApplyRecordFilter],
  );

  const handleSetFieldApplyRecordFilter = useCallback(
    (field?: FieldMetadataItem, obj?: Partial<ApplyFilterPayload>) => {
      handleSetApplyRecordFilter({
        id: field?.id ?? '',
        label: field?.label ?? '',
        type: field?.type as any,
        fieldMetadataId: field?.id ?? '',
        icon: field?.icon as any,
        ...(obj ?? {}),
      });
    },
    [handleSetApplyRecordFilter],
  );

  const handleSetSubFieldName = useCallback(
    (subFieldName: string, field?: FieldMetadataItem) => {
      const operands
        = getRecordFilterOperands({
          filterType: field?.type as any,
          subFieldName,
        }) || [];

      handleSetFieldApplyRecordFilter(field, {
        operands,
        operand: operands?.[0],
        subFieldName,
      });
    },
    [handleSetFieldApplyRecordFilter],
  );

  const handleResetApplyRecordFilter = useCallback(() => {
    setApplyRecordFilter(undefined);
  }, [setApplyRecordFilter]);

  const values = useMemo((): ApplyFilterValues => {
    return {
      applyRecordFilter,
      setApplyRecordFilter,
      handleSetApplyRecordFilter,
      handleSetFieldApplyRecordFilter,
      handleResetApplyRecordFilter,
      handleSetSubFieldName,
    };
  }, [
    applyRecordFilter,
    setApplyRecordFilter,
    handleSetApplyRecordFilter,
    handleSetFieldApplyRecordFilter,
    handleResetApplyRecordFilter,
    handleSetSubFieldName,
  ]);

  return (
    <ApplyRecordFilterContext value={values}>
      {children}
    </ApplyRecordFilterContext>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useApplyRecordFilterProvider = () => use(ApplyRecordFilterContext);

export default ApplyRecordFilterProvider;
