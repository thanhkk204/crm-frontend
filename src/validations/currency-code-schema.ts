import { z } from 'zod';
import { CurrencyCode } from '@/types/record-fields/CurrencyCode';

export const currencyCodeSchema = z.nativeEnum(CurrencyCode);
