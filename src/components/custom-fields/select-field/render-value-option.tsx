'use client';
import type { ReactNode } from 'react';
import type { IGetValueSelect, IOptionSelect } from '@/types/fields';
import { useTranslations } from 'next-intl';
import { memo, useMemo } from 'react';
import { cn } from '@/utils/cn';

type RenderValueOptionProps<T extends boolean = false> = {
  placeholder?: string;
  isActiveValue?: boolean;
  isMulti?: boolean;
  originValue?: IGetValueSelect<T>['originValue'];
  renderValue?: (
    item?: T extends false ? IOptionSelect : IOptionSelect[],
  ) => ReactNode;
};

const RenderValueOption = <T extends boolean = false>({
  isActiveValue,
  placeholder,
  isMulti,
  originValue,
  renderValue,
}: RenderValueOptionProps<T>) => {
  const t = useTranslations();

  const renderValueComp = useMemo(() => {
    if (!isActiveValue) {
      return placeholder ? t(placeholder as any) : placeholder;
    }
    if (renderValue) {
      return renderValue(originValue);
    }
    if (isMulti && Array.isArray(originValue)) {
      return originValue.map(item => item?.label)?.join(', ');
    }
    return (originValue as IOptionSelect)?.label || t(`${placeholder}` as any);
  }, [placeholder, isActiveValue, isMulti, originValue, t, renderValue]);

  return (
    <div
      className={cn(
        'flex items-start w-[calc(100%_-_16px)]',
        !isActiveValue && 'text-muted-foreground',
      )}
    >
      <div className="truncate">{renderValueComp}</div>
    </div>
  );
};

export default memo(RenderValueOption);
