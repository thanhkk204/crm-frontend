import type { DoubleTextTypeResolver } from '@/types/record-fields/resolvers/DoubleTextTypeResolver';
import type { z } from 'zod';

export type FieldDoubleText = z.infer<typeof DoubleTextTypeResolver>;
