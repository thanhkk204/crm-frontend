'use client';

import type { FC } from 'react';
import GenericModal from '@/components/modal/generic-modal';
import { PRIORITY_OPTIONS, REGION_OPTIONS, SOURCE_OPTIONS, STATUS_OPTIONS } from '@/constants/sales-activities-filters';
import { useState } from 'react';
import FilterDropdown from './filter-dropdown';

type AutoAssignLeadsModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const AutoAssignLeadsModal: FC<AutoAssignLeadsModalProps> = ({ isOpen, onClose }) => {
  const [assignmentStrategy, setAssignmentStrategy] = useState('even');
  const [filterStatus, setFilterStatus] = useState(STATUS_OPTIONS[0]);
  const [filterPriority, setFilterPriority] = useState(PRIORITY_OPTIONS[0]);
  const [filterSource, setFilterSource] = useState(SOURCE_OPTIONS[0]);
  const [filterRegion, setFilterRegion] = useState(REGION_OPTIONS[0]);
  const [assignUnassignedOnly, setAssignUnassignedOnly] = useState(true);
  const [overwriteCurrent, setOverwriteCurrent] = useState(false);
  const [sendNotification, setSendNotification] = useState(true);
  const [autoCreateFollowUp, setAutoCreateFollowUp] = useState(false);

  console.warn('AutoAssignLeadsModal mounted');
  console.warn('Assignment strategy:', assignmentStrategy);
  console.warn('Filter status:', setFilterStatus);
  console.warn('Filter priority:', setFilterPriority);
  console.warn('Filter source:', setFilterSource);
  console.warn('Filter region:', setFilterRegion);

  // Dummy data for preview results
  const totalLeads = 18;
  const unassignedLeads = 0;
  const activeSalesStaff = 6;
  const avgLeadsPerPerson = 0;

  const handleAssign = () => {
    // Logic for assigning leads
    console.warn('Assigning leads with:', {
      assignmentStrategy,
      filterStatus,
      filterPriority,
      filterSource,
      filterRegion,
      assignUnassignedOnly,
      overwriteCurrent,
      sendNotification,
      autoCreateFollowUp,
    });
    onClose();
  };

  return (
    <GenericModal isOpen={isOpen} onClose={onClose} title="Phân leads tự động" className="max-w-4xl">
      <div className="space-y-6">
        {/* Chiến lược phân công */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Chiến lược phân công</h3>
          <div className="space-y-3">
            <label className="flex items-center p-3 border rounded-md cursor-pointer" aria-label="Dựa trên khối lượng công việc">
              <span className="sr-only">Phân bổ đều</span>
              <input
                type="radio"
                name="assignmentStrategy"
                value="even"
                checked={assignmentStrategy === 'even'}
                onChange={() => setAssignmentStrategy('even')}
                className="form-radio h-4 w-4 text-blue-600"
                aria-label="Phân bổ đều"
              />
              <span className="ml-3">
                <span className="font-medium">Phân bổ đều</span>
                <p className="text-sm text-gray-500">Phân leads đều cho tất cả nhân viên sales</p>
              </span>
            </label>
            <label className="flex items-center p-3 border rounded-md cursor-pointer" aria-label="Dựa trên kỹ năng">
              <input
                type="radio"
                name="assignmentStrategy"
                value="skill"
                checked={assignmentStrategy === 'skill'}
                onChange={() => setAssignmentStrategy('skill')}
                className="form-radio h-4 w-4 text-blue-600"
              />
              <span className="ml-3">
                <span className="font-medium">Dựa trên kỹ năng</span>
                <p className="text-sm text-gray-500">Phân leads theo chuyên môn và kinh nghiệm</p>
              </span>
            </label>
            <label className="flex items-center p-3 border rounded-md cursor-pointer" aria-label="Dựa trên hiệu suất">
              <input
                type="radio"
                name="assignmentStrategy"
                value="performance"
                checked={assignmentStrategy === 'performance'}
                onChange={() => setAssignmentStrategy('performance')}
                className="form-radio h-4 w-4 text-blue-600"
              />
              <span className="ml-3">
                <span className="font-medium">Dựa trên hiệu suất</span>
                <p className="text-sm text-gray-500">Ưu tiên nhân viên có tỷ lệ chuyển đổi cao</p>
              </span>
            </label>
            <label className="flex items-center p-3 border rounded-md cursor-pointer" aria-label="Dựa trên khối lượng công việc">
              <input
                type="radio"
                name="assignmentStrategy"
                value="workload"
                checked={assignmentStrategy === 'workload'}
                onChange={() => setAssignmentStrategy('workload')}
                className="form-radio h-4 w-4 text-blue-600"
              />
              <span className="ml-3">
                <span className="font-medium">Dựa trên khối lượng công việc</span>
                <p className="text-sm text-gray-500">Phân leads cho nhân viên có ít công việc nhất</p>
              </span>
            </label>
          </div>
        </div>

        {/* Bộ lọc leads */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Bộ lọc leads</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="status-dropdown" className="block text-sm font-medium text-gray-700 mb-1">Trạng thái</label>
              <FilterDropdown options={STATUS_OPTIONS} />
            </div>
            <div>
              <label htmlFor="priority-dropdown" className="block text-sm font-medium text-gray-700 mb-1">Độ ưu tiên</label>
              <FilterDropdown options={PRIORITY_OPTIONS} />
            </div>
            <div>
              <label htmlFor="source-dropdown" className="block text-sm font-medium text-gray-700 mb-1">Nguồn</label>
              <FilterDropdown options={SOURCE_OPTIONS} />
            </div>
            <div>
              <label htmlFor="region-dropdown" className="block text-sm font-medium text-gray-700 mb-1">Khu vực</label>
              <FilterDropdown options={REGION_OPTIONS} />
            </div>
          </div>
        </div>

        {/* Quy tắc phân công */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quy tắc phân công</h3>
          <div className="space-y-3">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={assignUnassignedOnly}
                onChange={() => setAssignUnassignedOnly(!assignUnassignedOnly)}
                className="form-checkbox h-4 w-4 text-blue-600 rounded"
              />
              <span className="ml-2">Chỉ phân leads chưa được phân công</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={overwriteCurrent}
                onChange={() => setOverwriteCurrent(!overwriteCurrent)}
                className="form-checkbox h-4 w-4 text-blue-600 rounded"
              />
              <span className="ml-2">Ghi đè phân công hiện tại</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={sendNotification}
                onChange={() => setSendNotification(!sendNotification)}
                className="form-checkbox h-4 w-4 text-blue-600 rounded"
              />
              <span className="ml-2">Gửi thông báo cho nhân viên được phân công</span>
            </label>
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={autoCreateFollowUp}
                onChange={() => setAutoCreateFollowUp(!autoCreateFollowUp)}
                className="form-checkbox h-4 w-4 text-blue-600 rounded"
              />
              <span className="ml-2">Tự động tạo tác vụ follow-up</span>
            </label>
          </div>
        </div>

        {/* Xem trước kết quả */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Xem trước kết quả</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li>
              Tổng số leads:
              <span className="font-bold">
                {totalLeads}
                {' '}
                leads
              </span>
            </li>
            <li>
              Leads chưa phân công:
              <span className="font-bold">
                {unassignedLeads}
                {' '}
                leads
              </span>
            </li>
            <li>
              Nhân viên sales hoạt động:
              <span className="font-bold">
                {activeSalesStaff}
                {' '}
                người
              </span>
            </li>
            <li>
              Trung bình mỗi người:
              <span className="font-bold">
                {avgLeadsPerPerson}
                {' '}
                leads
              </span>
            </li>
          </ul>
        </div>

        {/* Footer buttons */}
        <div className="flex justify-end space-x-3 pt-4 border-t">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-md border border-gray-300 text-gray-700 hover:bg-gray-50"
          >
            Hủy
          </button>
          <button
            type="button"
            onClick={handleAssign}
            className="px-4 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700"
          >
            Thực hiện phân công
          </button>
        </div>
      </div>
    </GenericModal>
  );
};

export default AutoAssignLeadsModal;
