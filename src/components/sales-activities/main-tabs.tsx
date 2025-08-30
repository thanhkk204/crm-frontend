'use client';

import type { Lead } from '@/generated/graphql';
import { IconIllustrationStar, ReportIcon } from '@/components/icons';
import { TabItem, Tabs } from '@/components/ui/tabs';
import { optionsStatusLead } from '@/configs/options/lead';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import {
  OrderByDirection,
  useDeleteLeadMutation,
  useFindManyLeadQuery,
  useGetLeadPinelineQuery,
  useUpdateOneLeadMutation,
} from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { cn } from '@/utils/cn';
import React, { useCallback, useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { toast } from 'sonner';
import ModalConfirmLeadConversion from '../modal/sales-activities/modal-confirm-lead-conversion';
import ModalLead from '../modal/sales-activities/modal-lead';
import ModalLeadDetail from '../modal/sales-activities/modal-lead-detail';
import IconMapping from '../ui/icon-mapping';
import AISuggestionsDashboard from './ai-suggestions-dashboard';
import KanbanSales from './kanban/kanban-sales';
import LeadsActionBar from './leads-action-bar';
import LeadsTable from './leads-table';
import PipelineStageCard from './pipeline-stage-card';
import SalesPipeline from './sales-pipeline';

type MainTabsProps = {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
};

const MainTabs = ({
  activeTab: externalActiveTab,
  onTabChange,
}: MainTabsProps = {}) => {
  const [configSearch, setConfigSearch] = useState<Record<string, any>>({});
  const { showConfirmModal } = useConfirmModal();
  const [deleteLead] = useDeleteLeadMutation();
  const [updateOneLead] = useUpdateOneLeadMutation();
  const {
    data: dataLead,
    loading: loadingLead,
    refetch,
  } = useFindManyLeadQuery({
    variables: {
      filter: {
        ...(configSearch?.status && {
          status: {
            in: [configSearch?.status],
          },
        }),
        ...(configSearch?.provinceId && {
          provinceId: {
            in: [configSearch?.provinceId],
          },
        }),
        ...(configSearch?.source && {
          source: {
            in: [configSearch?.source],
          },
        }),
        ...(configSearch?.email && {
          email: {
            in: [configSearch?.email],
          },
        }),

        ...(configSearch?.phoneNumber && {
          phone: {
            in: [configSearch?.phoneNumber],
          },
        }),
      },
      orderBy: {
        createdAt: OrderByDirection.DescNullsLast,
      },
    },
  });
  const [internalActiveTab, setInternalActiveTab] = useState('leads');
  const activeTab = externalActiveTab || internalActiveTab;
  const setActiveTab = onTabChange || setInternalActiveTab;
  const [activeView, setActiveView] = useState<'table' | 'kanban'>('table');
  const { handleForm, isOpen, onClose, values } = useInitModal<
    Lead | undefined
  >(undefined);
  const {
    handleForm: handleFormConversions,
    isOpen: isOpenConversion,
    onClose: onCloseConversion,
    values: leadConversion,
  } = useInitModal<Lead | undefined>(undefined);
  const {
    handleForm: handleFormDetail,
    isOpen: isOpenDetail,
    onClose: onCloseDetail,
    values: leadDetail,
  } = useInitModal<Lead | undefined>(undefined);
  const { data: dataLeadPineline } = useGetLeadPinelineQuery();
  const currentLeadPineline = dataLeadPineline?.getLeadPineline;

  const handleDelete = useCallback(
    (id: string) => {
      showConfirmModal({
        onSubmit: (stop) => {
          deleteLead({
            variables: {
              deleteLeadId: id,
            },
            onCompleted: () => {
              toast.success('Xóa thành công');
              refetch();
              stop();
            },
          });
        },
      });
    },
    [showConfirmModal, deleteLead, refetch],
  );

  const handleExportLead = (lead: Lead) => {
    const leadData = JSON.stringify(lead, null, 2);
    const blob = new Blob([leadData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lead_${(lead?.name ?? '').replace(/\s+/g, '_')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success(`Đã xuất dữ liệu lead "${lead.name}"`);
  };

  return (
    <div className="mt-6 bg-white py-2 rounded-md border">
      <Tabs>
        <TabItem
          active={activeTab === 'leads'}
          onClick={() => setActiveTab('leads')}
        >
          <div className="flex items-center gap-2">
            <ReportIcon size={18} />
            <span>Leads & Pipeline</span>
            <span className="text-xs px-2 py-0.5 bg-gray-200 rounded-full">
              18
            </span>
          </div>
        </TabItem>
        <TabItem active={activeTab === 'ai'} onClick={() => setActiveTab('ai')}>
          <div className="flex items-center gap-2">
            <IconIllustrationStar size={18} />
            <span>Gợi ý AI</span>
            <span className="text-xs px-2 py-0.5 bg-gray-200 rounded-full">
              12
            </span>
          </div>
        </TabItem>
      </Tabs>
      <div className="p-4">
        {activeTab === 'leads' && (
          <>
            <SalesPipeline>
              {optionsStatusLead.map(
                ({ value, icon, color, bg, label }, index) => {
                  const indexPipeline = optionsStatusLead.length - 1;
                  const currentValue = currentLeadPineline?.find(
                    lead => lead?.status === value,
                  );
                  const isActive = value === configSearch?.status;
                  return (
                    <React.Fragment key={value}>
                      <PipelineStageCard
                        color={bg}
                        title={label}
                        icon={(
                          <IconMapping
                            className={color}
                            size={18}
                            icon={icon as any}
                          />
                        )}
                        percentage={currentValue?.changePercent ?? 0}
                        previousCount={currentValue?.prevCount ?? 0}
                        count={currentValue?.currentCount ?? 0}
                        onClickAction={() =>
                          setConfigSearch(prev => ({
                            ...prev,
                            status: value,
                          }))}
                        className={cn(
                          'border border-transparent cursor-pointer',
                          isActive && 'border-blue-500',
                        )}
                      />
                      {index < indexPipeline && (
                        <div className="text-gray-400">
                          <FaArrowRight />
                        </div>
                      )}
                    </React.Fragment>
                  );
                },
              )}
            </SalesPipeline>
            <LeadsActionBar
              handleAddLead={() => handleForm(undefined)}
              activeView={activeView}
              setActiveView={setActiveView}
              configSearch={configSearch}
              setConfigSearch={setConfigSearch}
            />
            <div className="mt-6">
              {activeView === 'table'
                ? (
                    <LeadsTable
                      data={dataLead?.leads?.edges ?? []}
                      handleForm={handleForm}
                      handleDelete={handleDelete}
                      loading={loadingLead}
                      handleFormConversion={handleFormConversions}
                      handleFormDetail={handleFormDetail}
                      handleExportLead={handleExportLead}
                    />
                  )
                : (
                    <KanbanSales
                      data={dataLead?.leads?.edges ?? []}
                      loading={loadingLead}
                      handleForm={handleForm}
                      handleDelete={handleDelete}
                      handleFormConversion={handleFormConversions}
                      handleFormDetail={handleFormDetail}
                      handleExportLead={handleExportLead}
                      uploadPosition={(saleId, newValue) => {
                        updateOneLead({
                          variables: {
                            input: {
                              id: saleId,
                              status: newValue as any,
                            },
                          },
                          onCompleted: () => {
                            refetch();
                          },
                        });
                      }}
                    />
                  )}
            </div>
          </>
        )}
        {activeTab === 'ai' && <AISuggestionsDashboard />}
      </div>

      <ModalConfirmLeadConversion
        open={isOpenConversion}
        onClose={onCloseConversion}
        lead={leadConversion}
        reload={refetch}
      />

      <ModalLeadDetail
        open={isOpenDetail}
        onClose={onCloseDetail}
        lead={leadDetail}
      />

      <ModalLead
        onClose={onClose}
        open={isOpen}
        lead={values}
        reload={refetch}
      />
    </div>
  );
};

export default MainTabs;
