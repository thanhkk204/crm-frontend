import type { FC } from 'react';
import type { ButtonProps } from '../shadcn-ui/button';
import { LuFilter } from 'react-icons/lu';
import { Button } from '../shadcn-ui/button';

type ButtonActionFilterProps = {} & ButtonProps;

const ButtonActionFilter: FC<ButtonActionFilterProps> = ({ children, ...props }) => {
  return (
    <Button size="icon" {...props}>
      {children || <LuFilter />}
    </Button>
  );
};

export default ButtonActionFilter;
