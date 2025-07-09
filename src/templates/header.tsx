'use client';
import { InputFilter } from '@/components/custom-fields/text-field/input-filter';
import IconWapper from '@/components/design/icon-wapper';
import { Button } from '@/components/shadcn-ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/shadcn-ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/shadcn-ui/popover';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import ChangeLanguage from '@/components/ui/change-language';
import HoverItem from '@/components/ui/hover-item';
import NavToggle from '@/components/ui/nav-toggle';
import UserDropdown from '@/components/ui/user-dropdown';
import { useAuth } from '@/contexts/auth-provider';
import { cn } from '@/utils/cn';
import { joinFullName, joinImageApi } from '@/utils/functions';
import { IconMail, IconPhone, IconPlus, IconUser } from '@tabler/icons-react';
import { HiOutlineBell } from 'react-icons/hi';

const notifications = [
  {
    id: 1,
    type: 'urgent',
    message: 'Lead Nguyễn Văn A không tương tác 3 ngày',
    time: '10 phút trước',
    read: false,
  },
  {
    id: 2,
    type: 'important',
    message: 'Đơn #123 Chưa thanh toán 3 ngày',
    time: '1 giờ trước',
    read: false,
  },
  {
    id: 3,
    type: 'normal',
    message: 'Lead Trần Thị B từ Fanpage',
    time: '30 phút trước',
    read: true,
  },
  {
    id: 4,
    type: 'urgent',
    message: 'Khách hàng VIP yêu cầu gọi lại ngay',
    time: '5 phút trước',
    read: false,
  },
  {
    id: 5,
    type: 'important',
    message: 'Báo cáo tuần cần phê duyệt',
    time: '2 giờ trước',
    read: false,
  },
];

const QuickActions = [
  {
    title: 'Lead mới',
    color: 'blue',
    description: 'Khách hàng tiềm năng',
    icon: 'IconUser',
    className: 'hover:border-blue-300 hover:bg-blue-50',
  },

  {
    title: 'Đơn hàng',
    color: 'green',
    description: 'Đơn bán mới',
    icon: 'IconPlus',
    className: 'hover:border-green-300 hover:bg-green-50',
  },
];

