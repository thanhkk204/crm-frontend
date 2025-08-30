'use client';
import { Button } from '@/components/shadcn-ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/shadcn-ui/popover';
import HoverItem from '@/components/ui/hover-item';
import NavToggle from '@/components/ui/nav-toggle';
import UserDropdown from '@/components/ui/user-dropdown';
import { useAuth } from '@/contexts/auth-provider';
import { joinFullName, joinImageApi } from '@/utils/functions';
import { HiOutlineBell } from 'react-icons/hi';
import ButtonAddNew from './button-add-new';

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

const Header = () => {
  const { workspaceMember } = useAuth();
  const name = joinFullName(workspaceMember) ?? '';
  const avatar = joinImageApi(workspaceMember?.avatarUrl ?? '');
  const email = workspaceMember?.userEmail ?? '';
  // const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky w-full top-0 z-20 right-0 left-0 h-[80px] bg-white shadow-header border-b border-gray-200">
      <div className="w-full py-2 px-[26px] flex justify-between items-center h-full">
        <div>
          <NavToggle className="hidden max-lg:block" />
        </div>
        <div className="flex items-center justify-end gap-9 relative">
          <div className="flex items-center gap-3">
            <ButtonAddNew />

            <Popover>
              <PopoverTrigger>
                <HoverItem className="size-9 flex items-center justify-center">
                  <HiOutlineBell size={25} className="flex-shrink-0" />
                </HoverItem>
              </PopoverTrigger>
              <PopoverContent className="w-96" align="end">
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b pb-3">
                    <h3 className="font-semibold text-lg text-gray-800">
                      🔔 Thông báo
                    </h3>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs hover:bg-gray-100"
                      >
                        🔽 Lọc
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-xs hover:bg-gray-100"
                      >
                        ✅ Đánh dấu đã đọc
                      </Button>
                    </div>
                  </div>

                  {/* Filter Tabs */}
                  <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex-1 text-xs bg-white shadow-sm rounded-md"
                    >
                      Tất cả (
                      {notifications.length}
                      )
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex-1 text-xs hover:bg-gray-200 rounded-md"
                    >
                      🔴 Khẩn cấp (
                      {notifications.filter(n => n.type === 'urgent').length}
                      )
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex-1 text-xs hover:bg-gray-200 rounded-md"
                    >
                      🟡 Quan trọng (
                      {
                        notifications.filter(n => n.type === 'important')
                          .length
                      }
                      )
                    </Button>
                  </div>

                  <div className="space-y-3 max-h-80 overflow-y-auto">
                    {/* Urgent Notifications */}
                    {notifications.filter(n => n.type === 'urgent').length
                      > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-red-600 mb-3 flex items-center gap-2">
                          🚨 Khẩn cấp - Cần xử lý ngay
                        </h4>
                        {notifications
                          .filter(n => n.type === 'urgent')
                          .map(notification => (
                            <div
                              key={notification.id}
                              className="p-3 rounded-lg border-l-4 border-l-red-500 bg-red-50 mb-2 hover:bg-red-100 transition-colors"
                            >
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
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="ml-2 text-xs border-red-200 text-red-600 hover:bg-red-100"
                                >
                                  👁️ Xem
                                </Button>
                              </div>
                            </div>
                          ))}
                      </div>
                    )}

                    {/* Important Notifications */}
                    {notifications.filter(n => n.type === 'important')
                      .length > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-yellow-600 mb-3 flex items-center gap-2">
                          ⚠️ Quan trọng - Cần chú ý
                        </h4>
                        {notifications
                          .filter(n => n.type === 'important')
                          .map(notification => (
                            <div
                              key={notification.id}
                              className="p-3 rounded-lg border-l-4 border-l-yellow-500 bg-yellow-50 mb-2 hover:bg-yellow-100 transition-colors"
                            >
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
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="ml-2 text-xs border-yellow-200 text-yellow-600 hover:bg-yellow-100"
                                >
                                  👁️ Xem
                                </Button>
                              </div>
                            </div>
                          ))}
                      </div>
                    )}

                    {/* Normal Notifications */}
                    {notifications.filter(n => n.type === 'normal').length
                      > 0 && (
                      <div>
                        <h4 className="text-sm font-semibold text-blue-600 mb-3 flex items-center gap-2">
                          ℹ️ Thông thường
                        </h4>
                        {notifications
                          .filter(n => n.type === 'normal')
                          .map(notification => (
                            <div
                              key={notification.id}
                              className="p-3 rounded-lg border-l-4 border-l-blue-500 bg-blue-50 mb-2 hover:bg-blue-100 transition-colors"
                            >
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
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="ml-2 text-xs border-blue-200 text-blue-600 hover:bg-blue-100"
                                >
                                  👁️ Xem
                                </Button>
                              </div>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>

                  <div className="border-t pt-3">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full text-sm text-blue-600 hover:bg-blue-50 font-medium"
                    >
                      📋 Xem tất cả thông báo →
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <UserDropdown userProps={{ name, src: avatar, desc: email }} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
