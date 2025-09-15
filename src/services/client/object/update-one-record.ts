'use client';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { useMutation } from '@apollo/client';

const updateOneRecord = (nameSingular: string) => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { updateOneRecordMutation } = useUpdateOneRecordMutation({
    objectNameSingular: nameSingular || '',
  });
  // eslint-disable-next-line react-hooks/rules-of-hooks
  return useMutation(updateOneRecordMutation);
};

export default updateOneRecord;
