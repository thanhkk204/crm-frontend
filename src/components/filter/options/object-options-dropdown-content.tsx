'use client';
import { useObjectOptionsDropdownViewContentProvider } from '@/contexts/object-options-dropdown-view-content-provider';
import { CONTENT_TYPE_OPTIONS } from '@/types/filter/object-options-dropdown-view';
import ObjectOptionsDropdownFieldsContent from './object-options-dropdown-fields-content';
import ObjectOptionsDropdownHiddenFieldsContent from './object-options-dropdown-hidden-fields-content';
import ObjectOptionsDropdownHiddenRecordGroupsContent from './object-options-dropdown-hidden-record-groups-content';
import ObjectOptionsDropdownLayoutContent from './object-options-dropdown-layout-content';
import ObjectOptionsDropdownLayoutOpenInContent from './object-options-dropdown-layout-open-in-content';
import ObjectOptionsDropdownMenuContent from './object-options-dropdown-menu-content';
import ObjectOptionsDropdownRecordGroupFieldsContent from './object-options-dropdown-record-group-fields-content';
import ObjectOptionsDropdownRecordGroupSortContent from './object-options-dropdown-record-group-sort-content';
import ObjectOptionsDropdownRecordGroupsContent from './object-options-dropdown-record-groups-content';

const ObjectOptionsDropdownContent = () => {
  const { currentContent } = useObjectOptionsDropdownViewContentProvider();

  switch (currentContent) {
    case CONTENT_TYPE_OPTIONS.FIELDS:
      return <ObjectOptionsDropdownFieldsContent />;
    case CONTENT_TYPE_OPTIONS.HIDDEN_FIELDS:
      return <ObjectOptionsDropdownHiddenFieldsContent />;
    case CONTENT_TYPE_OPTIONS.LAYOUT:
      return <ObjectOptionsDropdownLayoutContent />;
    case CONTENT_TYPE_OPTIONS.LAYOUT_OPEN_IN:
      return <ObjectOptionsDropdownLayoutOpenInContent />;
    case CONTENT_TYPE_OPTIONS.RECORD_GROUPS:
      return <ObjectOptionsDropdownRecordGroupsContent />;
    case CONTENT_TYPE_OPTIONS.RECORD_GROUPS_FIELDS:
      return <ObjectOptionsDropdownRecordGroupFieldsContent />;
    case CONTENT_TYPE_OPTIONS.RECORD_GROUPS_SORT:
      return <ObjectOptionsDropdownRecordGroupSortContent />;
    case CONTENT_TYPE_OPTIONS.HIDDEN_RECORD_GROUPS:
      return <ObjectOptionsDropdownHiddenRecordGroupsContent />;
    default:
      return <ObjectOptionsDropdownMenuContent />;
  }
};

export default ObjectOptionsDropdownContent;
