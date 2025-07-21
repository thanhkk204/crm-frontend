'use client';

import type { Lead } from '@/generated/graphql';
import { CustomersIcon, HelphoneIcon, IconIllustrationCalendarEvent, IconIllustrationStar, ReportIcon } from '@/components/icons';
import { TabItem, Tabs } from '@/components/ui/tabs';
import { useDeleteLeadMutation } from '@/generated/graphql';
import { useInitModal } from '@/hooks/client/use-init-modal';
import { useRecordIndexTableQuery } from '@/hooks/object/use-record-index-table-query';
import { useViewFieldMetadata } from '@/hooks/views/use-view-field-metadata';
import React, { useState } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { toast } from 'sonner';
import ModalConfirm from '../modal/confirm/modal-confirm';
import ModalLead from '../modal/sales-activities/modal-lead';
import AISuggestionsDashboard from './ai-suggestions-dashboard';
import LeadsActionBar from './leads-action-bar';
import LeadsTable from './leads-table';
import PipelineStageCard from './pipeline-stage-card';
import SalesActivitiesKanban from './sales-activities-kanban';
import SalesPipeline from './sales-pipeline';

const MainTabs = () => {
  const { records, loading, objectMetadataItem, refetch } = useRecordIndexTableQuery('opportunities');
  const { visibleFields, view } = useViewFieldMetadata(objectMetadataItem);

  const [activeTab, setActiveTab] = useState('leads');
  const [activeView, setActiveView] = useState<'table' | 'kanban'>('table');
  const { handleForm, isOpen, onClose, values } = useInitModal<Lead | undefined>(undefined);
  const { handleForm: handleDelete, isOpen: isOpenDelete, onClose: onCloseDelete, values: leadId } = useInitModal<string>('');
  const [deleteLead] = useDeleteLeadMutation();

  const pipelineStages = [
    { title: 'Mới', count: 3, previousCount: 1, percentage: 200, icon: <CustomersIcon size={16} />, color: 'bg-gray-100' },
    { title: 'Đã liên hệ', count: 3, previousCount: 2, percentage: 50, icon: <HelphoneIcon size={16} />, color: 'bg-blue-100' },
    { title: 'Đã xác định', count: 4, previousCount: 2, percentage: 100, icon: <IconIllustrationStar size={16} />, color: 'bg-green-100' },
    { title: 'Báo giá', count: 3, previousCount: 2, percentage: 50, icon: <IconIllustrationCalendarEvent size={16} />, color: 'bg-yellow-100' },
    { title: 'Đàm phán', count: 3, previousCount: 4, percentage: -25, icon: <ReportIcon size={16} />, color: 'bg-orange-100' },
    { title: 'Đã chuyển đổi', count: 2, previousCount: 1, percentage: 100, icon: <IconIllustrationStar size={16} />, color: 'bg-purple-100' },
  ];

  return (
    <div className="mt-6">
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
      <div className="py-6">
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
              {activeView === 'table'
                ? (
                    <LeadsTable
                      data={records}
                      handleDelete={handleDelete}
                      handleForm={handleForm}
                      fields={visibleFields}
                      loading={loading}
                      objectMetadataItem={objectMetadataItem}
                    />
                  )
                : (
                    <SalesActivitiesKanban
                      leads={records}
                      handleDelete={handleDelete}
                      handleForm={handleForm}
                      objectMetadataItem={objectMetadataItem}
                      view={view}
                      visibleFields={visibleFields}
                      reload={refetch}
                    />
                  )}
            </div>
          </div>
        )}
        {activeTab === 'ai' && (
          <AISuggestionsDashboard />
        )}

        <ModalLead
          onClose={onClose}
          open={isOpen}
          lead={values}
        />

        <ModalConfirm
          open={isOpenDelete}
          onClose={onCloseDelete}
          onSubmit={(stop) => {
            deleteLead({
              variables: {
                deleteLeadId: leadId,
              },
              onCompleted: () => {
                toast.success('Xoá lead thành công');
                stop();
              },
            });
          }}
        />
      </div>
    </div>
  );
};

export default MainTabs;
