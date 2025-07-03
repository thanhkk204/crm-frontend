import { IconIllustrationOneToMany } from '@/components/icons';
import { imagePath } from '@/configs/image-path';
import { RelationType } from '@/generated-metadata/graphql';

export enum RelationMetadataType {
  ManyToOne = 'MANY_TO_ONE',
  OneToMany = 'ONE_TO_MANY',
}

export const RELATION_TYPES: Record<
  RelationMetadataType,
  {
    label: string;
    Icon: any;
    imageSrc: string;
    isImageFlipped?: boolean;
  }
> = {
  [RelationType.ONE_TO_MANY]: {
    label: 'Has many',
    Icon: IconIllustrationOneToMany,
    imageSrc: imagePath.oneToMany,
  },

  [RelationType.MANY_TO_ONE]: {
    label: 'Belongs to one',
    Icon: IconIllustrationOneToMany,
    imageSrc: imagePath.oneToMany,
    isImageFlipped: true,
  },

};
