'use client';
import type { CommandInputProps } from '@/components/shadcn-ui/command';
import { useTranslations } from 'next-intl';
import { CommandInput } from '@/components/shadcn-ui/command';
import { useInputDebounced } from '@/hooks/client/use-input-debounced';

type SelectInputSearchProps = CommandInputProps & {
  ref?: React.RefObject<HTMLInputElement | null>;
  debounceMs?: number;
};

const SelectInputSearch = ({
  ref,
  placeholder,
  value,
  onValueChange,
  debounceMs,
  ...props
}: SelectInputSearchProps) => {
  const t = useTranslations();
  const { handleChange, inputValue } = useInputDebounced({
    onValueChange,
    value,
    timer: debounceMs ?? 500,
  });

  return (
    <CommandInput
      value={inputValue}
      placeholder={placeholder ?? t('partial.search' as any)}
      onValueChange={handleChange}
      ref={ref}
      {...props}
    />
  );
};
SelectInputSearch.displayName = 'SelectInputSearch';
export default SelectInputSearch;
