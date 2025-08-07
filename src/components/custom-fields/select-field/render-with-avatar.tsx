import type { IOptionSelect } from '@/types/fields';
import Avatar from '@/components/ui/avatar';
import { SelectorWithIcon } from '@/components/ui/selector';

const RenderWithAvatar = (option: IOptionSelect) => {
  const avatarUrl = (option as any)?.avatarUrl;
  return (
    <SelectorWithIcon
      className="text-333333"
      title={option?.label}
      icon={(
        <Avatar
          src={avatarUrl}
          name={option?.label ?? ''}
          placeholderColorSeed={(option?.value ?? '') as string}
        />
      )}
    />
  );
};

export default RenderWithAvatar;
