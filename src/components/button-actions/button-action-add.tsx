import type { FC } from 'react';
import type { ButtonProps } from 'react-day-picker';
import { FaPlus } from 'react-icons/fa6';
import { Button } from '@/components/shadcn-ui/button';

type ButtonActionAddProps = {} & ButtonProps;

const ButtonActionAdd: FC<ButtonActionAddProps> = ({ children, ...props }) => {
  return (
    <Button size="icon" {...props}>
      {children || <FaPlus />}
    </Button>
  );
};

export default ButtonActionAdd;
