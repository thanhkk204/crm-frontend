import type { Column } from 'react-data-grid';
import type { useShowHideColumnReturn } from '../react-table-grid-custom/types';
import type { ButtonProps } from '@/components/shadcn-ui/button';
import { PopoverTrigger } from '@radix-ui/react-popover';
import { FiEye } from 'react-icons/fi';
import { Button } from '@/components/shadcn-ui/button';
import CheckboxField from '../custom-fields/control-field/checkbox-field';
import { Popover, PopoverContent } from '../shadcn-ui/popover';

type ButtonActionShowHideColumnsProps<T> = {
  columns?: useShowHideColumnReturn<T, unknown>['newShowhideColumns'];
} & ButtonProps
& Partial<
  Pick<
    useShowHideColumnReturn<T, unknown>,
      'hiddenColumns' | 'changeHiddenColumn'
  >
>;

const ButtonActionShowHideColumns = <T,>({
  children,
  columns,
  hiddenColumns,
  changeHiddenColumn,
  ...props
}: ButtonActionShowHideColumnsProps<T>) => {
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
              const key = currentField?.key;
              const isActive = !hiddenColumns?.includes(key);
              return (
                <CheckboxField
                  key={key}
                  name={key}
                  label={currentField?.name as string}
                  checked={isActive}
                  onClick={() => changeHiddenColumn?.(key)}
                  labelProps={{
                    htmlFor: key,
                  }}
                />
              );
            })}
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default ButtonActionShowHideColumns;
