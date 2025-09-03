'use client';
import type { LeadFilterInput } from '@/generated/graphql';
import type { IHandleFilter } from '@/types/hooks/use-scroll-table';
import { useDisclosure } from '@/hooks/client/use-disclosure';
import { cn } from '@/utils/cn';
import { emailSchema } from '@/utils/fields/guards/is-field-emails-value';
import { IconLayoutKanban, IconTable } from '@tabler/icons-react';
import ButtonCustom from '../core-ui/button-custom';
import { InputFilter } from '../custom-fields/text-field/input-filter';
import SelectScrollCity from '../selects-scroll/select-scoll-city';
import SelectScrollSourceLead from '../selects-scroll/select-scoll-source-lead';
import SelectScrollStatusLead from '../selects-scroll/select-scoll-status-lead';
import AutoAssignLeadsModal from './auto-assign-leads-modal';

type LeadsActionBarProps = {
  activeView: 'table' | 'kanban';
  setActiveView: (view: 'table' | 'kanban') => void;
  handleAddLead?: () => void;
  isLoadingCreate?: boolean;
  configSearch?: Record<string, any>;
  handleFilter?: <K extends keyof LeadFilterInput>({ key, operation, value }: IHandleFilter<LeadFilterInput, K>) => void;
};

const LeadsActionBar = ({
  activeView,
  setActiveView,
  handleAddLead,
  isLoadingCreate,
  configSearch,
  handleFilter,
}: LeadsActionBarProps) => {
  const { isOpen, onClose, onOpen } = useDisclosure();

  return (
    <div className="p-4 bg-white rounded-lg border shadow-sm mt-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="flex rounded-md overflow-hidden border border-gray-200">
            <button
              type="button"
              className={cn(
                `px-4 py-2 flex items-center gap-2`,
                activeView === 'table'
                  ? 'bg-white shadow-sm'
                  : 'bg-gray-50 text-gray-600',
              )}
              onClick={() => setActiveView('table')}
            >
              <IconTable size={20} />
              <span>Bảng</span>
            </button>
            <button
              type="button"
              className={cn(
                `px-4 py-2 flex items-center gap-2`,
                activeView === 'kanban'
                  ? 'bg-white shadow-sm'
                  : 'bg-gray-50 text-gray-600',
              )}
              onClick={() => setActiveView('kanban')}
            >
              <IconLayoutKanban size={20} />
              <span>Kanban</span>
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2 [&>*]:w-52">
          <InputFilter
            placeholder="Tìm kiếm email hoặc số điện thoại"
            className="h-10"
            onChangeValue={(value) => {
              const { success } = emailSchema?.safeParse(value);
              let key: any = 'phone';
              let keyReset: any = 'email';
              if (success) {
                key = 'email';
                keyReset = 'phone';
              }
              handleFilter?.({
                key,
                operation: 'in',
                value,
              });

              handleFilter?.({
                key: keyReset,
                operation: 'in',
                value: '',
              });
            }}
          />
          <SelectScrollStatusLead
            selected={configSearch?.status}
            onChangeSelected={(selected) => {
              handleFilter?.({
                key: 'status',
                operation: 'in',
                value: selected,
              });
            }}
            placeholder="Chọn trạng thái"
          />
          <SelectScrollCity
            placeholder="Chọn khu vực"
            selected={configSearch?.provinceId}
            onChangeSelected={(selected) => {
              handleFilter?.({
                key: 'provinceId',
                operation: 'in',
                value: selected,
              });
            }}
          />
          <SelectScrollSourceLead
            placeholder="Chọn nguồn"
            selected={configSearch?.source}
            onChangeSelected={selected =>
              handleFilter?.({
                key: 'source',
                operation: 'in',
                value: selected,
              })}
          />

          <ButtonCustom
            color="purple"
            startIcon="Bot"
            onClick={onOpen}
            className="!w-fit"
          >
            Phân leads tự động
          </ButtonCustom>
          <ButtonCustom
            color="blue"
            startIcon="IconPlus"
            onClick={handleAddLead}
            disabled={isLoadingCreate}
            className="!w-fit"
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
