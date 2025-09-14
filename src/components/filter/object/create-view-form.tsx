'use client';

import type { ObjectMetadataItem } from '@/types/graphql';
import { useMutation } from '@apollo/client';
import { useState } from 'react';

import { v4 as uuidv4 } from 'uuid';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import { Button } from '@/components/shadcn-ui/button';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import { optionsViewType } from '@/configs/options/default';

import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { EMPTY_MUTATION } from '@/hooks/object-record/empty-mutation';
import { useCreateOneRecordMutation } from '@/hooks/object-record/use-create-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';

type CreateViewFormProps = {
  onBack: () => void;
  refetch: () => void;
  objectMetadataItem: ObjectMetadataItem;
};

const CreateViewForm = ({
  onBack,
  refetch,
  objectMetadataItem,
}: CreateViewFormProps) => {
  const [viewName, setViewName] = useState('All');
  const [viewType, setViewType] = useState('table');
  const [kanbanFieldId, setKanbanFieldId] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const { handleFindObjItems } = useObjectItemsProvider();

  const viewObjectMetadata = handleFindObjItems(CoreObjectNameSingular.View);
  const viewFieldObjectMetadata = handleFindObjItems(
    CoreObjectNameSingular.ViewField,
  );

  const { createOneRecordMutation: createOneViewMutation }
    = useCreateOneRecordMutation({
      objectNameSingular: viewObjectMetadata ? CoreObjectNameSingular.View : '',
    });

  const { createOneRecordMutation: createOneViewFieldMutation }
    = useCreateOneRecordMutation({
      objectNameSingular: viewFieldObjectMetadata
        ? CoreObjectNameSingular.ViewField
        : '',
    });

  const [createView] = useMutation(
    viewObjectMetadata ? createOneViewMutation : EMPTY_MUTATION,
  );
  const [createViewField] = useMutation(
    viewFieldObjectMetadata ? createOneViewFieldMutation : EMPTY_MUTATION,
  );

  const handleCreateView = async () => {
    setErrorMessage(null);
    setIsCreating(true);

    if (
      !viewObjectMetadata
      || !viewFieldObjectMetadata
      || createOneViewMutation === EMPTY_MUTATION
      || createOneViewFieldMutation === EMPTY_MUTATION
    ) {
      const missing = [
        !viewObjectMetadata && 'View metadata',
        !viewFieldObjectMetadata && 'ViewField metadata',
        (createOneViewMutation === EMPTY_MUTATION
          || createOneViewFieldMutation === EMPTY_MUTATION)
        && 'Mutation hooks',
      ]
        .filter(Boolean)
        .join(', ');
      setErrorMessage(`${missing} not found. Cannot create view.`);
      setIsCreating(false);
      return;
    }

    const newViewId = uuidv4();
    const viewInput = {
      id: newViewId,
      name: viewName,
      icon: viewType === 'table' ? 'IconTable' : 'IconLayoutKanban',
      key: null,
      kanbanFieldMetadataId: viewType === 'kanban' ? kanbanFieldId : '',
      type: viewType,
      objectMetadataId: objectMetadataItem.id,
    };

    try {
      await createView({ variables: { input: viewInput } });

      const defaultFields
        = objectMetadataItem.fields
          ?.filter(field => !field.isSystem && !field.relation)
          .slice(0, 5) ?? [];

      const createViewFieldPromises = defaultFields.map((field, index) => {
        const viewFieldInput = {
          id: uuidv4(),
          viewId: newViewId,
          fieldMetadataId: field.id,
          isVisible: true,
          position: index,
          size: 150,
        };
        return createViewField({ variables: { input: viewFieldInput } });
      });

      await Promise.all(createViewFieldPromises);

      await refetch();
      onBack();
    } catch (err: any) {
      setErrorMessage(err.message);
      console.error('Error creating view:', err);
    } finally {
      setIsCreating(false);
    }
  };

  if (!viewObjectMetadata) {
    return (
      <div className="grid gap-4 p-4">
        <p className="text-red-500 text-sm col-span-4 text-center">
          View object metadata not found. Cannot create view.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-end justify-center gap-1">
        {/* <IconsPopover
          selectedIconKey={formik?.values?.icon}
          onChange={(iconKey) => {
            formik?.setFieldValue('icon', iconKey);
          }}
        /> */}
        <InputField
          name="labelSingular"
          value={viewName ?? ''}
          placeholder="Singular"
          className="h-8"
          maxLength={63}
          onChange={e => setViewName(e.target?.value ?? '')}
        />
      </div>
      <SelectField
        options={optionsViewType}
        onChangeSelected={value => setViewType(value as string)}
        placeholder="Select a view type"
        label="View type"
      />

      {viewType === 'kanban' && (
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="kanbanField" className="text-right">
            Kanban Field
          </Label>
          <Input
            id="kanbanField"
            value={kanbanFieldId}
            onChange={e => setKanbanFieldId(e.target.value)}
            className="col-span-3"
            placeholder="Enter Kanban Field ID"
          />
        </div>
      )}
      {errorMessage && (
        <p className="text-red-500 text-sm col-span-4 text-center">
          {errorMessage}
        </p>
      )}
      <div className="flex justify-end mt-4">
        <Button type="button" onClick={handleCreateView} disabled={isCreating}>
          {isCreating ? 'Creating...' : 'Create'}
        </Button>
      </div>
    </div>
  );
};

export default CreateViewForm;
