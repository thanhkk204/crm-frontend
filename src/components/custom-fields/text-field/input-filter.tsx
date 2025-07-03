'use client';
import type { InputFieldProps } from './input-field';
import { cn } from '@/utils/cn';
import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { InputField } from './input-field';

type InputFilterProps = {
  onChangeValue?: (value: string) => void;
  value?: string;
} & Omit<InputFieldProps, 'value'>;

const InputFilter = ({ ref, onChangeValue, className, ...props }: InputFilterProps & { ref?: React.RefObject<HTMLInputElement | null> }) => {
  const t = useTranslations();

  return (
    <InputField
      placeholder={t('partial.search' as any)}
      className={cn('pl-8', className)}
      startContent={(
        <Search
          size={20}
          className="text-muted-foreground absolute left-2 top-1/2 -translate-y-1/2"
        />
      )}
      value={props.value}
      onChange={e => onChangeValue?.(e.target.value)}
      ref={ref}
      {...props}
    />
  );
};

InputFilter.displayName = 'InputFilter';

export { InputFilter };
