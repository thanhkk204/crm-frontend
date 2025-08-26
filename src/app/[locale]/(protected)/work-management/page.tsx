'use client';

import Calendar from '@/components/calendar/calendar';
import { CalendarProvider } from '@/components/calendar/calendar-context';
import CardUI from '@/components/core-ui/card-ui';
import EmtyCard from '@/components/core-ui/emty-card';
import TextWithIcon from '@/components/design/text-with-icon';
import TitleWithDescription from '@/components/design/title-with-description';
import ModalTaskDEFTechnology from '@/components/modal/task/modal-task-def-technology';
import ModalWorkManagement from '@/components/modal/work-management/modal-work-management';
import { Button } from '@/components/shadcn-ui/button';
import { Progress } from '@/components/shadcn-ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/shadcn-ui/tabs';
import StatisticsCard from '@/components/tasks/statistics-card';
import RenderLoopChildren from '@/components/ui/render-loop-chilren';
import { optionsTaskPriority, optionsTaskStatusNew, optionsTaskStatusProgress, optionsTaskType } from '@/configs/options/task';
import { OrderByDirection, useFindManyTasksQuery, useGetTaskClassificationDtoQuery, useGetTaskOverviewQuery } from '@/generated/graphql';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { cn } from '@/utils/cn';
import { joinFullName, numberMoneyVND } from '@/utils/functions';
import { IconDownload, IconFileDownload, IconPlus } from '@tabler/icons-react';
import {
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import RecentTask from './(components)/recent-task';
import WorkList from './(components)/work-list';

const WorkManagement = () => {
  const [selectedStatsFilter] = useState<string>('');
  const [activeTask, setActiveTask] = useState('overview');
  const { isOpen, onClose, onOpen } = useDisclosure();
  const { isOpen: isOpenDef, onClose: onCloseDef, onOpen: onOpenDef } = useDisclosure();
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

  const totalCountPriorities = useMemo(() => {
    return (dataTaskClassification?.getTaskClassificationDto?.priorities ?? [])?.reduce((total, current) => {
      return total + (current?.count ?? 0);
    }, 0);
  }, [dataTaskClassification]);

  const tasks = [
    {
      id: '1',
      title: 'Gọi lead Công ty ABC',
      description: 'Liên hệ tư vấn gói phần mềm quản lý nhân sự',
      dueDate: '2025-07-15T10:00:00',
      priority: 'high',
      status: 'pending',
      progress: 0,
      assignedTo: '1',
      tags: ['Khẩn cấp', 'VIP'],
      relatedType: 'lead',
      relatedId: '1',
      relatedName: 'Công ty ABC',
      relatedInfo: { phone: '0987654321' },
      internalNotes: 'Khách quan tâm đến tính năng chấm công tự động',
      progressNotes: [],
      isAutoCreated: false,
      reminders: [],
      customReminders: [],
      createdAt: '2025-07-01T09:00:00',
      createdBy: '2',
      updatedAt: '2025-07-01T09:00:00',
      history: [],
    },
    {
      id: '2',
      title: 'Gửi hợp đồng ORD-001',
      description: 'Gửi hợp đồng phần mềm CRM cho Công ty ABC',
      dueDate: '2025-07-10T15:00:00',
      priority: 'medium',
      status: 'in_progress',
      progress: 50,
      assignedTo: '1',
      tags: ['Hợp đồng'],
      relatedType: 'order',
      relatedId: '1',
      relatedName: 'ORD-001',
      relatedInfo: { orderNumber: 'ORD-001', orderStatus: 'confirmed' },
      internalNotes: 'Đã trao đổi với khách về điều khoản thanh toán',
      progressNotes: [],
      isAutoCreated: true,
      autoTrigger: 'order_confirmed',
      reminders: [],
      customReminders: [],
      createdAt: '2025-06-28T16:00:00',
      createdBy: 'system',
      updatedAt: '2025-07-01T14:00:00',
      history: [],
    },
    {
      id: '3',
      title: 'Chăm sóc khách hàng VIP',
      description: 'Liên hệ chăm sóc và tư vấn sản phẩm mới',
      dueDate: '2025-07-20T14:00:00',
      priority: 'high',
      status: 'pending',
      progress: 0,
      assignedTo: '2',
      tags: ['VIP', 'Chăm sóc'],
      relatedType: 'customer',
      relatedId: '1',
      relatedName: 'Công ty ABC',
      relatedInfo: { phone: '0987654321' },
      internalNotes: 'Khách hàng đã mua sản phẩm 6 tháng trước',
      progressNotes: [],
      isAutoCreated: false,
      reminders: [],
      customReminders: [],
      createdAt: '2025-07-01T08:30:00',
      createdBy: '1',
      updatedAt: '2025-07-01T08:30:00',
      history: [],
    },
    {
      id: '4',
      title: 'Demo sản phẩm cho DEF Technology',
      description: 'Thực hiện demo tính năng quản lý dự án và báo cáo',
      dueDate: '2025-07-03T15:00:00',
      priority: 'high',
      status: 'pending',
      progress: 0,
      assignedTo: '4',
      tags: ['Demo', 'Tech', 'Hot'],
      relatedType: 'lead',
      relatedId: '3',
      relatedName: 'Công ty DEF Technology',
      relatedInfo: { phone: '0987654324' },
      internalNotes: 'Khách yêu cầu demo chi tiết về API integration',
      progressNotes: [],
      isAutoCreated: false,
      reminders: [],
      customReminders: [],
      createdAt: '2025-07-01T10:15:00',
      createdBy: '1',
      updatedAt: '2025-07-01T10:15:00',
      history: [],
    },
    {
      id: '5',
      title: 'Follow up lead Lê Thị Mai',
      description: 'Gọi điện follow up sau khi gửi proposal',
      dueDate: '2025-07-02T09:30:00',
      priority: 'medium',
      status: 'pending',
      progress: 0,
      assignedTo: '1',
      tags: ['Follow up', 'SME'],
      relatedType: 'lead',
      relatedId: '4',
      relatedName: 'Lê Thị Mai',
      relatedInfo: { phone: '0987654325' },
      internalNotes: 'Đã gửi proposal vào ngày 30/6, cần follow up',
      progressNotes: [],
      isAutoCreated: false,
      reminders: [],
      customReminders: [],
      createdAt: '2025-07-01T11:00:00',
      createdBy: '3',
      updatedAt: '2025-07-01T11:00:00',
      history: [],
    },
    {
      id: '6',
      title: 'Chuẩn bị hợp đồng GHI Solutions',
      description: 'Soạn thảo hợp đồng enterprise cho GHI Solutions',
      dueDate: '2025-07-05T17:00:00',
      priority: 'high',
      status: 'in_progress',
      progress: 30,
      assignedTo: '6',
      tags: ['Hợp đồng', 'Enterprise', 'VIP'],
      relatedType: 'lead',
      relatedId: '5',
      relatedName: 'Công ty GHI Solutions',
      relatedInfo: { phone: '0987654326' },
      internalNotes: 'Khách yêu cầu customization đặc biệt, cần thỏa thuận thêm',
      progressNotes: [],
      isAutoCreated: false,
      reminders: [],
      customReminders: [],
      createdAt: '2025-06-30T14:00:00',
      createdBy: '2',
      updatedAt: '2025-07-01T16:00:00',
      history: [],
    },
    {
      id: '7',
      title: 'Technical support cho order ORD-003',
      description: 'Hỗ trợ setup và training cho DEF Technology',
      dueDate: '2025-07-08T10:00:00',
      priority: 'medium',
      status: 'pending',
      progress: 0,
      assignedTo: '7',
      tags: ['Support', 'Training'],
      relatedType: 'order',
      relatedId: '3',
      relatedName: 'ORD-003',
      relatedInfo: { orderNumber: 'ORD-003', orderStatus: 'delivered' },
      internalNotes: 'Khách yêu cầu training cho 20 users',
      progressNotes: [],
      isAutoCreated: true,
      autoTrigger: 'order_delivered',
      reminders: [],
      customReminders: [],
      createdAt: '2025-06-29T09:00:00',
      createdBy: 'system',
      updatedAt: '2025-06-29T09:00:00',
      history: [],
    },
    {
      id: '8',
      title: 'Check-in với MNO Group',
      description: 'Gọi điện check tình hình sử dụng sản phẩm',
      dueDate: '2025-07-10T14:00:00',
      priority: 'low',
      status: 'pending',
      progress: 0,
      assignedTo: '8',
      tags: ['Check-in', 'Customer Success'],
      relatedType: 'customer',
      relatedId: '6',
      relatedName: 'Công ty MNO Group',
      relatedInfo: { phone: '0987654329' },
      internalNotes: 'Khách hàng mới sử dụng 1 tháng, cần check satisfaction',
      progressNotes: [],
      isAutoCreated: false,
      reminders: [],
      customReminders: [],
      createdAt: '2025-07-01T08:00:00',
      createdBy: '6',
      updatedAt: '2025-07-01T08:00:00',
      history: [],
    },
    {
      id: '9',
      title: 'Tư vấn upgrade cho Startup JKL',
      description: 'Thuyết trình các gói upgrade và add-ons',
      dueDate: '2025-07-12T11:00:00',
      priority: 'medium',
      status: 'pending',
      progress: 0,
      assignedTo: '5',
      tags: ['Upgrade', 'Upsell'],
      relatedType: 'customer',
      relatedId: '5',
      relatedName: 'Startup JKL',
      relatedInfo: { phone: '0987654328' },
      internalNotes: 'Startup đang phát triển nhanh, có nhu cầu mở rộng',
      progressNotes: [],
      isAutoCreated: false,
      reminders: [],
      customReminders: [],
      createdAt: '2025-07-01T13:30:00',
      createdBy: '2',
      updatedAt: '2025-07-01T13:30:00',
      history: [],
    },
    {
      id: '10',
      title: 'Xử lý complaint từ khách hàng XYZ',
      description: 'Giải quyết vấn đề về hiệu năng hệ thống',
      dueDate: '2025-07-02T16:00:00',
      priority: 'high',
      status: 'in_progress',
      progress: 70,
      assignedTo: '3',
      tags: ['Urgent', 'Bug Fix', 'Support'],
      relatedType: 'customer',
      relatedId: '2',
      relatedName: 'Công ty XYZ',
      relatedInfo: { phone: '0987654323' },
      internalNotes: 'Đã identify root cause, đang implement fix',
      progressNotes: [],
      isAutoCreated: false,
      reminders: [],
      customReminders: [],
      createdAt: '2025-06-30T18:00:00',
      createdBy: '8',
      updatedAt: '2025-07-01T15:00:00',
      history: [],
    },
    {
      id: '11',
      title: 'Báo giá cho Doanh nghiệp PQR',
      description: 'Chuẩn bị báo giá chi tiết cho gói Standard',
      dueDate: '2025-07-04T12:00:00',
      priority: 'medium',
      status: 'completed',
      progress: 100,
      assignedTo: '2',
      tags: ['Báo giá', 'Standard'],
      relatedType: 'lead',
      relatedId: '7',
      relatedName: 'Doanh nghiệp PQR',
      relatedInfo: { phone: '0987654330' },
      internalNotes: 'Đã gửi báo giá và đang chờ phản hồi',
      progressNotes: [],
      isAutoCreated: false,
      reminders: [],
      customReminders: [],
      createdAt: '2025-06-28T10:00:00',
      createdBy: '1',
      updatedAt: '2025-07-01T09:00:00',
      completedAt: '2025-07-01T09:00:00',
      history: [],
    },
    {
      id: '12',
      title: 'Onboarding Tập đoàn STU',
      description: 'Hướng dẫn setup và training cho enterprise customer',
      dueDate: '2025-07-15T09:00:00',
      priority: 'high',
      status: 'pending',
      progress: 0,
      assignedTo: '8',
      tags: ['Onboarding', 'Enterprise', 'Training'],
      relatedType: 'customer',
      relatedId: '8',
      relatedName: 'Tập đoàn STU',
      relatedInfo: { phone: '0987654331' },
      internalNotes: 'Enterprise customer với 500+ users, cần plan cẩn thận',
      progressNotes: [],
      isAutoCreated: true,
      autoTrigger: 'enterprise_signup',
      reminders: [],
      customReminders: [],
      createdAt: '2025-06-30T20:00:00',
      createdBy: 'system',
      updatedAt: '2025-06-30T20:00:00',
      history: [],
    },
  ];

  return (
    <div>
      <TitleWithDescription
        title="Quản lý công việc"
        description="Hệ thống quản lý công việc thông minh với AI"
        headingLevel="h1"
      >
        <Tabs value={activeTask} onValueChange={setActiveTask} className="w-full mt-5">
          <TabsList>
            <TabsTrigger
              value="overview"
            >
              Tổng quan
            </TabsTrigger>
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
                  <Button size="sm" className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white shadow-lg">
                    <IconDownload className="w-4 h-4 mr-2" />
                    Xuất Excel
                  </Button>
                  <Button variant="outline" size="sm" className="border-gray-300 hover:bg-gray-50 shadow-sm">
                    <IconFileDownload className="w-4 h-4 mr-2" />
                    Xuất PDF
                  </Button>
                </div>
              </TitleWithDescription>

              {/* Statistics Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                {optionsTaskStatusNew?.map((opt) => {
                  const currentValue = data?.getTaskOverview?.find(item => item?.status === opt?.value);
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
              <CardUI gradientForm="purple" gradientTo="blue" border="blue" className="p-6 border-purple-200">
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
                  <CardUI bg="blue" border="blue" rounded="lg" shadow="md">
                    <h4 className="font-medium text-blue-800 mb-2">Công việc ưu tiên</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">Hoàn thiện báo cáo quý II - Deadline: 16/06/2025</span>
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">Cập nhật nội dung website mới - Deadline: 18/06/2025</span>
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">Liên hệ với khách hàng VIP về gia hạn hợp đồng - Deadline: 20/06/2025</span>
                      </li>
                    </ul>
                  </CardUI>

                  <CardUI bg="green" border="green" rounded="lg" shadow="md">
                    <h4 className="font-medium text-blue-800 mb-2">Công việc ưu tiên</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">Hoàn thiện báo cáo quý II - Deadline: 16/06/2025</span>
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">Cập nhật nội dung website mới - Deadline: 18/06/2025</span>
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">Liên hệ với khách hàng VIP về gia hạn hợp đồng - Deadline: 20/06/2025</span>
                      </li>
                    </ul>
                  </CardUI>

                  <CardUI bg="purple" border="purple" rounded="lg" shadow="md">
                    <h4 className="font-medium text-blue-800 mb-2">Công việc ưu tiên</h4>
                    <ul className="space-y-2">
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">Hoàn thiện báo cáo quý II - Deadline: 16/06/2025</span>
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">Cập nhật nội dung website mới - Deadline: 18/06/2025</span>
                      </li>
                      <li className="flex items-start">
                        <AlertTriangle className="w-4 h-4 text-red-500 mt-1 mr-2 flex-shrink-0" />
                        <span className="text-sm text-gray-700">Liên hệ với khách hàng VIP về gia hạn hợp đồng - Deadline: 20/06/2025</span>
                      </li>
                    </ul>
                  </CardUI>

                </div>
              </CardUI>

              {/* Detailed Priority Insights */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Priority Tasks Analysis */}
                <CardUI gradientForm="red" gradientTo="orange" border="red" rounded="lg" shadow="md" className="p-6">
                  <TextWithIcon
                    color="red"
                    icon="IconTarget"
                    title="Phân tích độ ưu tiên và thời hạn"
                    description="Phân tích thông minh từ dữ liệu công việc"
                    classNameTitle="text-base font-bold"
                    className="mb-4"
                  />

                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4 border border-red-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Quá hạn</span>
                        <span className="text-lg font-bold text-red-600">
                          {tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed').length}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        {tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed' && t.relatedType === 'lead').length}
                        {' '}
                        leads,
                        {' '}
                        {tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed' && t.relatedType === 'customer').length}
                        {' '}
                        khách hàng
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-orange-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Hết hạn hôm nay</span>
                        <span className="text-lg font-bold text-orange-600">
                          {tasks.filter((t) => {
                            const taskDate = new Date(t.dueDate).toDateString();
                            const today = new Date().toDateString();
                            return taskDate === today && t.status !== 'completed';
                          }).length}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        Cần hoàn thành trong ngày hôm nay
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-yellow-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Hết hạn ngày mai</span>
                        <span className="text-lg font-bold text-yellow-600">
                          {tasks.filter((t) => {
                            const taskDate = new Date(t.dueDate).toDateString();
                            const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toDateString();
                            return taskDate === tomorrow && t.status !== 'completed';
                          }).length}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        Cần chuẩn bị và lên kế hoạch
                      </div>
                    </div>
                  </div>
                </CardUI>

                <CardUI gradientForm="blue" gradientTo="indigo" border="blue" rounded="lg" shadow="md" className="p-6">
                  <TextWithIcon
                    color="blue"
                    icon="IconUser"
                    title="Công việc Khách hàng"
                    description="Theo dõi và chăm sóc khách hàng"
                    classNameTitle="text-base font-bold"
                    className="mb-4"
                  />

                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4 border border-red-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Quá hạn</span>
                        <span className="text-lg font-bold text-red-600">
                          {tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed').length}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        {tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed' && t.relatedType === 'lead').length}
                        {' '}
                        leads,
                        {' '}
                        {tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed' && t.relatedType === 'customer').length}
                        {' '}
                        khách hàng
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-orange-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Hết hạn hôm nay</span>
                        <span className="text-lg font-bold text-orange-600">
                          {tasks.filter((t) => {
                            const taskDate = new Date(t.dueDate).toDateString();
                            const today = new Date().toDateString();
                            return taskDate === today && t.status !== 'completed';
                          }).length}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        Cần hoàn thành trong ngày hôm nay
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-yellow-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Hết hạn ngày mai</span>
                        <span className="text-lg font-bold text-yellow-600">
                          {tasks.filter((t) => {
                            const taskDate = new Date(t.dueDate).toDateString();
                            const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toDateString();
                            return taskDate === tomorrow && t.status !== 'completed';
                          }).length}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        Cần chuẩn bị và lên kế hoạch
                      </div>
                    </div>
                  </div>
                </CardUI>

                <CardUI gradientForm="teal" gradientTo="cyan" border="teal" rounded="lg" shadow="md" className="p-6">
                  <TextWithIcon
                    color="red"
                    icon="IconTarget"
                    title="Phân tích độ ưu tiên và thời hạn"
                    description="Phân tích thông minh từ dữ liệu công việc"
                    classNameTitle="text-base font-bold"
                    className="mb-4"
                  />

                  <div className="space-y-3">
                    <div className="bg-white rounded-lg p-4 border border-red-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Quá hạn</span>
                        <span className="text-lg font-bold text-red-600">
                          {tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed').length}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        {tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed' && t.relatedType === 'lead').length}
                        {' '}
                        leads,
                        {' '}
                        {tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed' && t.relatedType === 'customer').length}
                        {' '}
                        khách hàng
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-orange-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Hết hạn hôm nay</span>
                        <span className="text-lg font-bold text-orange-600">
                          {tasks.filter((t) => {
                            const taskDate = new Date(t.dueDate).toDateString();
                            const today = new Date().toDateString();
                            return taskDate === today && t.status !== 'completed';
                          }).length}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        Cần hoàn thành trong ngày hôm nay
                      </div>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-yellow-100">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Hết hạn ngày mai</span>
                        <span className="text-lg font-bold text-yellow-600">
                          {tasks.filter((t) => {
                            const taskDate = new Date(t.dueDate).toDateString();
                            const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toDateString();
                            return taskDate === tomorrow && t.status !== 'completed';
                          }).length}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        Cần chuẩn bị và lên kế hoạch
                      </div>
                    </div>
                  </div>
                </CardUI>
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
                      <h4 className="text-sm font-medium text-gray-700 mb-3">Theo loại công việc</h4>
                      <div className="space-y-3">
                        {(optionsTaskType?.slice(0, 3))?.map((opt) => {
                          const current = dataTaskClassification?.getTaskClassificationDto?.task?.find(item => item?.type === opt?.value);
                          const count = current?.count ?? 0;
                          const ratio = totalCountPriorities > 0 ? Math.round((count / totalCountPriorities) * 100) : 0;
                          return (
                            <div key={opt?.value} className={cn('rounded-lg p-3', opt?.bgColor)}>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <div className={cn('w-4 h-4 bg-current rounded-full', opt?.text)}></div>
                                  <span className="text-sm font-medium text-gray-700">{opt?.label ?? ''}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Progress value={ratio} className={cn('bg-gray-200 [&>*]:bg-current w-36', opt?.text)} />
                                  <span className={cn('text-lg font-bold min-w-14 text-right', opt?.text)}>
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
                      <h4 className="text-sm font-medium text-gray-700 mb-3">Theo mức độ ưu tiên</h4>
                      <div className="space-y-3">
                        {optionsTaskPriority?.map((task) => {
                          const current = dataTaskClassification?.getTaskClassificationDto?.priorities?.find(item => item?.type === task?.value);
                          const count = current?.count ?? 0;
                          const ratio = totalCountPriorities > 0 ? Math.round((count / totalCountPriorities) * 100) : 0;
                          return (
                            <div key={task?.value} className={cn('rounded-lg p-3', task?.bgColor)}>
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-3">
                                  <div className={cn('w-4 h-4 bg-current rounded-full', task?.text)}></div>
                                  <span className="text-sm font-medium text-gray-700">{task?.label ?? ''}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Progress value={ratio} className={cn('bg-gray-200 [&>*]:bg-current w-36', task?.text)} />
                                  <span className={cn('text-lg font-bold min-w-14 text-right', task?.text)}>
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
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Tình trạng tiến độ</h4>
                    <div className="grid grid-cols-3 gap-3">
                      {optionsTaskStatusProgress.map((opt) => {
                        const current = dataTaskClassification?.getTaskClassificationDto?.status?.find(st => st?.type === opt?.value);
                        return (
                          <div className={cn('text-center p-3 rounded-lg', opt?.bgColor, opt?.color)} key={opt?.value}>
                            <div className="text-lg font-bold text-current">{current?.count ?? 0}</div>
                            <div className="text-xs text-current">{opt?.label}</div>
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
                      {(dataTask?.tasks?.edges ?? [])?.map((item) => {
                        const task = item?.node;
                        return (
                          <RecentTask
                            key={task?.id ?? ''}
                            title={task?.title ?? ''}
                            description={task?.bodyV2?.markdown ?? ''}
                            dueDate={task?.dueAt ?? undefined}
                            assigneeName={joinFullName(task?.assignee)}
                            priority={task?.priority}
                            status={task?.status}
                            onClickAction={onOpenDef}
                          />
                        );
                      })}

                      {(dataTask?.tasks?.edges ?? [])?.length <= 0 && <EmtyCard />}
                    </RenderLoopChildren>
                  </div>
                  <div className="p-4 bg-gray-50 border-t border-gray-100 mt-auto">
                    <button
                      type="button"
                      className="w-full text-center text-sm text-blue-600 hover:text-blue-800 font-medium"
                      onClick={() => setActiveTask('list')}
                    >
                      Xem tất cả công việc →
                    </button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="list">
              <WorkList />
            </TabsContent>

            <TabsContent value="calendar">
              <CalendarProvider>
                <Calendar />
              </CalendarProvider>
            </TabsContent>
          </div>
        </Tabs>
      </TitleWithDescription>

      <ModalWorkManagement
        open={isOpen}
        onClose={onClose}
      />

      <ModalTaskDEFTechnology
        open={isOpenDef}
        onClose={onCloseDef}
      />
    </div>
  );
};

export default WorkManagement;
