import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Paper, PaperHeading } from '@/components/ui/paper';
import { columnTableDashboardLead } from '@/configs/columns/dashboard';

const OverviewCEOStatusLead = () => {
  return (
    <Paper className="space-y-4">
      <PaperHeading title="Danh sách lead theo trạng thái" hiddenBorder />
      <ReactTableGridCustom
        columns={columnTableDashboardLead({})}
        data={[] as any}
      />
    </Paper>
  );
};

export default OverviewCEOStatusLead;
