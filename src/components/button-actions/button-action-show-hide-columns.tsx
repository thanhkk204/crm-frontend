import type { FC } from 'react';
import type { ButtonProps } from '../shadcn-ui/button';
import { FiEye } from 'react-icons/fi';
import { Button } from '../shadcn-ui/button';

type ButtonActionShowHideColumnsProps = {} & ButtonProps;

const ButtonActionShowHideColumns: FC<ButtonActionShowHideColumnsProps> = ({ children, ...props }) => {
  return (
    <Button size="icon" {...props}>
      {children || <FiEye />}
    </Button>
  );
};

export default ButtonActionShowHideColumns;
