'use client';

import type { FC } from 'react';
import type { View } from '@/generated/graphql';
import { useMutation } from '@apollo/client';
import {
  IconArrowLeft,
  IconLayoutKanban,
  IconTable,
} from '@tabler/icons-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/shadcn-ui/button';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shadcn-ui/select';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';

type EditViewFormProps = {
  view: View;
  refetch: () => void;
  onCancel: () => void;
};

const EditViewForm: FC<EditViewFormProps> = ({ view, refetch, onCancel }) => {
  const [viewName, setViewName] = useState(view.name ?? '');
  const [viewIcon, setViewIcon] = useState(view.icon ?? 'IconTable');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setViewName(view.name ?? '');
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setViewIcon(view.icon ?? 'IconTable');
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setErrorMessage(null);
  }, [view]);

  const { updateOneRecordMutation } = useUpdateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.View,
  });
  const [updateView, { loading }] = useMutation(updateOneRecordMutation);

  const handleSaveChanges = async () => {
    setErrorMessage(null);
    const input = { id: view.id, name: viewName, icon: viewIcon };

    try {
      await updateView({ variables: { idToUpdate: view.id, input } });
      await refetch();
      onCancel();
    } catch (err: any) {
      setErrorMessage(err.message);
      console.error('Error updating view:', err);
    }
  };

  return (
    <div className="p-2">
      <div className="flex items-center gap-2 mb-4">
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <IconArrowLeft size={16} />
        </Button>
        <h3 className="font-semibold">Edit view</h3>
      </div>
      <div className="grid gap-4">
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="viewName" className="text-right">
            Name
          </Label>
          <Input
            id="viewName"
            value={viewName}
            onChange={e => setViewName(e.target.value)}
            className="col-span-3"
          />
        </div>
        <div className="grid grid-cols-4 items-center gap-4">
          <Label htmlFor="viewIcon" className="text-right">
            Icon
          </Label>
          <Select value={viewIcon} onValueChange={setViewIcon}>
            <SelectTrigger className="col-span-3">
              <SelectValue placeholder="Select an icon" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="IconTable">
                <div className="flex items-center gap-2">
                  <IconTable size={16} />
                  Table
                </div>
              </SelectItem>
              <SelectItem value="IconLayoutKanban">
                <div className="flex items-center gap-2">
                  <IconLayoutKanban size={16} />
                  Kanban
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      {errorMessage && (
        <p className="text-red-500 text-sm col-span-4 text-center mt-2">
          {errorMessage}
        </p>
      )}
      <div className="flex justify-end mt-4">
        <Button type="button" onClick={handleSaveChanges} disabled={loading}>
          {loading ? 'Saving...' : 'Save changes'}
        </Button>
      </div>
    </div>
  );
};

export default EditViewForm;
