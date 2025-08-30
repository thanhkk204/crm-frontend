import React, { createContext, use, useMemo } from 'react';

// Define the type for the record data structure
type RecordData = {
  [recordId: string]: any; // Using 'any' for flexibility, you might refine this type
};

// Define the type for the context value
type RecordDataContextType = RecordData | undefined;

// Create the context
const RecordDataContext = createContext<RecordDataContextType>(undefined);

// Create a provider component
export const RecordDataProvider: React.FC<{
  data: any;
  children: React.ReactNode;
}> = ({ data, children }) => {
  // Transform the data from array of edges to the desired map structure
  const recordDataMap: RecordData = useMemo(() => {
    if (Array.isArray(data)) {
      return data?.reduce((acc, item) => {
        if (item && item.node && item.node.id) {
          acc[item.node.id] = item.node;
        }
        return acc;
      }, {} as RecordData);
    }
    return {};
  }, [data]);

  return (
    <RecordDataContext value={recordDataMap}>{children}</RecordDataContext>
  );
};

// Create a custom hook to access a specific field value
// eslint-disable-next-line react-refresh/only-export-components
export const useRecordFieldValue = (
  recordId: string,
  fieldName: string,
): any | undefined => {
  const context = use(RecordDataContext);

  if (context === undefined) {
    // This hook must be used within a RecordDataProvider
    console.error(
      'useRecordFieldValue must be used within a RecordDataProvider',
    );
    return undefined;
  }

  // Access the specific field value using the recordId and fieldName
  const record = context[recordId];

  if (!record) {
    console.warn(`Record with ID ${recordId} not found in context.`);
    return undefined;
  }

  // Handle nested field paths (similar to getDisplayValue logic)
  const fieldPath = fieldName.split('.');
  let value: any = record;

  for (const path of fieldPath) {
    if (value === null || value === undefined || typeof value !== 'object') {
      return undefined; // Return undefined if path is broken
    }
    value = value[path];
  }

  return value;
};
