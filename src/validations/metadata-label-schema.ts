import { z } from 'zod';
import { METADATA_LABEL_VALID_PATTERN } from '@/constants/metadata-label-valid-pattern';
import { errors } from '@/types/error-messages';
import { computeMetadataNameFromLabel } from '@/utils/multiple-objects/compute-metadata-name-from-label';

export const metadataLabelSchema = (existingLabels?: string[]) => {
  return z
    .string()
    .trim()
    .min(1, errors.LabelEmpty)
    .regex(METADATA_LABEL_VALID_PATTERN, errors.LabelNotFormattable)
    .refine(
      (label) => {
        try {
          computeMetadataNameFromLabel(label);
          return true;
        } catch {
          return false;
        }
      },
      {
        message: errors.LabelNotFormattable,
      },
    )
    .refine(
      (label) => {
        try {
          if (!existingLabels || !label?.length) {
            return true;
          }
          return !existingLabels.includes(computeMetadataNameFromLabel(label));
        } catch {
          return false;
        }
      },
      {
        message: errors.LabelNotUnique,
      },
    );
};
