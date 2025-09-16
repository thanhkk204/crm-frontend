/* eslint-disable style/indent */
'use client';

import { IconDownload, IconFileDownload, IconPlus } from '@tabler/icons-react';
import { get } from 'lodash-es';
import { AlertTriangle, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { IoMdClose } from 'react-icons/io';
import CardUI from '@/components/core-ui/card-ui';
import EmtyCard from '@/components/core-ui/emty-card';
import TextWithIcon from '@/components/design/text-with-icon';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalTaskDEFTechnology from '@/components/modal/task/modal-task-def-technology';
import ModalWorkManagement from '@/components/modal/work-management/modal-work-management';
import { Button } from '@/components/shadcn-ui/button';
import { Progress } from '@/components/shadcn-ui/progress';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/shadcn-ui/tabs';
import StatisticsCard from '@/components/tasks/statistics-card';
import RenderLoopChildren from '@/components/ui/render-loop-chilren';
import {
  optionsTaskPriority,
  optionsTaskStatusNew,
  optionsTaskStatusProgress,
  optionsTaskType,
  optionTasks,
} from '@/configs/options/task';
import { pageIndexType } from '@/constants/ai-suggestion';
import { useActiveTabProvider } from '@/contexts/active-tab-provider';
import { useAiSuggestion } from '@/contexts/ai-suggestion-provider';
import {
  OrderByDirection,
  useFindManyTasksQuery,
  useGetDashboardTasksQuery,
  useGetTaskClassificationDtoQuery,
  useGetTaskOverviewQuery,
} from '@/generated/graphql';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { cn } from '@/utils/cn';
import { joinFullName, numberMoneyVND } from '@/utils/functions';
import { formatReplaceKey } from '@/utils/join-url';
import CalendarTimeline from './(components)/calendar-timeline';
import RecentTask from './(components)/recent-task';
import WorkList from './(components)/work-list';

const WorkManagement = () => {
  const { isWorkManagementOpen, hide } = useAiSuggestion();
  const { tab, handleTab } = useActiveTabProvider();
  const [selectedStatsFilter] = useState<string>('');
  const { isOpen, onClose, onOpen } = useDisclosure();
  const {
    isOpen: isOpenDef,
    onClose: onCloseDef,
    handleForm: onOpenDef,
    values: workData,
  } = useInitModal<any>(undefined);
  const { data } = useGetTaskOverviewQuery();
  const { data: dataTaskClassification } = useGetTaskClassificationDtoQuery();
  const { data: dataTask, loading: loadingTask } = useFindManyTasksQuery({
    variables: {
      limit: 5,
      orderBy: {
        createdAt: OrderByDirection.DescNullsFirst,
      },
    },
  });
  const { data: datatDashboardTasks } = useGetDashboardTasksQuery();

  const tasks = (dataTask?.tasks?.edges ?? []);

  const totalCountPriorities = useMemo(() => {
    return (
      dataTaskClassification?.getTaskClassificationDto?.priorities ?? []
    )?.reduce((total, current) => {
      return total + (current?.count ?? 0);
    }, 0);
  }, [dataTaskClassification]);

  return (
    <div>
      <TitleWithDescription
        title="Quản lý công việc"
        description="Hệ thống quản lý công việc thông minh với AI"
        headingLevel="h1"
      >
        <Tabs
          value={tab}
          onValueChange={handleTab}
          className="w-full mt-5"
        >
          <TabsList>
            <TabsTrigger value="overview">Tổng quan</TabsTrigger>
            <TabsTrigger value="list">Danh sách</TabsTrigger>
            <TabsTrigger value="calendar">Lịch</TabsTrigger>
          </TabsList>

          <div className="mt-5">
            <TabsContent value="overview" className="space-y-5">
              <TitleWithDescription
                title="Tổng quan & Báo cáo Công việc"
                headingLevel="h3"
                classNameHeader="[&>h3]:text-base"
                className="flex items-center justify-between gap-5"
              >
                <div className="flex items-center gap-3">
                  <Button
                    onClick={onOpen}
                    size="sm"
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg"
                  >
                    <IconPlus className="w-4 h-4 mr-2" />
                    Tạo công việc
                  </Button>
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg"
                  >
                    <IconDownload className="w-4 h-4 mr-2" />
                    Xuất Excel
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-gray-300 hover:bg-gray-50 shadow-sm"
                  >
                    <IconFileDownload className="w-4 h-4 mr-2" />
                    Xuất PDF
                  </Button>
                </div>
              </TitleWithDescription>

              {/* Statistics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                {optionsTaskStatusNew?.map((opt) => {
                  const currentValue = data?.getTaskOverview?.find(
                    item => item?.status === opt?.value,
                  );
                  const count = currentValue?.count ?? 0;
                  const changeCount = currentValue?.changeCount ?? 0;
                  return (
                    <StatisticsCard
                      key={opt?.value}
                      title={opt?.label}
                      color={opt?.color as any}
                      icon="IconFileText"
                      value={numberMoneyVND(count)}
                      active={selectedStatsFilter === 'total'}
                      rato={(
                        <>
                          {changeCount > 0 ? '+' : ''}
                          {changeCount}
                        </>
                      )}
                    />
                  );
                })}
              </div>

              {/* AI Suggestions Row */}

              {
                isWorkManagementOpen && (
                  <div className="relative">
                 {/* Nút ẩn */}
                      <div className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2">
                        <button
                          type="button"
                          onClick={() => hide(pageIndexType.workManagement)}
                          className="p-1.5 rounded-full bg-red-500 hover:bg-red-600 transition-colors text-white"
                          aria-label="Ẩn gợi ý AI"
                        >
                          <IoMdClose size={16} />
                        </button>
                      </div>
                        <CardUI
                          gradientForm="purple"
                          gradientTo="blue"
                          border="blue"
                          className="p-6 border-purple-200"
                        >
                <div className="flex items-center justify-between mb-4">
                  <TextWithIcon
                    color="purple"
                    icon="Bot"
                    title="Gợi ý từ AI"
                    description="Phân tích thông minh từ dữ liệu công việc"
                    classNameTitle="text-base font-bold"
                  />
                  <div className="flex items-center space-x-1 text-xs text-purple-600 bg-purple-100 px-2 py-1 rounded-full">
                    <Sparkles className="w-3 h-3" />
                    <span>Smart</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <CardUI
                    bg="blue"
                    border="blue"
                    rounded="lg"
                    shadow="md"
                  >
                    <h4 className="font-medium text-blue-800 mb-2">
                      Công việc ưu tiên
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">
                          Hoàn thiện báo cáo quý II - Deadline: 16/06/2025
                        </span>
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">
                          Cập nhật nội dung website mới - Deadline: 18/06/2025
                        </span>
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">
                          Liên hệ với khách hàng VIP về gia hạn hợp đồng -
                          Deadline: 20/06/2025
                        </span>
                      </li>
                    </ul>
                  </CardUI>

                  <CardUI bg="green" border="green" rounded="lg" shadow="md">
                    <h4 className="font-medium text-blue-800 mb-2">
                      Công việc ưu tiên
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">
                          Hoàn thiện báo cáo quý II - Deadline: 16/06/2025
                        </span>
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">
                          Cập nhật nội dung website mới - Deadline: 18/06/2025
                        </span>
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">
                          Liên hệ với khách hàng VIP về gia hạn hợp đồng -
                          Deadline: 20/06/2025
                        </span>
                      </li>
                    </ul>
                  </CardUI>

                  <CardUI bg="purple" border="purple" rounded="lg" shadow="md">
                    <h4 className="font-medium text-blue-800 mb-2">
                      Công việc ưu tiên
                    </h4>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">
                          Hoàn thiện báo cáo quý II - Deadline: 16/06/2025
                        </span>
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">
                          Cập nhật nội dung website mới - Deadline: 18/06/2025
                        </span>
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">
                          Liên hệ với khách hàng VIP về gia hạn hợp đồng -
                          Deadline: 20/06/2025
                        </span>
                      </li>
                    </ul>
                  </CardUI>
                </div>
                        </CardUI>
                  </div>
                )
              }

              {/* Detailed Priority Insights */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {optionTasks?.map((task) => {
                  const values = get(
                    datatDashboardTasks?.getDashboardTasks,
                    task?.key,
                  );
                  return (
                    <CardUI
                      key={task?.key}
                      gradientForm={task?.gradientForm}
                      gradientTo={task?.gradientTo}
                      border={task?.border}
                      rounded="lg"
                      shadow="md"
                      className="p-6"
                    >
                      <TextWithIcon
                        color={task?.color}
                        icon={task?.icon}
                        title={task?.label}
                        description={task?.desc}
                        classNameTitle="text-base font-bold"
                        className="mb-4"
                      />

                      <div className="space-y-3">
                        {task?.options?.map((opt, index) => {
                          const key = `${index}`;
                          const value = get(values, opt?.key);
                          const arrDynamic = opt?.arrDynamic ?? [];
                          const isDynamic = arrDynamic?.length > 0;
                          const desc = isDynamic
                            ? formatReplaceKey(
                              opt?.desc ?? '',
                              ...arrDynamic?.map(key => get(values, key)),
                            )
                            : opt?.desc;

                          return (
                            <div
                              key={key}
                              className={cn(
                                'bg-white rounded-lg p-4 border',
                                opt?.border,
                              )}
                            >
                              <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium text-gray-700">
                                  {opt?.label}
                                </span>
                                <span
                                  className={cn(
                                    'text-lg font-bold',
                                    opt?.color,
                                  )}
                                >
                                  {numberMoneyVND(value ?? 0)}
                                </span>
                              </div>
                              <div className="text-xs text-gray-500">
                                {desc}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </CardUI>
                  );
                })}
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Task Type Distribution Chart - Split into 2 horizontal tables */}
                <div className="bg-white rounded-lg border border-gray-200 p-6">
                  <TextWithIcon
                    color="blue"
                    icon="IconChartArcs"
                    title="Phân loại công việc"
                    description="Thống kê theo loại và ưu tiên"
                    classNameTitle="text-base font-bold"
                    className="mb-4"
                  />

                  {/* First and Second tables side by side */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    {/* First horizontal table - Task Categories */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-3">
                        Theo loại công việc
                      </h4>
                      <div className="space-y-3">
                        {optionsTaskType?.slice(0, 3)?.map((opt) => {
                          const current
                            = dataTaskClassification?.getTaskClassificationDto?.task?.find(
                              item => item?.type === opt?.value,
                            );
                          const count = current?.count ?? 0;
                          const ratio
                            = totalCountPriorities > 0
                              ? Math.round((count / totalCountPriorities) * 100)
                              : 0;
                          return (
                            <div
                              key={opt?.value}
                              className={cn('rounded-lg p-3', opt?.bgColor)}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <div
                                    className={cn(
                                      'w-4 h-4 bg-current rounded-full',
                                      opt?.text,
                                    )}
                                  >
                                  </div>
                                  <span className="text-sm font-medium text-gray-700">
                                    {opt?.label ?? ''}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Progress
                                    value={ratio}
                                    className={cn(
                                      'bg-gray-200 [&>*]:bg-current w-36',
                                      opt?.text,
                                    )}
                                  />
                                  <span
                                    className={cn(
                                      'text-lg font-bold min-w-14 text-right',
                                      opt?.text,
                                    )}
                                  >
                                    {numberMoneyVND(current?.count ?? 0)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Second horizontal table - Priority Distribution */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-3">
                        Theo mức độ ưu tiên
                      </h4>
                      <div className="space-y-3">
                        {optionsTaskPriority?.map((task) => {
                          const current
                            = dataTaskClassification?.getTaskClassificationDto?.priorities?.find(
                              item => item?.type === task?.value,
                            );
                          const count = current?.count ?? 0;
                          const ratio
                            = totalCountPriorities > 0
                              ? Math.round((count / totalCountPriorities) * 100)
                              : 0;
                          return (
                            <div
                              key={task?.value}
                              className={cn('rounded-lg p-3', task?.bgColor)}
                            >
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <div
                                    className={cn(
                                      'w-4 h-4 bg-current rounded-full',
                                      task?.text,
                                    )}
                                  >
                                  </div>
                                  <span className="text-sm font-medium text-gray-700">
                                    {task?.label ?? ''}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Progress
                                    value={ratio}
                                    className={cn(
                                      'bg-gray-200 [&>*]:bg-current w-36',
                                      task?.text,
                                    )}
                                  />
                                  <span
                                    className={cn(
                                      'text-lg font-bold min-w-14 text-right',
                                      task?.text,
                                    )}
                                  >
                                    {numberMoneyVND(current?.count ?? 0)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Progress Overview - Keep as grid */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3">
                      Tình trạng tiến độ
                    </h4>
                    <div className="grid grid-cols-3 gap-3">
                      {optionsTaskStatusProgress.map((opt) => {
                        const current
                          = dataTaskClassification?.getTaskClassificationDto?.status?.find(
                            st => st?.type === opt?.value,
                          );
                        return (
                          <div
                            className={cn(
                              'text-center p-3 rounded-lg',
                              opt?.bgColor,
                              opt?.color,
                            )}
                            key={opt?.value}
                          >
                            <div className="text-lg font-bold text-current">
                              {current?.count ?? 0}
                            </div>
                            <div className="text-xs text-current">
                              {opt?.label}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Recent Tasks */}
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <div className="p-6 border-b border-gray-100">
                    <TextWithIcon
                      color="green"
                      icon="IconClock"
                      title="Công việc gần đây"
                      description="5 công việc mới nhất"
                      classNameTitle="text-base font-bold"
                      className="mb-4"
                    />
                  </div>
                  <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
                    <RenderLoopChildren
                      loading={loadingTask}
                      renderLoading={<RecentTask isSkeleton />}
                      loop={5}
                    >
                      {(tasks)?.map((item) => {
                        const task = item?.node;
                        return (
                          <RecentTask
                            key={task?.id ?? ''}
                            title={task?.title ?? ''}
                            description={task?.body ?? ''}
                            dueDate={task?.dueAt ?? undefined}
                            assigneeName={joinFullName(task?.assignee)}
                            priority={task?.priority}
                            status={task?.status}
                            onClickAction={() => onOpenDef(task)}
                          />
                        );
                      })}

                      {(tasks)?.length <= 0 && (
                        <EmtyCard />
                      )}
                    </RenderLoopChildren>
                  </div>
                  {tasks?.length > 0 && (
                    <div className="p-4 bg-gray-50 border-t border-gray-100 mt-auto">
                      <button
                        type="button"
                        className="w-full text-center text-sm text-blue-600 hover:text-blue-800 font-medium"
                        onClick={() => handleTab('list')}
                      >
                        Xem tất cả công việc →
                      </button>
                    </div>
                  )}

                </div>
              </div>
            </TabsContent>

            <TabsContent value="list">
              <WorkList />
            </TabsContent>

            <TabsContent value="calendar">
              <CalendarTimeline />
            </TabsContent>
          </div>
        </Tabs>
      </TitleWithDescription>

      <ModalWorkManagement open={isOpen} onClose={onClose} />

      <ModalTaskDEFTechnology
        open={isOpenDef}
        onClose={onCloseDef}
        workData={workData}
      />
    </div>
  );
};

export default WorkManagement;
