/* eslint-disable style/indent */
'use client';

import type { Lead } from '@/generated/graphql';
import { IconIllustrationStar, ReportIcon } from '@/components/icons';
import { TabItem, Tabs } from '@/components/ui/tabs';
import { optionsStatusLead } from '@/configs/options/lead';
import { useConfirmModal } from '@/contexts/confirm-modal-provider';
import { useFindManyLeadQuery, useGetLeadPinelineQuery } from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { useViewFieldMetadata } from '@/hooks/views/use-view-field-metadata';
import { useDeleteOneOpportunities } from '@/services/client/object/use-delete-one-opportunities';
import { useFindManyOpportunities } from '@/services/client/object/use-find-many-opportunities';
import { cn } from '@/utils/cn';
import React, { useCallback, useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { toast } from 'sonner';
import ModalConfirmLeadConversion from '../modal/sales-activities/modal-confirm-lead-conversion';
import ModalLead from '../modal/sales-activities/modal-lead';
import ModalLeadDetail from '../modal/sales-activities/modal-lead-detail';
import IconMapping from '../ui/icon-mapping';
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
  const [configSearch, setConfigSearch] = useState<Record<string, any>>({});
  const { records, objectMetadataItem, refetch, hasNextPage, lastCursor, fetchMore } = useFindManyOpportunities();
  const { visibleFields, view } = useViewFieldMetadata(objectMetadataItem);
  const { showConfirmModal } = useConfirmModal();
  const { handleOneRecord } = useDeleteOneOpportunities();
  const { data: dataLead, loading: loadingLead } = useFindManyLeadQuery({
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
      },
    },
  });
  const [internalActiveTab, setInternalActiveTab] = useState('leads');
  const activeTab = externalActiveTab || internalActiveTab;
  const setActiveTab = onTabChange || setInternalActiveTab;
  const [activeView, setActiveView] = useState<'table' | 'kanban'>('table');
  const { handleForm, isOpen, onClose, values } = useInitModal<Lead | undefined>(undefined);
  const { handleForm: handleFormConversion, isOpen: isOpenConversion, onClose: onCloseConversion } = useInitModal<Lead | undefined>(undefined);
  const { handleForm: handleFormDetail, isOpen: isOpenDetail, onClose: onCloseDetail } = useInitModal<Lead | undefined>(undefined);
  const { data: dataLeadPineline } = useGetLeadPinelineQuery();
  const currentLeadPineline = dataLeadPineline?.getLeadPineline;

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
          <>
            <SalesPipeline>
              {optionsStatusLead.map(({ value, icon, color, bg, label }, index) => {
                const indexPipeline = optionsStatusLead.length - 1;
                const currentValue = currentLeadPineline?.find(lead => lead?.status === value);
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
                      onClickAction={() => setConfigSearch(prev => ({ ...prev, status: value }))}
                      className={cn('border border-transparent cursor-pointer', isActive && 'border-blue-500')}
                    />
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
                    fields={visibleFields}
                    loading={loadingLead}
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
          </>
        )}
        {activeTab === 'ai' && (
          <AISuggestionsDashboard />
        )}
      </div>

      <ModalConfirmLeadConversion open={isOpenConversion} onClose={onCloseConversion} />
      <ModalLeadDetail open={isOpenDetail} onClose={onCloseDetail} />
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
