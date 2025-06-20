import type { SelectableItem } from '@/types/fields';
import type { OrderBy } from '@/types/graphql';
import { DEFAULT_SEARCH_REQUEST_LIMIT } from '@/constants/default-search-request-limit';
import { makeAndFilterVariables } from '@/utils/fields/make-and-filter-variables';
import { makeOrFilterVariables } from '@/utils/fields/make-or-filter-variables';
import { isNonEmptyString } from '@sniptt/guards';
import { getObjectFilterFields } from '../../utils/fields/get-object-filter-fields';
import { useFindManyRecords } from '../object-record/use-find-many-records';
import { useGetObjectOrderByField } from './use-get-object-order-by-field';
import { useMapToObjectRecordIdentifier } from './use-map-to-object-record-identifier';

const getValuesObj = (obj: object = {}) => {
  return Object.values(obj)?.[0];
};

export const useRecordsForSelect = ({
  searchFilterText,
  sortOrder = 'AscNullsLast',
  selectedIds,
  limit,
  excludedRecordIds = [],
  objectNameSingular,
}: {
  searchFilterText: string;
  sortOrder?: OrderBy;
  selectedIds: string[];
  limit?: number;
  excludedRecordIds?: string[];
  objectNameSingular: string;
}) => {
  const { mapToObjectRecordIdentifier } = useMapToObjectRecordIdentifier({
    objectNameSingular,
  });

  const filters = [
    {
      fieldNames: getObjectFilterFields(objectNameSingular) ?? [],
      filter: searchFilterText,
    },
  ];

  const { getObjectOrderByField } = useGetObjectOrderByField({
    objectNameSingular,
  });

  const orderByField = getObjectOrderByField(sortOrder);
  const selectedIdsFilter = { id: { in: selectedIds } };

  const { loading: selectedRecordsLoading }
  = useFindManyRecords({
    filter: selectedIdsFilter,
    orderBy: orderByField,
    objectNameSingular,
    skip: !selectedIds.length,
  });
  // const selectedRecordsData = selectedRecordsDataRaw?.[objectNameSingular];

  const searchFilters = filters.map(({ fieldNames, filter }) => {
    if (!isNonEmptyString(filter)) {
      return undefined;
    }

    return makeOrFilterVariables(
      fieldNames.map((fieldName) => {
        const [parentFieldName, subFieldName] = fieldName.split('.');

        if (isNonEmptyString(subFieldName) && isNonEmptyString(parentFieldName)) {
          // Composite field
          return {
            [parentFieldName]: {
              [subFieldName]: {
                ilike: `%${filter}%`,
              },
            },
          };
        }
        return {
          [fieldName]: {
            ilike: `%${filter}%`,
          },
        };
      }),
    );
  });

  const {
    loading: filteredSelectedRecordsLoading,
  } = useFindManyRecords({
    filter: makeAndFilterVariables([...searchFilters, selectedIdsFilter]),
    orderBy: orderByField,
    objectNameSingular,
    skip: !selectedIds.length,
  });

  const notFilterIds = [...selectedIds, ...excludedRecordIds];
  const notFilter = notFilterIds.length
    ? { not: { id: { in: notFilterIds } } }
    : undefined;
  const { loading: recordsToSelectLoading, data: recordsToSelectDataRaw }
  = useFindManyRecords({
    filter: makeAndFilterVariables([...searchFilters, notFilter]),
    limit: limit ?? DEFAULT_SEARCH_REQUEST_LIMIT,
    orderBy: orderByField,
    objectNameSingular,
  });
  const recordsToSelectData = getValuesObj(recordsToSelectDataRaw);

  return {
    // selectedRecords: selectedRecordsData?.edges?.map(mapToObjectRecordIdentifier)
    //   .map(record => ({
    //     ...record,
    //     isSelected: true,
    //   })) as SelectableItem[],
    // filteredSelectedRecords: filteredSelectedRecordsData
    //   .map(mapToObjectRecordIdentifier)
    //   .map(record => ({
    //     ...record,
    //     isSelected: true,
    //   })) as SelectableItem[],
    recordsToSelect: recordsToSelectData?.edges
      .map(mapToObjectRecordIdentifier)
      .map((record: any) => ({
        ...record,
        isSelected: false,
      })) as SelectableItem[],
    loading:
      recordsToSelectLoading
      || filteredSelectedRecordsLoading
      || selectedRecordsLoading,
  };
};
