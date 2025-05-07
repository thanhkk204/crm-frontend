import type { ButtonProps } from '@/components/shadcn-ui/button';
import type { FC } from 'react';
import type { Column } from 'react-data-grid';
import type { TColumnsTable } from '../react-table-grid-custom/types';
import { Button } from '@/components/shadcn-ui/button';
import { PopoverTrigger } from '@radix-ui/react-popover';
import { FiEye } from 'react-icons/fi';
import CheckboxField from '../custom-fields/control-field/checkbox-field';
import { Popover, PopoverContent } from '../shadcn-ui/popover';

type ButtonActionShowHideColumnsProps = {
  columns?: TColumnsTable<any, unknown>;
} & ButtonProps;

const ButtonActionShowHideColumns: FC<ButtonActionShowHideColumnsProps> = ({ children, columns, ...props }) => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button size="icon" {...props}>
          {children || <FiEye />}
        </Button>
      </PopoverTrigger>

      <PopoverContent align="end">
        <div className="custom_scroll overflow-y-auto pr-1 max-h-[30dvh]">
          <div className="space-y-3">
            {columns?.map((field) => {
              const currentField = field as Column<any>;
              return <CheckboxField key={currentField?.key} label={currentField?.name as string} />;
            })}
          </div>
        </div>

      </PopoverContent>
    </Popover>
  );
};

export default ButtonActionShowHideColumns;
