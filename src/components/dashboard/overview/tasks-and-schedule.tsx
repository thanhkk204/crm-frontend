import ImportantTasks from '@/components/design/important-tasks';
import TitleWithDescription from '@/components/design/title-with-description';
import UpcomingSchedule from '@/components/design/upcoming-schedule';
import { Button } from '@/components/shadcn-ui/button';
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/shadcn-ui/dialog';
import { useGetDashboardWidgetsQuery } from '@/generated/graphql';

const TasksAndSchedule = () => {
  const { data, loading } = useGetDashboardWidgetsQuery();

  const importantTasksData = data?.getDashboardWidgets?.importantTasks;
  const importantTasks = importantTasksData?.tasks ?? [];
  const importantStats = importantTasksData;

  const todayMeetingsData = data?.getDashboardWidgets?.todayMeetings;
  const todayMeetings = todayMeetingsData?.meetings ?? [];
  const meetingStats = todayMeetingsData;

  const upcomingMeetingsCount = todayMeetings.filter(m => m.isUpcoming).length;

  if (loading) {
    return <div>Đang tải dữ liệu...</div>;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <Dialog>
        <div className="flex items-center justify-between gap-1 mb-3">
          <TitleWithDescription
            title="Công việc quan trọng"
            classNameTitle="text-base"
            className="mb-0"
          />
          <DialogTrigger asChild>
            <Button type="button" variant="link">Xem tất cả</Button>
          </DialogTrigger>
        </div>

        {/* Statistics for Important Tasks */}
        <div className="flex gap-4 mb-2 text-xs text-gray-500">
          <div>
            Tổng:
            <span className="font-semibold text-gray-700">{importantStats?.totalImportantTasks ?? 0}</span>
          </div>
          <div>
            Quá hạn:
            <span className="font-semibold text-red-500">{importantStats?.overdueTasks ?? 0}</span>
          </div>
        </div>

        <div className="space-y-3">
          {importantTasks.slice(0, 3).map((task, idx) => {
            const key = `${idx}`;
            return (
              <ImportantTasks
                key={key}
                title={task.title}
                deadline={task.formattedDeadline}
                priorityText={task.priorityLabel}
                color={task.priorityColor as any}
              />
            );
          })}
        </div>

        {/* Modal for all tasks */}
        <DialogContent size="xl">
          <DialogHeader>
            <DialogTitle>Tất cả công việc quan trọng</DialogTitle>
          </DialogHeader>
          <DialogBody className="max-h-[70vh] overflow-y-auto">
            <div className="space-y-3">
              {importantTasks.length === 0 && <div className="text-center text-gray-500 py-8">Không có công việc quan trọng nào.</div>}
              {importantTasks.map((task, idx) => {
                const key = `${idx}`;
                return (
                  <ImportantTasks
                    key={key}
                    title={task.title}
                    deadline={task.formattedDeadline}
                    priorityText={task.priorityLabel}
                    color={task.priorityColor as any}
                  />
                );
              })}
            </div>
          </DialogBody>
          <DialogClose asChild>
            <Button type="button" variant="outline" className="mt-4 w-full">Đóng</Button>
          </DialogClose>
        </DialogContent>
      </Dialog>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <TitleWithDescription
          title="Lịch quan trọng hôm nay"
          classNameTitle="text-base"
          className="mb-3"
        />
        {/* Statistics for Meetings */}
        <div className="flex gap-4 mb-2 text-xs text-gray-500">
          <div>
            Tổng:
            <span className="font-semibold text-gray-700">{meetingStats?.totalTodayMeetings ?? 0}</span>
          </div>
          <div>
            Sắp diễn ra:
            <span className="font-semibold text-blue-600">{upcomingMeetingsCount}</span>
          </div>
          <div>
            Cuộc họp tiếp theo:
            <span className="font-semibold text-green-600">{meetingStats?.nextMeetingIn || '-'}</span>
          </div>
        </div>
        <div className="space-y-3">
          {todayMeetings.slice(0, 4).map((meeting, idx) => {
            const key = `${idx}`;
            return (
              <UpcomingSchedule
                key={key}
                icon={null}
                location={meeting.location || ''}
                time={meeting.formattedTimeRange}
                title={meeting.title}
                color={undefined}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TasksAndSchedule;
