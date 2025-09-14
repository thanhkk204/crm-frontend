import type { z } from 'zod';
import type { DoubleTextTypeResolver } from '@/types/record-fields/resolvers/DoubleTextTypeResolver';

export type FieldDoubleText = z.infer<typeof DoubleTextTypeResolver>;
