'use client';

import { useDisclosure } from '@/hooks/client/use-disclosure';
import { IconLayoutKanban, IconTable } from '@tabler/icons-react';
import ButtonCustom from '../core-ui/button-custom';
import AutoAssignLeadsModal from './auto-assign-leads-modal';

type LeadsActionBarProps = {
  activeView: 'table' | 'kanban';
  setActiveView: (view: 'table' | 'kanban') => void;
  handleAddLead?: () => void;
  isLoadingCreate?: boolean;
};

const LeadsActionBar = ({ activeView, setActiveView, handleAddLead, isLoadingCreate }: LeadsActionBarProps) => {
  const { isOpen, onClose, onOpen } = useDisclosure();

  return (
    <div className="p-4 bg-white rounded-lg border shadow-sm mt-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="flex rounded-md overflow-hidden border border-gray-200">
            <button
              type="button"
              className={`px-4 py-2 flex items-center gap-2 ${
                activeView === 'table' ? 'bg-white shadow-sm' : 'bg-gray-50 text-gray-600'
              }`}
              onClick={() => setActiveView('table')}
            >
              <IconTable size={20} />
              <span>Bảng</span>
            </button>
            <button
              type="button"
              className={`px-4 py-2 flex items-center gap-2 ${
                activeView === 'kanban' ? 'bg-white shadow-sm' : 'bg-gray-50 text-gray-600'
              }`}
              onClick={() => setActiveView('kanban')}
            >
              <IconLayoutKanban size={20} />
              <span>Kanban</span>
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ButtonCustom
            color="purple"
            startIcon="Bot"
            onClick={onOpen}
          >
            Phân leads tự động
          </ButtonCustom>
          <ButtonCustom
            color="blue"
            startIcon="IconPlus"
            onClick={handleAddLead}
            disabled={isLoadingCreate}
          >
            Thêm Lead
          </ButtonCustom>
        </div>
      </div>
      <AutoAssignLeadsModal isOpen={isOpen} onClose={onClose} />
    </div>
  );
};

export default LeadsActionBar;
