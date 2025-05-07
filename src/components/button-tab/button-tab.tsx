import { Button } from '@/components/shadcn-ui/button';

type TabButtonProps = {
  isActive: boolean;
  onClick: () => void;
  label: string;
};

export const TabButton = ({ isActive, onClick, label }: TabButtonProps) => (
  <Button
    size="sm"
    onClick={onClick}
    variant={isActive ? 'default' : 'tertiary'}
    className={isActive ? 'text-white' : 'text-primary'}
  >
    {label}
  </Button>
);
