import type { TagProps } from '@/components/ui/tag';
import IconMapping from '@/components/ui/icon-mapping';
import Tag from '@/components/ui/tag';

type SelectDisplayProps = {
  color: TagProps['color'];
  label: string;
  Icon?: any;
  preventPadding?: boolean;
};

export const SelectDisplay = ({
  color,
  label,
  Icon,
  preventPadding,
}: SelectDisplayProps) => {
  return (
    <Tag color={color} preventShrink preventPadding={preventPadding}>
      {Icon && <IconMapping size={16} />}
      {label}
    </Tag>
  );
};
