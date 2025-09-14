import type { ObjectMetadataItem } from '@/types/graphql';
import type { ObjectRecord } from '@/types/graphql/record/ObjectRecord';
import { z } from 'zod';
import { FieldMetadataType } from '@/generated-metadata/graphql';

export enum ConnectedAccountProvider {
  GOOGLE = 'google',
  MICROSOFT = 'microsoft',
}

const FieldActorSourceSchema = z.union([
  z.literal('API'),
  z.literal('IMPORT'),
  z.literal('EMAIL'),
  z.literal('CALENDAR'),
  z.literal('MANUAL'),
  z.literal('SYSTEM'),
  z.literal('WORKFLOW'),
  z.literal('WEBHOOK'),
]);

export const FieldActorValueSchema = z.object({
  source: FieldActorSourceSchema,
  workspaceMemberId: z.string().nullable(),
  name: z.string(),
  context: z
    .object({
      provider: z.nativeEnum(ConnectedAccountProvider).optional(),
    })
    .nullable(),
});

export type FieldActorValue = z.infer<typeof FieldActorValueSchema>;

export type FieldActorForInputValue = Pick<
  FieldActorValue,
  'context' | 'source'
>;

export const hasObjectMetadataItemFieldCreatedBy = (
  objectMetadataItem: ObjectMetadataItem,
) =>
  objectMetadataItem.fields.some(
    field =>
      field.type === FieldMetadataType.ACTOR && field.name === 'createdBy',
  );

export const hasObjectMetadataItemPositionField = (
  objectMetadataItem: ObjectMetadataItem,
) =>
  objectMetadataItem.fields.some(
    field => field.type === FieldMetadataType.POSITION,
  );

export const computeOptimisticCreateRecordBaseRecordInput = (
  objectMetadataItem: ObjectMetadataItem,
) => {
  const baseRecordInput: Partial<ObjectRecord> = {};

  if (hasObjectMetadataItemFieldCreatedBy(objectMetadataItem)) {
    baseRecordInput.createdBy = {
      source: 'MANUAL',
      context: {},
    } satisfies FieldActorForInputValue;
  }

  if (hasObjectMetadataItemPositionField(objectMetadataItem)) {
    baseRecordInput.position = Number.NEGATIVE_INFINITY;
  }

  return baseRecordInput;
};
