import type { RelationMetadataType } from '@/generated/graphql';
import { IconIllustrationManyToMany, IconIllustrationOneToMany, IconIllustrationOneToOne } from '@/components/icons';
import { imagePath } from '@/configs/image-path';
import { RelationDefinitionType } from '@/generated/graphql';

export const RELATION_TYPES: Record<
  RelationMetadataType,
  {
    label: string;
    Icon: any;
    imageSrc: string;
    isImageFlipped?: boolean;
  }
> = {
  [RelationDefinitionType.ONE_TO_MANY]: {
    label: 'Has many',
    Icon: IconIllustrationOneToMany,
    imageSrc: imagePath.oneToMany,
  },
  [RelationDefinitionType.ONE_TO_ONE]: {
    label: 'Has one',
    Icon: IconIllustrationOneToOne,
    imageSrc: imagePath.OneToOne,
  },
  [RelationDefinitionType.MANY_TO_ONE]: {
    label: 'Belongs to one',
    Icon: IconIllustrationOneToMany,
    imageSrc: imagePath.oneToMany,
    isImageFlipped: true,
  },
  // Not supported yet
  [RelationDefinitionType.MANY_TO_MANY]: {
    label: 'Belongs to many',
    Icon: IconIllustrationManyToMany,
    imageSrc: imagePath.oneToMany,
    isImageFlipped: true,
  },
};
