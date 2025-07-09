'use client';

import { REGION_OPTIONS, SOURCE_OPTIONS, STATUS_OPTIONS } from '@/constants/sales-activities-filters';
import { useState } from 'react';
import { FaFilter, FaSearch } from 'react-icons/fa';
import { IoGridOutline, IoListOutline } from 'react-icons/io5';
import AutoAssignLeadsModal from './auto-assign-leads-modal';
import FilterDropdown from './filter-dropdown';

type LeadsActionBarProps = {
  activeView: 'table' | 'kanban';
  setActiveView: (view: 'table' | 'kanban') => void;
};

const LeadsActionBar = ({ activeView, setActiveView }: LeadsActionBarProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="p-4 bg-white rounded-lg shadow-sm mt-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="flex rounded-md overflow-hidden border border-gray-200">
            <button
              className={`px-4 py-2 flex items-center gap-2 ${
                activeView === 'table' ? 'bg-white shadow-sm' : 'bg-gray-50 text-gray-600'
              }`}
              onClick={() => setActiveView('table')}
            >
              <IoListOutline size={20} />
              <span>Bảng</span>
            </button>
            <button
              className={`px-4 py-2 flex items-center gap-2 ${
                activeView === 'kanban' ? 'bg-white shadow-sm' : 'bg-gray-50 text-gray-600'
              }`}
              onClick={() => setActiveView('kanban')}
            >
              <IoGridOutline size={20} />
              <span>Kanban</span>
            </button>
          </div>
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Tìm theo tên, email, phone, công"
              className="pl-10 pr-4 py-2 border border-gray-200 rounded-md w-64 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <FilterDropdown options={STATUS_OPTIONS} />
          <FilterDropdown options={REGION_OPTIONS} />
          <FilterDropdown options={SOURCE_OPTIONS} />
          <button className="flex items-center gap-2 p-2 border border-gray-200 rounded-md bg-gray-50 text-gray-600 hover:bg-gray-100">
            <FaFilter />
            <span>Bộ lọc</span>
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 rounded-md bg-purple-600 text-white font-semibold hover:bg-purple-700 flex items-center gap-2"
          >
            <IoGridOutline size={18} />
            <span>Phân leads tự động</span>
          </button>
          <button className="px-4 py-2 rounded-md bg-blue-600 text-white font-semibold hover:bg-blue-700 flex items-center gap-2">
            + Thêm Lead
          </button>
        </div>
      </div>
      <AutoAssignLeadsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default LeadsActionBar;
