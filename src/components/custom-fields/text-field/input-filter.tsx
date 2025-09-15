'use client';
import type { ChangeEvent } from 'react';
import type { InputFieldProps } from './input-field';
import { useInputDebounced } from '@/hooks/client/use-input-debounced';
import { cn } from '@/utils/cn';
import { Search } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useCallback } from 'react';
import { InputField } from './input-field';

type InputFilterProps = {
  onChangeValue?: (value: string) => void;
  value?: string;
} & Omit<InputFieldProps, 'value'>;

const InputFilter = ({
  ref,
  onChangeValue,
  className,
  ...props
}: InputFilterProps & { ref?: React.RefObject<HTMLInputElement | null> }) => {
  const t = useTranslations();

  const { inputValue, handleChange } = useInputDebounced({
    value: '',
    onValueChange: onChangeValue,
  });
  const handleChangeValue = useCallback(
    (e: ChangeEvent<HTMLInputElement>) => {
      handleChange(e.target.value);
    },
    [handleChange],
  );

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
      value={inputValue}
      onChange={handleChangeValue}
      ref={ref}
      {...props}
    />
  );
};

InputFilter.displayName = 'InputFilter';

export { InputFilter };
