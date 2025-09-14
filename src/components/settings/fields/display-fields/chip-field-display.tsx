import type { FC } from 'react';
import type { IFieldDisplay } from '@/types/fields';
import ChipDisplay from '../display/chip-display';

const ChipFieldDisplay: FC<IFieldDisplay> = ({ fieldDefinition }) => {
  const objectMetadataNameSingular
    = fieldDefinition?.metadata?.objectMetadataNameSingular;
  return <ChipDisplay value={objectMetadataNameSingular} />;
};

export default ChipFieldDisplay;
