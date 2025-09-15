/* eslint-disable jsx-a11y/interactive-supports-focus */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import type { ISetPage } from '@/types/dashboard';
import type { FC } from 'react';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Paper, PaperHeading } from '@/components/ui/paper';
import { columnTableDashboardPrivateJob } from '@/configs/columns/dashboard';

const OverviewSalemenEmployee: FC<ISetPage> = ({ handleSetPage }) => {
  return (
    <Paper className="space-y-9">
      <PaperHeading title="Danh sách công việc nội bộ" hiddenBorder>
        <div
          role="button"
          className="text-primary text-sm font-medium cursor-pointer hover:underline"
          onClick={() => handleSetPage?.('')}
        >
          Dashboard
          {'<<<<'}
        </div>
      </PaperHeading>
      <ReactTableGridCustom
        columns={columnTableDashboardPrivateJob()}
        data={[] as any}
      />
    </Paper>
  );
};

export default OverviewSalemenEmployee;
