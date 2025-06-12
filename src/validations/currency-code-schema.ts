import { CurrencyCode } from '@/types/record-fields/CurrencyCode';
import { z } from 'zod';

export const currencyCodeSchema = z.nativeEnum(CurrencyCode);
