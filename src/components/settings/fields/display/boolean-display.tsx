import { IconCheck, IconX } from '@tabler/icons-react';

type BooleanDisplayProps = {
  value: boolean | null | undefined;
};

export const BooleanDisplay = ({ value }: BooleanDisplayProps) => {
  const isHidden = value === null || value === undefined;
  const isTrue = value === true;

  return (
    <div className="flex h-5 items-center">
      {!isHidden && (
        <>
          {isTrue ? <IconCheck size={16} /> : <IconX size={16} />}
          <div className="ml-1 text-sm">
            {isTrue ? 'True' : 'False'}
          </div>
        </>
      )}

    </div>
  );
};
