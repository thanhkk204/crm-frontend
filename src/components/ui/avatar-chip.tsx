import type { FC } from 'react';
import { Button } from '../shadcn-ui/button';
import AvatarPlaceholder from './avatar-placeholder';

type AvatarChipProps = {
  name?: string;
  placeholderColorSeed?: string;
};

const AvatarChip: FC<AvatarChipProps> = ({ name, placeholderColorSeed }) => {
  return (
    <Button variant="gray" className="h-6 gap-1 text-sm bg-silver-gray text-333333 hover:bg-silver-gray/90 p-1 capitalize">
      <AvatarPlaceholder
        placeholderColorSeed={placeholderColorSeed}
        className="uppercase"
        name={name}
      />
      {name}
    </Button>
  );
};

export default AvatarChip;
