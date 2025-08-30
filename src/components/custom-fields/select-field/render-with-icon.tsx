import type { IOptionSelect } from '@/types/fields';
import IconMapping from '@/components/ui/icon-mapping';
import { SelectorWithIcon } from '@/components/ui/selector';

const RenderWithIcon = (option: IOptionSelect) => {
  const Icon = (option as any)?.Icon;
  return (
    <SelectorWithIcon
      className="text-333333"
      title={option?.label}
      icon={(
        <>
          {Icon && !(typeof Icon === 'string')
            ? (
                <Icon size={16} />
              )
            : (
                <IconMapping size={16} icon={Icon} />
              )}
        </>
      )}
    />
  );
};

export default RenderWithIcon;
