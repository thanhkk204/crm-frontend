import type { FC, ReactNode } from 'react';
import { SelectorListWrapper, SelectorWrapper } from '@/components/ui/selector';
import { cn } from '@/utils/cn';

type SettingsDataModelPreviewFormCardProps = {
  className?: string;
  preview: ReactNode;
  form?: ReactNode;
  classNameForm?: string;
  classNamePreview?: string;
};

const SettingsDataModelPreviewFormCard: FC<SettingsDataModelPreviewFormCardProps> = ({
  preview,
  className,
  form,
  classNameForm,
  classNamePreview,
}) => {
  return (
    <SelectorListWrapper className={cn(className)}>
      <SelectorWrapper resetFlex>
        <h2 className="text-sm font-medium text-cccccc mb-3">Preview</h2>
        {preview && (
          <SelectorWrapper className={cn('p-2 space-y-2', classNamePreview)} resetFlex>
            {preview}
          </SelectorWrapper>
        )}
      </SelectorWrapper>
      {form && (
        <SelectorWrapper resetFlex className={cn(classNameForm)}>
          {form}
        </SelectorWrapper>
      )}

    </SelectorListWrapper>
  );
};

export default SettingsDataModelPreviewFormCard;
