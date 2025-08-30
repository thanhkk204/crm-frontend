import type { FC } from 'react';
import type { ButtonProps } from 'react-day-picker';
import { Button } from '@/components/shadcn-ui/button';
import { LuFilter } from 'react-icons/lu';

type ButtonActionFilterProps = {} & ButtonProps;

const ButtonActionFilter: FC<ButtonActionFilterProps> = ({
  children,
  ...props
}) => {
  return (
    <Button size="icon" {...props}>
      {children || <LuFilter />}
    </Button>
  );
};

export default ButtonActionFilter;
