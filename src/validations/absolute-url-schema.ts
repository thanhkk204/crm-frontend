import { z } from 'zod';
import { isValidHostname } from './is-valid-hostname';

const getAbsoluteUrl = (value: string): string => {
  if (value.startsWith('http://') || value.startsWith('https://')) {
    return value;
  }

  return `https://${value}`;
};

export const absoluteUrlSchema = z.string().transform((value, ctx) => {
  const trimmedValue = value.trim();
  const absoluteUrl = getAbsoluteUrl(trimmedValue);

  const valueWithoutProtocol = absoluteUrl
    .replace('https://', '')
    .replace('http://', '');

  if (/^\d+(?:\/[a-z]*)?$/i.test(valueWithoutProtocol)) {
    // if the hostname is a number, it's not a valid url
    // if we let URL() parse it, it will throw cast an IP address and we lose the information
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'domain is not a valid url',
    });

    return z.NEVER;
  }

  try {
    const url = new URL(absoluteUrl);

    if (isValidHostname(url.hostname)) {
      return absoluteUrl;
    }

    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'domain is not a valid url',
    });

    return z.NEVER;
    // eslint-disable-next-line unused-imports/no-unused-vars
  } catch (error: any) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: 'domain is not a valid url',
    });

    return z.NEVER;
  }
});
