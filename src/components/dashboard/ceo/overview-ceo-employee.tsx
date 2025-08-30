import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Paper, PaperHeading } from '@/components/ui/paper';
import {
  columnTableDashboardDeliverEmployee,
  columnTableDashboardPrivateJob,
} from '@/configs/columns/dashboard';

const OverviewCEOEmployee = () => {
  return (
    <Paper className="space-y-9">
      <PaperHeading title="Công việc giao cho nhân viên" hiddenBorder />
      <ReactTableGridCustom
        columns={columnTableDashboardDeliverEmployee()}
        data={[] as any}
      />

      <PaperHeading title="Danh sách công việc nội bộ" hiddenBorder />
      <ReactTableGridCustom
        columns={columnTableDashboardPrivateJob()}
        data={[] as any}
      />
    </Paper>
  );
};

export default OverviewCEOEmployee;
