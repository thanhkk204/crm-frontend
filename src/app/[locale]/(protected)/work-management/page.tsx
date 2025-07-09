'use client';

import type { KanbanColumn, SalesActivityCardData } from '@/types/kanban';
import Calendar from '@/components/calendar/calendar';
import { CalendarProvider } from '@/components/calendar/calendar-context';
import CardUI from '@/components/core-ui/card-ui';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import TextWithIcon from '@/components/design/text-with-icon';
import TitleWithDescription from '@/components/design/title-with-description';
import KanbanBoard from '@/components/kanban/kanban-board';
import KanbanLeadCard from '@/components/kanban/kanban-lead-card';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/shadcn-ui/tabs';
import StatisticsCard from '@/components/tasks/statistics-card';
import { columnTableWorkManagement } from '@/configs/columns/work-management';
import { workManagementFakeData } from '@/configs/fake-data';
import { KANBAN_DATA } from '@/configs/kanban-data';
import { IconCheck, IconCircle, IconClock, IconDownload, IconFileDownload, IconGrid3x3, IconPlaylist, IconPlus, IconTable, IconUser } from '@tabler/icons-react';
import {
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { useMemo, useState } from 'react';

const WorkManagement = () => {
  const [selectedStatsFilter] = useState<string>('');
  const [columns, setColumns] = useState<KanbanColumn<SalesActivityCardData>[]>(KANBAN_DATA);

  const handleColumnsChange = (newColumns: KanbanColumn<SalesActivityCardData>[]) => {
    setColumns(newColumns);
  };

  const renderCard = (cardData: SalesActivityCardData) => {
    return <KanbanLeadCard key={cardData.id} card={cardData} />;
  };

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

  const overdueTasks = tasks.filter(t => new Date(t.dueDate) < new Date() && t.status !== 'completed');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'in_progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending':
        return 'Chưa làm';
      case 'in_progress':
        return 'Đang làm';
      case 'completed':
        return 'Hoàn tất';
      default:
        return 'Không xác định';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('vi-VN');
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'Cao';
      case 'medium':
        return 'Trung bình';
      case 'low':
        return 'Thấp';
      default:
        return 'Không xác định';
    }
  };

  const employees = [
    { id: '1', name: 'Nguyễn Văn An', email: 'an@company.com', phone: '0123456789', role: 'Sales', team: 'Team A', isActive: true },
    { id: '2', name: 'Trần Thị Bình', email: 'binh@company.com', phone: '0123456790', role: 'Sales Manager', team: 'Team B', isActive: true },
    { id: '3', name: 'Lê Văn Cường', email: 'cuong@company.com', phone: '0123456791', role: 'Support', team: 'Team A', isActive: true },
    { id: '4', name: 'Phạm Thị Dung', email: 'dung@company.com', phone: '0123456792', role: 'Sales', team: 'Team B', isActive: true },
    { id: '5', name: 'Hoàng Văn Em', email: 'em@company.com', phone: '0123456793', role: 'Marketing', team: 'Team A', isActive: true },
    { id: '6', name: 'Võ Thị Phương', email: 'phuong@company.com', phone: '0123456794', role: 'Account Manager', team: 'Team B', isActive: true },
    { id: '7', name: 'Đặng Văn Giang', email: 'giang@company.com', phone: '0123456795', role: 'Technical Support', team: 'Team A', isActive: true },
    { id: '8', name: 'Bùi Thị Hồng', email: 'hong@company.com', phone: '0123456796', role: 'Customer Success', team: 'Team B', isActive: true },
  ];

  const newColumnTableWorkManagement = useMemo(() => {
    return columnTableWorkManagement();
  }, []);

  return (
    <div>
      <TitleWithDescription
        title="Quản lý công việc"
        description="Hệ thống quản lý công việc thông minh với AI"
        headingLevel="h1"
      >
        <Tabs defaultValue="overview" className="w-full mt-5">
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
                  <Button size="sm" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg">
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
                <StatisticsCard
                  title="Tổng công việc"
                  color="blue"
                  icon="IconFileText"
                  value={tasks.length}
                  active={selectedStatsFilter === 'total'}
                  rato={(
                    <>
                      {tasks.length > 15 ? '+' : ''}
                      {Math.abs(tasks.length - 15)}
                    </>
                  )}
                />

                <StatisticsCard
                  title="Chưa làm"
                  color="gray"
                  icon="IconFileText"
                  value={tasks.filter(t => t.status === 'pending').length}
                  active={selectedStatsFilter === 'pending'}
                  rato={(
                    <>
                      {tasks.filter(t => t.status === 'pending').length > 3 ? '+' : ''}
                      {Math.abs(tasks.filter(t => t.status === 'pending').length - 3)}
                    </>
                  )}
                />

                <StatisticsCard
                  title="Đang làm"
                  color="yellow"
                  icon="IconFileText"
                  value={tasks.filter(t => t.status === 'in_progress').length}
                  active={selectedStatsFilter === 'in_progress'}
                  rato={(
                    <>
                      {tasks.filter(t => t.status === 'in_progress').length > 3 ? '+' : ''}
                      {Math.abs(tasks.filter(t => t.status === 'in_progress').length - 3)}
                    </>
                  )}
                />

                <StatisticsCard
                  title="Đang làm"
                  color="green"
                  icon="IconFileText"
                  value={tasks.filter(t => t.status === 'completed').length}
                  active={selectedStatsFilter === 'completed'}
                  rato={(
                    <>
                      +
                      {Math.max(0, tasks.filter(t => t.status === 'completed').length - 8)}
                    </>
                  )}
                />

                <StatisticsCard
                  title="Quá hạn"
                  color="red"
                  icon="IconFileText"
                  value={overdueTasks.length}
                  active={selectedStatsFilter === 'overdue'}
                  rato={(
                    <>
                      {overdueTasks.length > 2 ? '+' : '-'}
                      {Math.max(0, overdueTasks.length - 2)}
                    </>
                  )}
                />

                <StatisticsCard
                  title="Cần ưu tiên"
                  color="orange"
                  icon="IconFileText"
                  value={tasks.filter(t =>
                    (t.priority === 'high')
                    || (new Date(t.dueDate) <= new Date(Date.now() + 24 * 60 * 60 * 1000) && t.status !== 'completed'),
                  ).length}
                  active={selectedStatsFilter === 'overdue'}
                  suffix="Khẩn cấp + hết hạn sớm"
                />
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
                        {/* Lead & Customer Tasks */}
                        <div className="bg-blue-50 rounded-lg p-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                              <span className="text-sm font-medium text-gray-700">Lead & KH</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="w-24 h-2 bg-gray-200 rounded-full">
                                <div
                                  className="h-2 bg-blue-500 rounded-full transition-all duration-1000 ease-out"
                                  style={{ width: `${tasks.length > 0 ? (tasks.filter(t => t.relatedType === 'lead' || t.relatedType === 'customer').length / tasks.length) * 100 : 0}%` }}
                                >
                                </div>
                              </div>
                              <span className="text-lg font-bold text-blue-600 min-w-[2rem]">
                                {tasks.filter(t => t.relatedType === 'lead' || t.relatedType === 'customer').length}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Order Tasks */}
                        <div className="bg-green-50 rounded-lg p-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                              <span className="text-sm font-medium text-gray-700">Đơn hàng</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="w-24 h-2 bg-gray-200 rounded-full">
                                <div
                                  className="h-2 bg-green-500 rounded-full transition-all duration-1000 ease-out"
                                  style={{ width: `${tasks.length > 0 ? (tasks.filter(t => t.relatedType === 'order').length / tasks.length) * 100 : 0}%` }}
                                >
                                </div>
                              </div>
                              <span className="text-lg font-bold text-green-600 min-w-[2rem]">
                                {tasks.filter(t => t.relatedType === 'order').length}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* General Tasks */}
                        <div className="bg-purple-50 rounded-lg p-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
                              <span className="text-sm font-medium text-gray-700">Nội bộ & Khác</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="w-24 h-2 bg-gray-200 rounded-full">
                                <div
                                  className="h-2 bg-purple-500 rounded-full transition-all duration-1000 ease-out"
                                  style={{ width: `${tasks.length > 0 ? (tasks.filter(t => t.relatedType === 'general' || !t.relatedType).length / tasks.length) * 100 : 0}%` }}
                                >
                                </div>
                              </div>
                              <span className="text-lg font-bold text-purple-600 min-w-[2rem]">
                                {tasks.filter(t => t.relatedType === 'general' || !t.relatedType).length}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Second horizontal table - Priority Distribution */}
                    <div>
                      <h4 className="text-sm font-medium text-gray-700 mb-3">Theo mức độ ưu tiên</h4>
                      <div className="space-y-3">
                        {/* High Priority */}
                        <div className="bg-red-50 rounded-lg p-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
                              <span className="text-sm font-medium text-gray-700">Cao</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="w-24 h-2 bg-gray-200 rounded-full">
                                <div
                                  className="h-2 bg-red-500 rounded-full transition-all duration-1000 ease-out"
                                  style={{ width: `${tasks.length > 0 ? (tasks.filter(t => t.priority === 'high').length / tasks.length) * 100 : 0}%` }}
                                >
                                </div>
                              </div>
                              <span className="text-lg font-bold text-red-600 min-w-[2rem]">
                                {tasks.filter(t => t.priority === 'high').length}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Medium Priority */}
                        <div className="bg-yellow-50 rounded-lg p-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
                              <span className="text-sm font-medium text-gray-700">Trung bình</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="w-24 h-2 bg-gray-200 rounded-full">
                                <div
                                  className="h-2 bg-yellow-500 rounded-full transition-all duration-1000 ease-out"
                                  style={{ width: `${tasks.length > 0 ? (tasks.filter(t => t.priority === 'medium').length / tasks.length) * 100 : 0}%` }}
                                >
                                </div>
                              </div>
                              <span className="text-lg font-bold text-yellow-600 min-w-[2rem]">
                                {tasks.filter(t => t.priority === 'medium').length}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Low Priority */}
                        <div className="bg-gray-50 rounded-lg p-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className="w-4 h-4 bg-gray-500 rounded-full"></div>
                              <span className="text-sm font-medium text-gray-700">Thấp</span>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="w-24 h-2 bg-gray-200 rounded-full">
                                <div
                                  className="h-2 bg-gray-500 rounded-full transition-all duration-1000 ease-out"
                                  style={{ width: `${tasks.length > 0 ? (tasks.filter(t => t.priority === 'low').length / tasks.length) * 100 : 0}%` }}
                                >
                                </div>
                              </div>
                              <span className="text-lg font-bold text-gray-600 min-w-[2rem]">
                                {tasks.filter(t => t.priority === 'low').length}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Progress Overview - Keep as grid */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-3">Tình trạng tiến độ</h4>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="text-center p-3 bg-red-50 rounded-lg">
                        <div className="text-lg font-bold text-red-600">{tasks.filter(t => t.progress < 30).length}</div>
                        <div className="text-xs text-red-600">Chậm tiến độ</div>
                      </div>
                      <div className="text-center p-3 bg-yellow-50 rounded-lg">
                        <div className="text-lg font-bold text-yellow-600">{tasks.filter(t => t.progress >= 30 && t.progress < 70).length}</div>
                        <div className="text-xs text-yellow-600">Đang tiến hành</div>
                      </div>
                      <div className="text-center p-3 bg-green-50 rounded-lg">
                        <div className="text-lg font-bold text-green-600">{tasks.filter(t => t.progress >= 70).length}</div>
                        <div className="text-xs text-green-600">Sắp hoàn thành</div>
                      </div>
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
                    {tasks.slice(0, 5).map((task) => {
                      const assignee = employees.find(e => e.id === task.assignedTo);
                      return (
                        <div
                          key={task.id}
                          className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center space-x-3">
                                {task.status === 'completed'
                                  ? <IconCheck className="w-4 h-4 text-green-500 flex-shrink-0" />
                                  : task.status === 'in_progress'
                                    ? <IconPlaylist className="w-4 h-4 text-blue-500 flex-shrink-0" />
                                    : <IconCircle className="w-4 h-4 text-gray-400 flex-shrink-0" />}
                                <div className="min-w-0 flex-1">
                                  <div className="font-medium text-gray-900 text-sm truncate">{task.title}</div>
                                  <div className="text-xs text-gray-500 truncate">{task.description}</div>
                                </div>
                              </div>

                              <div className="mt-2 flex items-center space-x-3 text-xs text-gray-500">
                                <span className="flex items-center space-x-1">
                                  <IconClock className="w-3 h-3" />
                                  <span>{formatDate(task.dueDate)}</span>
                                </span>
                                {assignee && (
                                  <span className="flex items-center space-x-1">
                                    <IconUser className="w-3 h-3" />
                                    <span className="truncate">{assignee.name}</span>
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex flex-col items-end space-y-1 ml-3">
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(task.priority)}`}>
                                {getPriorityText(task.priority)}
                              </span>
                              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(task.status)}`}>
                                {getStatusText(task.status)}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  <div className="p-4 bg-gray-50 border-t border-gray-100">
                    <button
                      type="button"
                      className="w-full text-center text-sm text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Xem tất cả công việc →
                    </button>
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="list">
              <Tabs defaultValue="table" className="space-y-5">
                <TitleWithDescription
                  title="Danh sách Công việc"
                  headingLevel="h3"
                  className="flex items-center gap-5"
                  classNameTitle="text-base"
                >
                  <TabsList>
                    <TabsTrigger value="table" className="gap-1 items-center">
                      <IconTable size={18} />
                      Bảng
                    </TabsTrigger>
                    <TabsTrigger value="Kanban" className="gap-1 items-center">
                      <IconGrid3x3 size={18} />
                      Kanban
                    </TabsTrigger>
                  </TabsList>

                  <div className="ml-auto flex items-center gap-3 [&>*]:w-52">
                    <InputFilter className="bg-white" />
                    <SelectField options={[]} placeholder="Tất cả trạng thái" />
                    <SelectField options={[]} placeholder="Trung bình" />
                    <SelectField options={[]} placeholder="Tất cả nhân viên" />
                    <Button className="!w-fit">
                      <IconPlus />
                      {' '}
                      Thêm mới
                    </Button>
                  </div>
                </TitleWithDescription>

                <div className="bg-white p-4 rounded-lg space-y-2 border">
                  <TitleWithDescription
                    title="Chọn chế độ xem"
                    classNameTitle="text-base"
                    className="space-y-3"
                  >
                    <button
                      type="button"
                      className="flex items-center space-x-2 px-3 py-2 text-sm border rounded-md transition-colors border-gray-300 hover:bg-blue-50 hover:border-blue-300"
                      style={{
                        borderLeftColor: 'rgb(30, 64, 175)',
                        borderLeftWidth: 3,
                      }}
                    >
                      <IconTable size={20} />
                      <span>Tất cả</span>
                    </button>
                  </TitleWithDescription>
                </div>

                <TabsContent value="table">
                  <ReactTableGridCustom
                    columns={newColumnTableWorkManagement}
                    data={workManagementFakeData}
                    total={workManagementFakeData?.length}
                    rowHeight={55}
                  />
                </TabsContent>

                <TabsContent value="Kanban">
                  <KanbanBoard
                    columns={columns}
                    onColumnsChange={handleColumnsChange}
                    renderCard={renderCard}
                  />
                </TabsContent>
              </Tabs>
            </TabsContent>

            <TabsContent value="calendar">
              <CalendarProvider>
                <Calendar />
              </CalendarProvider>
            </TabsContent>
          </div>
        </Tabs>
      </TitleWithDescription>

    </div>
  );
};

export default WorkManagement;
