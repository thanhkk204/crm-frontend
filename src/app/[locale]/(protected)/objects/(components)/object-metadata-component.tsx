'use client';

import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlEdge } from '@/types/graphql/record/RecordGqlEdge';
import type { RecordGqlNode } from '@/types/graphql/record/RecordGqlNode';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { useObjectMetadataItems } from '@/hooks/object-metadata/use-object-metadata-Items';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';

type ObjectMetadataComponentProps = {
  namePlural: string;
};

export default function ObjectMetadataComponent({ namePlural }: ObjectMetadataComponentProps) {
  const { objectMetadataItems } = useObjectMetadataItems();
  const objectMetadataItem = objectMetadataItems?.find(
    item => item.namePlural === namePlural,
  ) as ObjectMetadataItem;

  const { data, loading, error } = useFindManyRecords({
    objectNameSingular: namePlural,
  });

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return (
      <div>
        Error:
        {error.message}
      </div>
    );
  }

  if (!objectMetadataItem) {
    return (
      <div>
        No object metadata found for
        {namePlural}
      </div>
    );
  }

  const records = data?.[objectMetadataItem.namePlural]?.edges || [];

  // Helper function to get display value from nested fields
  const getDisplayValue = (node: RecordGqlNode, fieldName: string, fieldType: string) => {
    const value = node[fieldName];

    if (value === null || value === undefined) {
      return '';
    }

    // Handle different field types for display
    switch (fieldType) {
      case 'BOOLEAN':
        return value ? 'Yes' : 'No';

      case 'CURRENCY':
        if (typeof value === 'object' && value !== null && 'amountMicros' in value && 'currencyCode' in value) {
          const { amountMicros, currencyCode } = value as { amountMicros: number | null; currencyCode: string };
          if (amountMicros !== null) {
            const amount = amountMicros / 1000000;
            return `${currencyCode} ${amount.toFixed(2)}`;
          } else {
            return '';
          }
        }
        return '';

      case 'DATE':
      case 'DATE_TIME':
        try {
          // TODO: Implement proper date formatting using user's locale and timezone settings
          return new Date(value).toLocaleString();
        } catch {
          return String(value);
        }

      case 'EMAILS':
        if (typeof value === 'object' && value !== null && 'primaryEmail' in value) {
          return (value as { primaryEmail: string }).primaryEmail || '';
        }
        return String(value);

      case 'FULL_NAME':
        if (typeof value === 'object' && value !== null && 'firstName' in value && 'lastName' in value) {
          const { firstName, lastName } = value as { firstName: string; lastName: string };
          return `${firstName || ''} ${lastName || ''}`.trim();
        }
        return String(value);

      case 'PHONES':
        if (typeof value === 'object' && value !== null && 'primaryPhoneNumber' in value) {
          const { primaryPhoneCallingCode, primaryPhoneNumber } = value as { primaryPhoneCallingCode: string; primaryPhoneNumber: string };
          return primaryPhoneNumber ? `${primaryPhoneCallingCode}${primaryPhoneNumber}` : '';
        }
        return String(value);

      case 'LINKS':
        if (typeof value === 'object' && value !== null) {
          const links = value as { primaryLinkUrl: string; primaryLinkLabel?: string; secondaryLinks?: { label: string; url: string }[] };
          const displayParts = [];

          // Add primary link with label if available
          if (links.primaryLinkUrl) {
            displayParts.push(links.primaryLinkLabel || links.primaryLinkUrl);
          }

          // Add secondary links if available
          if (links.secondaryLinks?.length) {
            displayParts.push(...links.secondaryLinks.map(link => link.label || link.url));
          }

          return displayParts.join(', ');
        }
        return String(value);

      case 'ADDRESS':
        if (typeof value === 'object' && value !== null) {
          const address = value as {
            addressStreet1: string;
            addressStreet2?: string | null;
            addressCity?: string | null;
            addressState?: string | null;
            addressPostcode?: string | null;
            addressCountry?: string | null;
          };

          const addressParts = [
            address.addressStreet1,
            address.addressStreet2,
            address.addressCity,
            address.addressState,
            address.addressPostcode,
            address.addressCountry,
          ].filter(part => part && typeof part === 'string');

          return addressParts.join(', ');
        }
        return String(value);

      case 'ACTOR':
        if (typeof value === 'object' && value !== null) {
          const actor = value as {
            name?: string;
            workspaceMemberId?: string;
            workspaceMember?: {
              name: {
                firstName?: string;
                lastName?: string;
              };
            };
          };

          // If there's a workspace member, use their name
          if (actor.workspaceMemberId && actor.workspaceMember?.name) {
            const { firstName, lastName } = actor.workspaceMember.name;
            return [firstName, lastName].filter(Boolean).join(' ');
          }

          // Fallback to name if available
          return actor.name || '';
        }
        return String(value);

      case 'RELATION':
        if (typeof value === 'object' && value !== null) {
          const relation = value as { id: string; name?: string; label?: string; displayName?: string };
          // Try to find a meaningful display value
          return relation.name || relation.label || relation.displayName || relation.id;
        }
        return String(value);

      case 'SELECT':
      case 'MULTI_SELECT': {
        // Find the field definition in objectMetadataItem to get options
        const fieldDefinition = objectMetadataItem.fields.find(f => f.name === fieldName);
        if (fieldDefinition?.options) {
          if (fieldType === 'SELECT') {
            const selectedOption = fieldDefinition.options.find(option => option.value === value);
            return selectedOption?.label || String(value);
          } else if (fieldType === 'MULTI_SELECT' && Array.isArray(value)) {
            const selectedLabels = value.map((itemValue) => {
              const selectedOption = fieldDefinition.options!.find(option => option.value === itemValue);
              return selectedOption?.label || String(itemValue);
            });
            return selectedLabels.join(', ');
          }
        }
        return String(value);
      }

      case 'RAW_JSON':
      case 'RICH_TEXT':
      case 'RICH_TEXT_V2':
        if (typeof value === 'object' && value !== null) {
          // For complex types, show JSON string or a representation
          return JSON.stringify(value);
        }
        return String(value);

      case 'TEXT':
      case 'NUMBER':
      case 'NUMERIC':
      case 'UUID':
        return String(value);

      default:
        // Fallback for any other types not explicitly handled
        if (typeof value === 'object' && value !== null) {
          return JSON.stringify(value);
        }
        return String(value);
    }
  };

  // Get visible fields from objectMetadataItem and create columns for the table
  const columns: TColumnsTable<RecordGqlEdge> = objectMetadataItem.fields
    .filter(field => field.isActive && !field.isSystem)
    .map(field => ({
      name: field.label,
      key: field.name,
      // Add renderCell to use getDisplayValue for formatting
      renderCell: ({ row }) => getDisplayValue(row.node, field.name, field.type),
      // Add sortable, width, minWidth, headerCellClass if needed based on requirement and field type
      // For now, keeping it simple.
    }));

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">
        {objectMetadataItem.labelPlural || 'Records'}
      </h2>
      {/* Use the ReactTableGridCustom component */}
      <ReactTableGridCustom
        columns={columns}
        data={records}
        // You might need to get total and pagination info from the useFindManyRecords hook if available
        total={records.length} // Assuming total is the number of records fetched for now
        page={1} // Assuming first page for now
        limit={records.length} // Assuming all fetched records are displayed on one page
      />
    </div>
  );
}
