'use client';
import type { FC } from 'react';
import { AlertTriangle, Info } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/shadcn-ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shadcn-ui/select';
import CheckboxField from '../custom-fields/control-field/checkbox-field';
import { Label } from '../shadcn-ui/label';

type AutoAssignLeadsModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const AutoAssignLeadsModal: FC<AutoAssignLeadsModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [assignmentStrategy, setAssignmentStrategy] = useState('skill');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterSource, setFilterSource] = useState('all');
  const [filterRegion, setFilterRegion] = useState('all');
  const [assignUnassignedOnly, setAssignUnassignedOnly] = useState(true);
  const [overwriteCurrent, setOverwriteCurrent] = useState(false);
  const [sendNotification, setSendNotification] = useState(true);
  const [autoCreateFollowUp, setAutoCreateFollowUp] = useState(false);

  // Dummy data for preview results
  const totalLeads = 18;
  const unassignedLeads = 0;
  const activeSalesStaff = 6;
  const avgLeadsPerPerson = 0;

  const handleAssign = () => {
    // Logic for assigning leads
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            Phân leads tự động
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <div className="space-y-6">
            {/* Chiến lược phân công */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center">
                <Info className="h-5 w-5 mr-2 text-blue-500" />
                Chiến lược phân công
              </h3>

              {/* Gợi ý lựa chọn */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                <div className="flex items-start">
                  <Info className="h-4 w-4 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                  <div className="text-sm text-blue-700">
                    <p className="font-medium mb-1">Gợi ý lựa chọn:</p>
                    <ul className="space-y-1 text-xs">
                      <li>
                        •
                        <strong>Đội mới/cùng trình độ:</strong>
                        {' '}
                        Chọn "Phân bổ
                        đều"
                      </li>
                      <li>
                        •
                        <strong>Có chuyên gia từng lĩnh vực:</strong>
                        {' '}
                        Chọn "Dựa
                        trên kỹ năng"
                      </li>
                      <li>
                        •
                        <strong>Muốn khen thưởng người giỏi:</strong>
                        {' '}
                        Chọn "Dựa
                        trên hiệu suất"
                      </li>
                      <li>
                        •
                        <strong>Cần băng khôi lượng:</strong>
                        {' '}
                        Chọn "Dựa trên
                        công việc"
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Label className="flex items-start p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="assignmentStrategy"
                    value="even"
                    checked={assignmentStrategy === 'even'}
                    onChange={() => setAssignmentStrategy('even')}
                    className="mt-1 h-4 w-4 text-blue-600"
                  />
                  <div className="ml-3">
                    <div className="flex items-center">
                      <span className="text-lg mr-2">🎯</span>
                      <span className="font-medium">Phân bổ đều</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Phân leads đều cho tất cả nhân viên sales
                    </p>
                  </div>
                </Label>

                <Label className="flex items-start p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="assignmentStrategy"
                    value="skill"
                    checked={assignmentStrategy === 'skill'}
                    onChange={() => setAssignmentStrategy('skill')}
                    className="mt-1 h-4 w-4 text-blue-600"
                  />
                  <div className="ml-3">
                    <div className="flex items-center">
                      <span className="text-lg mr-2">🎓</span>
                      <span className="font-medium">Dựa trên kỹ năng</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Phân leads theo chuyên môn và kinh nghiệm
                    </p>
                  </div>
                </Label>

                <Label className="flex items-start p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="assignmentStrategy"
                    value="performance"
                    checked={assignmentStrategy === 'performance'}
                    onChange={() => setAssignmentStrategy('performance')}
                    className="mt-1 h-4 w-4 text-blue-600"
                  />
                  <div className="ml-3">
                    <div className="flex items-center">
                      <span className="text-lg mr-2">👑</span>
                      <span className="font-medium">Dựa trên hiệu suất</span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Ưu tiên nhân viên có tỷ lệ chuyển đổi cao
                    </p>
                  </div>
                </Label>

                <Label className="flex items-start p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="assignmentStrategy"
                    value="workload"
                    checked={assignmentStrategy === 'workload'}
                    onChange={() => setAssignmentStrategy('workload')}
                    className="mt-1 h-4 w-4 text-blue-600"
                  />
                  <div className="ml-3">
                    <div className="flex items-center">
                      <span className="text-lg mr-2">📊</span>
                      <span className="font-medium">
                        Dựa trên khối lượng công việc
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 mt-1">
                      Phân leads cho nhân viên có ít công việc nhất
                    </p>
                  </div>
                </Label>
              </div>
            </div>

            {/* Bộ lọc leads */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Bộ lọc leads</h3>

              {/* Cảnh báo lưu ý */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                <div className="flex items-start">
                  <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5 mr-2 flex-shrink-0" />
                  <div className="text-sm text-yellow-700">
                    <p className="font-medium">Lưu ý khi sử dụng bộ lọc:</p>
                    <p className="text-xs mt-1">
                      Chỉ những leads thỏa mãn
                      {' '}
                      <strong>TẤT CẢ</strong>
                      {' '}
                      điều kiện
                      được chọn mới được phân công. Bỏ trống các trường không
                      cần lọc.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-2">
                    Trạng thái
                  </Label>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="Tất cả trạng thái" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tất cả trạng thái</SelectItem>
                      <SelectItem value="new">Mới</SelectItem>
                      <SelectItem value="contacted">Đã liên hệ</SelectItem>
                      <SelectItem value="qualified">Đã xác thực</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-2">
                    Độ ưu tiên
                  </Label>
                  <Select
                    value={filterPriority}
                    onValueChange={setFilterPriority}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Tất cả mức độ" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tất cả mức độ</SelectItem>
                      <SelectItem value="high">Cao</SelectItem>
                      <SelectItem value="medium">Trung bình</SelectItem>
                      <SelectItem value="low">Thấp</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-2">
                    Nguồn
                  </Label>
                  <Select value={filterSource} onValueChange={setFilterSource}>
                    <SelectTrigger>
                      <SelectValue placeholder="Tất cả nguồn" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tất cả nguồn</SelectItem>
                      <SelectItem value="facebook">Facebook</SelectItem>
                      <SelectItem value="website">Website</SelectItem>
                      <SelectItem value="zalo">Zalo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="block text-sm font-medium text-gray-700 mb-2">
                    Khu vực
                  </Label>
                  <Select value={filterRegion} onValueChange={setFilterRegion}>
                    <SelectTrigger>
                      <SelectValue placeholder="Tất cả khu vực" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Tất cả khu vực</SelectItem>
                      <SelectItem value="north">Miền Bắc</SelectItem>
                      <SelectItem value="central">Miền Trung</SelectItem>
                      <SelectItem value="south">Miền Nam</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Quy tắc phân công */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Quy tắc phân công</h3>

              {/* Quy tắc được khuyến nghị */}
              <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                <div className="flex items-start">
                  <div className="bg-green-100 rounded-full p-1 mr-2 mt-0.5">
                    <span className="text-green-600 text-xs">✓</span>
                  </div>
                  <div className="text-sm text-green-700">
                    <p className="font-medium">Quy tắc được khuyến nghị:</p>
                    <p className="text-xs mt-1">
                      Nên bật "Chỉ phân leads chưa được phân công" và "Gửi thông
                      báo" để đảm bảo hoạt động hiệu quả.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <CheckboxField
                  name="assignUnassignedOnly"
                  checked={assignUnassignedOnly}
                  onClick={() => setAssignUnassignedOnly(!assignUnassignedOnly)}
                  label="Chỉ phân leads chưa được phân công"
                />

                <CheckboxField
                  name="overwriteCurrent"
                  checked={overwriteCurrent}
                  onClick={() => setOverwriteCurrent(!overwriteCurrent)}
                  label=" Ghi đè phân công hiện tại"
                />

                <CheckboxField
                  name="sendNotification"
                  checked={sendNotification}
                  onClick={() => setSendNotification(!sendNotification)}
                  label="Gửi thông báo cho nhân viên được phân công"
                />

                <CheckboxField
                  name="autoCreateFollowUp"
                  checked={autoCreateFollowUp}
                  onClick={() => setAutoCreateFollowUp(!autoCreateFollowUp)}
                  label="Tự động tạo tác vụ follow-up"
                />
              </div>
            </div>

            {/* Xem trước kết quả */}
            <div>
              <h3 className="text-lg font-semibold mb-3">Xem trước kết quả</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between">
                  <span>Tổng số leads:</span>
                  <span className="font-bold">
                    {totalLeads}
                    {' '}
                    leads
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>Leads chưa phân công:</span>
                  <span className="font-bold">
                    {unassignedLeads}
                    {' '}
                    leads
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>Nhân viên sales hoạt động:</span>
                  <span className="font-bold">
                    {activeSalesStaff}
                    {' '}
                    người
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>Trung bình mỗi người:</span>
                  <span className="font-bold">
                    {avgLeadsPerPerson}
                    {' '}
                    leads
                  </span>
                </li>
              </ul>

              {/* Cảnh báo không có leads */}
              {unassignedLeads === 0 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-4">
                  <div className="flex items-center">
                    <AlertTriangle className="h-4 w-4 text-yellow-600 mr-2" />
                    <span className="text-sm text-yellow-700 font-medium">
                      Không có leads nào cần phân công!
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </DialogBody>
        <DialogFooter className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="outline" onClick={onClose}>
            Hủy
          </Button>
          <Button
            type="button"
            onClick={handleAssign}
            disabled={unassignedLeads === 0}
            className="bg-purple-600 hover:bg-purple-700"
          >
            Thực hiện phân công
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AutoAssignLeadsModal;