const Header = () => {
  const { workspaceMember } = useAuth();
  const name = joinFullName(workspaceMember) ?? '';
  const avatar = joinImageApi(workspaceMember?.avatarUrl ?? '');
  // const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header
      className="sticky w-full top-0 z-20 right-0 left-0 h-[60px] bg-white shadow-header border-b border-gray-200"
    >
      <div className="w-full py-2 px-[26px] flex justify-between items-center h-full">
        <div className="flex items-center gap-2 w-2/6">
          <NavToggle />
          <InputFilter placeholder="Tìm kiếm leads, đơn hàng, khách hàng..." classWapper="flex-1" />
        </div>
        <div className="flex items-center justify-end gap-9 relative">
          <div className="flex items-center gap-3">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:to-indigo-700 hover:from-blue-700 transition-all duration-300"
                  size="sm"
                >
                  ✨ Tạo mới
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-96">
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">🚀 Tạo mới</h3>
                  <p className="text-sm text-gray-600">Chọn loại dữ liệu bạn muốn tạo</p>
                </div>
                <ScrollArea className="[&>div]:max-h-[60dvh] p-4 pt-0">
                  {/* Quick Actions */}
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-2">
                      🔥 Thao tác nhanh
                    </DropdownMenuLabel>
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {QuickActions?.map((quick) => {
                        return (
                          <DropdownMenuItem
                            key={quick?.title}
                            className={cn('cursor-pointer p-3 rounded-lg border border-gray-200 transition-all', quick?.className)}
                          >
                            <div className="flex flex-col items-center text-center w-full">
                              <IconWapper icon={quick?.icon as any} color={quick?.color as any} rounded="full" iconProps={{ size: 16 }} className="mb-2" />
                              <div className="font-medium text-sm">{quick?.title}</div>
                              <div className="text-xs text-gray-500">{quick?.description}</div>
                            </div>
                          </DropdownMenuItem>
                        );
                      })}
                    </div>
                  </DropdownMenuGroup>

                  <DropdownMenuSeparator className="my-3" />

                  {/* Sales & Marketing */}
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="text-xs font-medium text-blue-600 uppercase tracking-wide mb-2 flex items-center gap-1">
                      📈 Bán hàng & Marketing
                    </DropdownMenuLabel>
                    <DropdownMenuItem className="cursor-pointer flex items-center p-2 hover:bg-blue-50 rounded-md">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                        <IconUser className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">👤 Lead từ Form</div>
                        <div className="text-xs text-gray-500">Thêm lead từ website/landing page</div>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer flex items-center p-2 hover:bg-blue-50 rounded-md">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                        <IconPhone className="w-4 h-4 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">📞 Lead từ Cuộc gọi</div>
                        <div className="text-xs text-gray-500">Nhập lead từ telesales</div>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer flex items-center p-2 hover:bg-blue-50 rounded-md">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                        <IconMail className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">📧 Campaign Email</div>
                        <div className="text-xs text-gray-500">Tạo chiến dịch email marketing</div>
                      </div>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>

                  <DropdownMenuSeparator className="my-3" />

                  {/* Customer Management */}
                  {' '}
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="text-xs font-medium text-green-600 uppercase tracking-wide mb-2 flex items-center gap-1">
                      👥 Chăm sóc khách hàng
                    </DropdownMenuLabel>
                    <DropdownMenuItem className="cursor-pointer flex items-center p-2 hover:bg-green-50 rounded-md">
                      <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center mr-3">
                        <IconUser className="w-4 h-4 text-emerald-600" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">🏢 Khách hàng doanh nghiệp</div>
                        <div className="text-xs text-gray-500">Thêm khách hàng B2B</div>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer flex items-center p-2 hover:bg-green-50 rounded-md">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                        <IconUser className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">👤 Khách hàng cá nhân</div>
                        <div className="text-xs text-gray-500">Thêm khách hàng B2C</div>
                      </div>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>

                  <DropdownMenuSeparator className="my-3" />

                  {/* Task & Project */}
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="text-xs font-medium text-purple-600 uppercase tracking-wide mb-2 flex items-center gap-1">
                      📋 Công việc & Dự án
                    </DropdownMenuLabel>
                    <DropdownMenuItem className="cursor-pointer flex items-center p-2 hover:bg-purple-50 rounded-md">
                      <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
                        <IconPlus className="w-4 h-4 text-orange-600" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">✅ Task/Nhiệm vụ</div>
                        <div className="text-xs text-gray-500">Tạo công việc cần làm</div>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer flex items-center p-2 hover:bg-purple-50 rounded-md">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                        <IconPlus className="w-4 h-4 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">📅 Cuộc hẹn</div>
                        <div className="text-xs text-gray-500">Lên lịch gặp khách hàng</div>
                      </div>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer flex items-center p-2 hover:bg-purple-50 rounded-md">
                      <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center mr-3">
                        <IconPlus className="w-4 h-4 text-indigo-600" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium">📊 Báo cáo</div>
                        <div className="text-xs text-gray-500">Tạo báo cáo sales</div>
                      </div>
                    </DropdownMenuItem>
                  </DropdownMenuGroup>

                  <DropdownMenuSeparator className="my-3" />

                  {/* Quick Templates */}
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-semibold text-sm text-gray-800">🎯 Template nhanh</h4>
                      {/* <Badge variant="secondary" className="text-xs">HOT</Badge> */}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <Button variant="outline" size="sm" className="text-xs h-8">
                        📝 Lead B2B
                      </Button>
                      <Button variant="outline" size="sm" className="text-xs h-8">
                        🛒 E-commerce
                      </Button>
                    </div>
                  </div>
                </ScrollArea>
              </DropdownMenuContent>
            </DropdownMenu>

            <ChangeLanguage />

            <Popover>
              <PopoverTrigger>
                <HoverItem className="size-9 flex items-center justify-center">
                  <HiOutlineBell size={25} className="flex-shrink-0" />
                </HoverItem>
              </PopoverTrigger>
              <PopoverContent className="w-96" align="end">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b pb-3">
                    <h3 className="font-semibold text-lg text-gray-800">🔔 Thông báo</h3>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" className="text-xs hover:bg-gray-100">
                        🔽 Lọc
                      </Button>
                      <Button variant="ghost" size="sm" className="text-xs hover:bg-gray-100">
                        ✅ Đánh dấu đã đọc
                      </Button>
                    </div>
                  </div>

                  {/* Filter Tabs */}
                  <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                    <Button variant="ghost" size="sm" className="flex-1 text-xs bg-white shadow-sm rounded-md">
                      Tất cả (
                      {notifications.length}
                      )
                    </Button>
                    <Button variant="ghost" size="sm" className="flex-1 text-xs hover:bg-gray-200 rounded-md">
                      🔴 Khẩn cấp (
                      {notifications.filter(n => n.type === 'urgent').length}
                      )
                    </Button>
                    <Button variant="ghost" size="sm" className="flex-1 text-xs hover:bg-gray-200 rounded-md">
                      🟡 Quan trọng (
                      {notifications.filter(n => n.type === 'important').length}
                      )
                    </Button>
                  </div>

                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {/* Urgent Notifications */}
                    {notifications.filter(n => n.type === 'urgent').length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-red-600 mb-3 flex items-center gap-2">
                          🚨 Khẩn cấp - Cần xử lý ngay
                        </h4>
                        {notifications.filter(n => n.type === 'urgent').map(notification => (
                          <div key={notification.id} className="p-3 rounded-lg border-l-4 border-l-red-500 bg-red-50 mb-2 hover:bg-red-100 transition-colors">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900">
                                  {notification.message}
                                </p>
                                <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                  🕐
                                  {' '}
                                  {notification.time}
                                </p>
                              </div>
                              <Button size="sm" variant="outline" className="ml-2 text-xs border-red-200 text-red-600 hover:bg-red-100">
                                👁️ Xem
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Important Notifications */}
                    {notifications.filter(n => n.type === 'important').length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-yellow-600 mb-3 flex items-center gap-2">
                          ⚠️ Quan trọng - Cần chú ý
                        </h4>
                        {notifications.filter(n => n.type === 'important').map(notification => (
                          <div key={notification.id} className="p-3 rounded-lg border-l-4 border-l-yellow-500 bg-yellow-50 mb-2 hover:bg-yellow-100 transition-colors">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900">
                                  {notification.message}
                                </p>
                                <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                  🕐
                                  {' '}
                                  {notification.time}
                                </p>
                              </div>
                              <Button size="sm" variant="outline" className="ml-2 text-xs border-yellow-200 text-yellow-600 hover:bg-yellow-100">
                                👁️ Xem
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Normal Notifications */}
                    {notifications.filter(n => n.type === 'normal').length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-blue-600 mb-3 flex items-center gap-2">
                          ℹ️ Thông thường
                        </h4>
                        {notifications.filter(n => n.type === 'normal').map(notification => (
                          <div key={notification.id} className="p-3 rounded-lg border-l-4 border-l-blue-500 bg-blue-50 mb-2 hover:bg-blue-100 transition-colors">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-900">
                                  {notification.message}
                                </p>
                                <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
                                  🕐
                                  {' '}
                                  {notification.time}
                                </p>
                              </div>
                              <Button size="sm" variant="outline" className="ml-2 text-xs border-blue-200 text-blue-600 hover:bg-blue-100">
                                👁️ Xem
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="border-t pt-3">
                    <Button variant="ghost" size="sm" className="w-full text-sm text-blue-600 hover:bg-blue-50 font-medium">
                      📋 Xem tất cả thông báo →
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <UserDropdown userProps={{ name, src: avatar }} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
