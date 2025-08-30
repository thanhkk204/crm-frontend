import type { FC, PropsWithChildren } from 'react';
import { Paper } from '@/components/ui/paper';

const SettingLayout: FC<PropsWithChildren> = ({ children }) => {
  return (
    <Paper className="space-y-8 w-4/6 mx-auto shadow-dashboard h-full">
      {children}
    </Paper>
  );
};

export default SettingLayout;
