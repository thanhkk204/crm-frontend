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
import { useDashboardTaskMeetingQuery } from '@/generated/graphql';

const TasksAndSchedule = () => {
  const { data } = useDashboardTaskMeetingQuery();

  const importantTasks = data?.events?.tasks ?? [];
  const todayMeetings = data?.events?.meetings ?? [];
  // meetingStats: tổng số, sắp diễn ra, cuộc họp tiếp theo (tùy logic FE, vì API mới chỉ trả mảng meetings)
  const meetingStats = {
    totalTodayMeetings: todayMeetings.length,
    nextMeetingIn: todayMeetings[0]?.startsAt ? todayMeetings[0].startsAt : '-',
  };
  const upcomingMeetingsCount = todayMeetings.filter((m) => {
    if (!m.startsAt) {
      return false;
    }
    const now = new Date();
    const start = new Date(m.startsAt);
    return start > now;
  }).length;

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
            <Button type="button" variant="link">
              Xem tất cả
            </Button>
          </DialogTrigger>
        </div>

        <div className="space-y-2">
          {importantTasks.slice(0, 4).map((task, idx) => {
            const key = `${idx}`;
            // Map lại props cho đúng API mới
            // deadline: dùng dueAt, priorityText: dùng priority, color: dùng priority (hoặc status)
            return (
              <ImportantTasks
                key={key}
                title={task.title}
                deadline={task.dueAt}
                priorityText={task.priority}
                color={task.priority as any}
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
              {importantTasks.length === 0 && (
                <div className="text-center text-gray-500 py-8">
                  Không có công việc quan trọng nào.
                </div>
              )}
              {importantTasks.map((task, idx) => {
                const key = `${idx}`;
                return (
                  <ImportantTasks
                    key={key}
                    title={task.title}
                    deadline={task.dueAt}
                    priorityText={task.priority}
                    color={task.priority as any}
                  />
                );
              })}
            </div>
          </DialogBody>
          <DialogClose asChild>
            <Button type="button" variant="outline" className="mt-4 w-full">
              Đóng
            </Button>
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
            <span className="font-semibold text-gray-700">
              {meetingStats?.totalTodayMeetings ?? 0}
            </span>
          </div>
          <div>
            Sắp diễn ra:
            <span className="font-semibold text-blue-600">
              {upcomingMeetingsCount}
            </span>
          </div>
          <div>
            Cuộc họp tiếp theo:
            <span className="font-semibold text-green-600">
              {meetingStats?.nextMeetingIn || '-'}
            </span>
          </div>
        </div>
        <div className="space-y-2">
          {todayMeetings.length > 0
            ? todayMeetings.slice(0, 4).map((meeting, idx) => {
                const key = `${idx}`;
                // Xác định meetingType dựa trên title hoặc description
                let meetingType: 'meeting' | 'demo' | 'call' | 'review'
                  = 'meeting';
                let icon = (
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                      clipRule="evenodd"
                    />
                  </svg>
                );

                if (meeting.title?.toLowerCase().includes('demo')) {
                  meetingType = 'demo';
                  icon = (
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  );
                } else if (
                  meeting.title?.toLowerCase().includes('call')
                  || meeting.title?.toLowerCase().includes('gọi')
                ) {
                  meetingType = 'call';
                  icon = (
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  );
                } else if (meeting.title?.toLowerCase().includes('review')) {
                  meetingType = 'review';
                }

                // location: không có thì fallback 'Phòng họp A', time: dùng startsAt-endsAt
                let location = 'Phòng họp A';
                if (meeting.description) {
                  location = meeting.description;
                }
                let time = '';
                if (meeting.startsAt && meeting.endsAt) {
                  // Nếu là kiểu string chứa số (timestamp dạng string), parse về number
                  const startNum
                    = typeof meeting.startsAt === 'string'
                      ? Number(meeting.startsAt)
                      : meeting.startsAt;
                  const endNum
                    = typeof meeting.endsAt === 'string'
                      ? Number(meeting.endsAt)
                      : meeting.endsAt;
                  const start = new Date(startNum);
                  const end = new Date(endNum);
                  const pad = (n: number) => n.toString().padStart(2, '0');
                  time = `${pad(start.getHours())}:${pad(start.getMinutes())} - ${pad(end.getHours())}:${pad(end.getMinutes())}`;
                }

                return (
                  <UpcomingSchedule
                    key={key}
                    icon={icon}
                    location={location}
                    time={time}
                    title={meeting.title}
                    meetingType={meetingType}
                  />
                );
              }) // Dữ liệu mẫu giống hình ảnh khi không có meeting
            : [
                {
                  title: 'Họp báo cáo tuần với team',
                  time: '10:00 - 11:00',
                  location: 'Phòng họp A',
                  meetingType: 'meeting' as const,
                  icon: (
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ),
                },
                {
                  title: 'Demo sản phẩm cho DEF Company',
                  time: '14:30 - 15:30',
                  location: 'Online Meeting',
                  meetingType: 'demo' as const,
                  icon: (
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                },
                {
                  title: 'Cuộc gọi tư vấn khách hàng mới',
                  time: '16:00 - 16:30',
                  location: 'Số điện thoại',
                  meetingType: 'call' as const,
                  icon: (
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  ),
                },
                {
                  title: 'Họp review dự án với khách hàng',
                  time: '17:30 - 18:00',
                  location: 'Zoom Meeting',
                  meetingType: 'review' as const,
                  icon: (
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ),
                },
              ].map((meeting, idx) => (
                <UpcomingSchedule
                  key={idx}
                  icon={meeting.icon}
                  location={meeting.location}
                  time={meeting.time}
                  title={meeting.title}
                  meetingType={meeting.meetingType}
                />
              ))}
        </div>
      </div>
    </div>
  );
};

export default TasksAndSchedule;
