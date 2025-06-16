import type { FC } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/shadcn-ui/popover';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import HoverItem from '@/components/ui/hover-item';
import { SelectorWithIcon } from '@/components/ui/selector';
import { TAG_LIGHT } from '@/constants/tag-light';
import { MAIN_COLORS } from '@/types/record-fields/FieldMetadata';
import { IconCheck } from '@tabler/icons-react';

const getBackgroudAndColor = (color?: string) => {
  return {
    backgroundColor: TAG_LIGHT.background[color as keyof typeof TAG_LIGHT.background] as string,
    textColor: TAG_LIGHT.text[color as keyof typeof TAG_LIGHT.text] as string,
  };
};

type SettingsSelectColorProps = {
  color?: string;
};

const SettingsSelectColor: FC<SettingsSelectColorProps> = ({ color }) => {
  const { backgroundColor: bgActive, textColor: textActive } = getBackgroudAndColor(color);
  return (
    <Popover>
      <PopoverTrigger asChild>
        <div
          className="w-3 h-4 border cursor-pointer rounded-[60px]"
          style={{ backgroundColor: bgActive, borderColor: textActive }}
        >
        </div>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-52 p-1" alignOffset={-10}>
        <ScrollArea className="max-h-56">
          {Object.keys(MAIN_COLORS).map((item) => {
            const { backgroundColor, textColor } = getBackgroudAndColor(item);
            const isActive = item === color;
            return (
              <HoverItem key={item} className="text-666666 rounded-sm p-[6px] flex items-center gap-3">
                <SelectorWithIcon
                  icon={(
                    <div
                      className="w-3 h-4 border cursor-pointer rounded-[60px]"
                      style={{ backgroundColor, borderColor: textColor }}
                    >
                    </div>
                  )}
                  title={item}
                  className="flex-1 [&>span]:capitalize"
                />
                {isActive && <IconCheck size={16} /> }
              </HoverItem>
            );
          })}
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
};

export default SettingsSelectColor;
