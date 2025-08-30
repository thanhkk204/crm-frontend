import type { FC } from 'react';
import { Button } from '@/components/shadcn-ui/button';
import AvatarPlaceholder from '@/components/ui/avatar-placeholder';

type ChipDisplayProps = {
  value?: string;
  placeholderColorSeed?: string;
};

const ChipDisplay: FC<ChipDisplayProps> = ({ value, placeholderColorSeed }) => {
  return (
    <Button
      variant="gray"
      className="h-6 gap-1 text-sm bg-silver-gray text-333333 hover:bg-silver-gray/90 p-1 capitalize font-semibold"
    >
      <AvatarPlaceholder
        placeholderColorSeed={placeholderColorSeed}
        className="uppercase"
        name={value}
      />
      {value}
    </Button>
  );
};

export default ChipDisplay;
