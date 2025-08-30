import type { FC } from 'react';
import type { TitleWithDescriptionProps } from '../design/title-with-description';
import type { IconMappingProps } from '../ui/icon-mapping';
import { cn } from '@/utils/cn';
import IconWapper from '../design/icon-wapper';
import TitleWithDescription from '../design/title-with-description';
import { Card } from '../shadcn-ui/card';
import IconMapping from '../ui/icon-mapping';

export type EmtyCardProps = {
  title?: string;
  description?: string;
  className?: string;
} & Pick<IconMappingProps, 'icon'> &
Pick<TitleWithDescriptionProps, 'classNameTitle'>;

const EmtyCard: FC<EmtyCardProps> = ({
  icon = 'IconFolder',
  description = 'Hiện tại chưa có dữ liệu để hiển thị.',
  title = 'Không có dữ liệu',
  className,
  classNameTitle,
}) => {
  return (
    <Card className={cn('p-8 bg-transparent border-0 shadow-none', className)}>
      <div className="flex flex-col items-center justify-center space-y-4">
        <IconWapper
          className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center"
          color="gray"
        >
          <IconMapping icon={icon} size={32} className="text-gray-400" />
        </IconWapper>
        <TitleWithDescription
          title={title}
          description={description}
          classNameTitle={cn('text-lg', classNameTitle)}
          classNameHeader="flex flex-col items-center justify-center gap-1"
        />
      </div>
    </Card>
  );
};

export default EmtyCard;
