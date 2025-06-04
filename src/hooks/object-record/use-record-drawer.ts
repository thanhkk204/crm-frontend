'use client';

import type { RecordGqlNode } from '@/types/graphql/record/RecordGqlNode';
import { useEffect, useRef, useState } from 'react';

export type UseRecordDrawerProps = {
  onSave?: (data: Record<string, any>, isAddingNew: boolean) => Promise<void>;
};

export type UseRecordDrawerReturn = {
  isDrawerOpen: boolean;
  selectedRecordData: RecordGqlNode | null;
  isAddingNew: boolean;
  drawerContentRef: React.RefObject<HTMLDivElement | null>;
  openDrawerForEdit: (record: RecordGqlNode) => void;
  openDrawerForCreate: (emptyRecord: RecordGqlNode) => void;
  closeDrawer: () => void;
  handleSave: (updatedData: Record<string, any>) => Promise<void>;
};

/**
 * Hook for managing record drawer state and operations
 */
export const useRecordDrawer = ({
  onSave,
}: UseRecordDrawerProps = {}): UseRecordDrawerReturn => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedRecordData, setSelectedRecordData] = useState<RecordGqlNode | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);
  const drawerContentRef = useRef<HTMLDivElement>(null);

  // Scroll drawer to top when opened
  useEffect(() => {
    if (isDrawerOpen && drawerContentRef.current) {
      // Small delay to ensure drawer is fully rendered
      const timeoutId = setTimeout(() => {
        if (drawerContentRef.current) {
          drawerContentRef.current.scrollTop = 0;
        }
      }, 100);

      return () => clearTimeout(timeoutId);
    }

    return undefined;
  }, [isDrawerOpen]);

  const openDrawerForEdit = (record: RecordGqlNode) => {
    setSelectedRecordData(record);
    setIsAddingNew(false);
    setIsDrawerOpen(true);
  };

  const openDrawerForCreate = (emptyRecord: RecordGqlNode) => {
    setSelectedRecordData(emptyRecord);
    setIsAddingNew(true);
    setIsDrawerOpen(true);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setIsAddingNew(false);
    setSelectedRecordData(null);
  };

  const handleSave = async (updatedData: Record<string, any>) => {
    try {
      if (onSave) {
        await onSave(updatedData, isAddingNew);
      }

      console.warn('Saving updated record data:', updatedData);
      console.warn('Row ID:', selectedRecordData?.id);
      console.warn('Is adding new:', isAddingNew);

      closeDrawer();
    } catch (error) {
      console.error('Error saving record:', error);
      throw error; // Re-throw to allow component to handle error
    }
  };

  return {
    isDrawerOpen,
    selectedRecordData,
    isAddingNew,
    drawerContentRef,
    openDrawerForEdit,
    openDrawerForCreate,
    closeDrawer,
    handleSave,
  };
};
