/* eslint-disable style/indent */
'use client';

import type { Lead } from '@/generated/graphql';
import { CustomersIcon, HelphoneIcon, IconIllustrationCalendarEvent, IconIllustrationStar, ReportIcon } from '@/components/icons';
import { TabItem, Tabs } from '@/components/ui/tabs';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { useViewFieldMetadata } from '@/hooks/views/use-view-field-metadata';
import { useDeleteOneOpportunities } from '@/services/client/object/use-delete-one-opportunities';
import { useFindManyOpportunities } from '@/services/client/object/use-find-many-opportunities';
import React, { useCallback, useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { toast } from 'sonner';
import FilterObject from '../filter/object/filter-object';
import ModalAddLead from '../modal/sales-activities/modal-add-lead';
import ModalConfirmLeadConversion from '../modal/sales-activities/modal-confirm-lead-conversion';
import ModalLeadDetail from '../modal/sales-activities/modal-lead-detail';
import AISuggestionsDashboard from './ai-suggestions-dashboard';
import LeadsActionBar from './leads-action-bar';
import LeadsTable from './leads-table';
import PipelineStageCard from './pipeline-stage-card';
import SalesActivitiesKanban from './sales-activities-kanban';
import SalesPipeline from './sales-pipeline';

type MainTabsProps = {
  activeTab?: string;
  onTabChange?: (tab: string) => void;
};

const MainTabs = ({ activeTab: externalActiveTab, onTabChange }: MainTabsProps = {}) => {
  const { applyRecordFilter, setApplyRecordFilter, records, loading, objectMetadataItem, refetch, totalCount, hasNextPage, lastCursor, fetchMore } = useFindManyOpportunities();
  const { visibleFields, view } = useViewFieldMetadata(objectMetadataItem);
  const { showConfirmModal } = useConfirmModal();
  const { handleOneRecord } = useDeleteOneOpportunities();

  const [internalActiveTab, setInternalActiveTab] = useState('leads');
  const activeTab = externalActiveTab || internalActiveTab;
  const setActiveTab = onTabChange || setInternalActiveTab;
  const [activeView, setActiveView] = useState<'table' | 'kanban'>('table');
  const { handleForm, isOpen, onClose, values } = useInitModal<Lead | undefined>(undefined);
  const { handleForm: handleFormConversion, isOpen: isOpenConversion, onClose: onCloseConversion } = useInitModal<Lead | undefined>(undefined);
  const { handleForm: handleFormDetail, isOpen: isOpenDetail, onClose: onCloseDetail } = useInitModal<Lead | undefined>(undefined);

  const pipelineStages = [
    { title: 'Mới', count: 3, previousCount: 1, percentage: 200, icon: <CustomersIcon size={16} />, color: 'bg-gray-100' },
    { title: 'Đã liên hệ', count: 3, previousCount: 2, percentage: 50, icon: <HelphoneIcon size={16} />, color: 'bg-blue-100' },
    { title: 'Đã xác định', count: 4, previousCount: 2, percentage: 100, icon: <IconIllustrationStar size={16} />, color: 'bg-green-100' },
    { title: 'Báo giá', count: 3, previousCount: 2, percentage: 50, icon: <IconIllustrationCalendarEvent size={16} />, color: 'bg-yellow-100' },
    { title: 'Đàm phán', count: 3, previousCount: 4, percentage: -25, icon: <ReportIcon size={16} />, color: 'bg-orange-100' },
    { title: 'Đã chuyển đổi', count: 2, previousCount: 1, percentage: 100, icon: <IconIllustrationStar size={16} />, color: 'bg-purple-100' },
  ];

  const handleDelete = useCallback((id: string) => {
    showConfirmModal({
      onSubmit: (stop) => {
        handleOneRecord(id, () => {
          toast.success('Xóa thành công');
          refetch();
          stop();
        });
      },
    });
  }, [showConfirmModal, handleOneRecord, refetch]);

  const handleScrollBottom = useCallback(() => {
    if (!lastCursor) {
      return;
    }
    fetchMore({
      variables: {
        lastCursor,
      },
    });
  }, [fetchMore, lastCursor]);

  return (
    <div className="mt-6 bg-white py-2 rounded-md border">
      <Tabs>
        <TabItem active={activeTab === 'leads'} onClick={() => setActiveTab('leads')}>
          <div className="flex items-center gap-2">
            <ReportIcon size={18} />
            <span>Leads & Pipeline</span>
            <span className="text-xs px-2 py-0.5 bg-gray-200 rounded-full">18</span>
          </div>
        </TabItem>
        <TabItem active={activeTab === 'ai'} onClick={() => setActiveTab('ai')}>
          <div className="flex items-center gap-2">
            <IconIllustrationStar size={18} />
            <span>Gợi ý AI</span>
            <span className="text-xs px-2 py-0.5 bg-gray-200 rounded-full">12</span>
          </div>
        </TabItem>
      </Tabs>
      <div className="p-4">
        {activeTab === 'leads' && (
          <div>
            <SalesPipeline>
              {pipelineStages.map((stage, index) => {
                const indexPipeline = pipelineStages.length - 1;
                return (
                  <React.Fragment key={stage.title}>
                    <PipelineStageCard {...stage} />
                    {index < indexPipeline && (
                      <div className="text-gray-400">
                        <FaArrowRight />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </SalesPipeline>
            <LeadsActionBar
              handleAddLead={() => handleForm(undefined)}
              activeView={activeView}
              setActiveView={setActiveView}
            />
            <div className="mt-6">
              {objectMetadataItem && (
                <FilterObject
                  objectMetadataItem={objectMetadataItem}
                  totalCount={totalCount}
                  applyRecordFilter={applyRecordFilter}
                  setApplyRecordFilter={setApplyRecordFilter}
                />
              )}

              <div className="bg-white p-2 border">
                {activeView === 'table'
                  ? (
                    <LeadsTable
                      data={records}
                      handleForm={handleForm}
                      handleDelete={handleDelete}
                      fields={visibleFields}
                      loading={loading}
                      objectMetadataItem={objectMetadataItem}
                      hasNextPage={hasNextPage}
                      handleScrollBottom={handleScrollBottom}
                      handleFormConversion={handleFormConversion}
                      handleFormDetail={handleFormDetail}
                    />
                  )
                  : (
                    <SalesActivitiesKanban
                      leads={records}
                      handleForm={handleForm}
                      objectMetadataItem={objectMetadataItem}
                      view={view}
                      visibleFields={visibleFields}
                      reload={refetch}
                    />
                  )}
              </div>
            </div>
          </div>
        )}
        {activeTab === 'ai' && (
          <AISuggestionsDashboard />
        )}
      </div>

      <ModalAddLead open={isOpen} onClose={onClose} lead={values} />
      <ModalConfirmLeadConversion open={isOpenConversion} onClose={onCloseConversion} />
      <ModalLeadDetail open={isOpenDetail} onClose={onCloseDetail} />
    </div>
  );
};

export default MainTabs;
