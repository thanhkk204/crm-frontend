/* eslint-disable style/indent */
'use client';

import TitleWithDescription from '@/components/design/title-with-description';
import AddEmployeeDialogWrapper from '@/components/employees/add-employee-dialog-wrapper';
import { DeleteEmployeeConfirmation } from '@/components/employees/delete-employee-confirmation';
import EmployeeDetailsDialog from '@/components/employees/employee-details-dialog';
import EmployeeFilters from '@/components/employees/employee-filters';
import EmployeeListStates from '@/components/employees/employee-list-states';
import GivePermissionDialog from '@/components/employees/give-permission-dialog';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { columnTableEmployee } from '@/configs/columns/settings';
import { useCreateEmployee } from '@/hooks/employees/use-create-employee';
import { useEmployeeDelete } from '@/hooks/employees/use-employee-delete';
import { useEmployeeUpdate } from '@/hooks/employees/use-employee-update';
import { useEmployeesList } from '@/hooks/employees/use-employees-list';
import { useGivePermission } from '@/hooks/employees/use-give-permission';
import { IconDownload, IconPlus } from '@tabler/icons-react';
import { useState } from 'react';

const EmployeeManagement = () => {
  // State for modals
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [editMode, setEditMode] = useState<'create' | 'edit'>('create');

  // State for delete confirmation
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [employeeToDelete, setEmployeeToDelete] = useState<any>(null);

  // State for employee details dialog
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false);
  const [employeeToView, setEmployeeToView] = useState<any>(null);

  const {
    employees,
    total,
    loading,
    error,
    page,
    limit,
    filters,
    searchText,
    setPage,
    setSearchText,
    handleFilterChange,
    clearFilters,
    refetch,
  } = useEmployeesList();

  // Use the create employee hook
  const {
    createEmployee,
    isDialogOpen,
    setIsDialogOpen,
    loading: createLoading,
  } = useCreateEmployee(() => {
    // Refetch employees list after successful creation
    refetch();
  });
  // Use give permission hook
  const {
    givePermission,
    isPermisDialogOpen,
    setIsPermisDialogOpen,
    loading: permissionLoading,
  } = useGivePermission(() => {
    // Refetch employees list after successful creation
    refetch();
  });

  // Use the update employee hook
  const { updateEmployee, loading: updateLoading } = useEmployeeUpdate(() => {
    // Refetch employees list after successful update
    refetch();
    setIsDialogOpen(false);
    // Reset selected employee after successful update
    setSelectedEmployee(null);
  });

  // Use the delete employee hook
  const { deleteEmployee, loading: deleteLoading } = useEmployeeDelete(() => {
    // Refetch employees list after successful deletion
    refetch();
    setDeleteConfirmOpen(false);
    setEmployeeToDelete(null);
  });

  // Handle edit employee
  const handleEditEmployee = (employee: any) => {
    setSelectedEmployee(employee);
    setEditMode('edit');
    setIsDialogOpen(true);
  };

  // Handle create new employee
  const handleCreateEmployee = () => {
    setSelectedEmployee(null);
    setEditMode('create');
    setIsDialogOpen(true);
  };

  // Handle delete employee
  const handleDeleteEmployee = (employee: any) => {
    setEmployeeToDelete(employee);
    setDeleteConfirmOpen(true);
  };

  // Handle view employee details
  const handleViewDetails = (employee: any) => {
    setEmployeeToView(employee);
    setDetailsDialogOpen(true);
  };

  // Handle delete confirmation
  const handleConfirmDelete = async () => {
    if (employeeToDelete?.id) {
      try {
        await deleteEmployee(employeeToDelete.id);
      } catch (error) {
        console.error('Delete employee error:', error);
        // Error handling is done in the hook
      }
    }
  };

  // Handle delete cancellation
  const handleCancelDelete = () => {
    setDeleteConfirmOpen(false);
    setEmployeeToDelete(null);
  };

  // Handle form submission (create or update)
  const handleFormSubmit = async (values: any) => {
    try {
      if (editMode === 'create') {
        await createEmployee(values);
      } else if (editMode === 'edit' && selectedEmployee?.id) {
        await updateEmployee(selectedEmployee.id, values, selectedEmployee);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      // Error handling is already done in the hooks, but we can add additional logic here if needed

      // If there's a validation error, keep the dialog open
      if (error instanceof Error && error.message.includes('Required fields')) {
        // Dialog stays open for user to fix validation errors
      }
    }
  };

  // Handle give employee permission
  const handleGivePermission = (employee: any) => {
    console.warn('permiss employee', employee);
    setSelectedEmployee(employee);
    setIsPermisDialogOpen(true);
  };
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Quản lý nhân viên"
        description="Quản lý thông tin và hiệu suất nhân viên"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-base"
      >
        <div className="flex items-center gap-5">
          <Button variant="outline" disabled={loading}>
            <IconDownload size={16} />
            Xuất danh sách
          </Button>

          <Button
            onClick={handleCreateEmployee}
            disabled={createLoading || updateLoading}
            className="button-blue"
          >
            {createLoading
              ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Đang thêm...
                </>
              )
              : (
                <>
                  <IconPlus size={16} />
                  Thêm mới nhân viên
                </>
              )}
          </Button>
        </div>
      </TitleWithDescription>

      <EmployeeFilters
        filters={filters}
        searchText={searchText}
        onSearchChange={setSearchText}
        onFilterChange={handleFilterChange}
        onClearFilters={clearFilters}
        loading={loading}
      />

      {/* Show loading, error, or empty states */}
      {loading || error || (employees.length === 0 && !loading)
        ? (
          <EmployeeListStates
            loading={loading}
            error={error}
            isEmpty={employees.length === 0 && !loading && !error}
            onRetry={() => refetch()}
          />
        )
        : (
          <ReactTableGridCustom
            data={employees}
            columns={columnTableEmployee({
              onViewDetails: handleViewDetails,
              onEdit: handleEditEmployee,
              onDelete: handleDeleteEmployee,
              onGivePermission: handleGivePermission,
            })}
            total={total}
            page={page}
            limit={limit}
            onChange={setPage}
          />
        )}

        {/* give employee permission */}
      <GivePermissionDialog
        open={isPermisDialogOpen}
        onOpenChange={setIsPermisDialogOpen}
        onSubmit={givePermission}
        loading={permissionLoading}
        employee={selectedEmployee}
      />

      {/* Add/Edit Employee Dialog */}
      <AddEmployeeDialogWrapper
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onSubmit={handleFormSubmit}
        loading={editMode === 'create' ? createLoading : updateLoading}
        employee={selectedEmployee}
        mode={editMode}
      />

      {/* Delete Confirmation Dialog */}
      <DeleteEmployeeConfirmation
        isOpen={deleteConfirmOpen}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        employee={employeeToDelete}
        loading={deleteLoading}
      />

      {/* Employee Details Dialog */}
      <EmployeeDetailsDialog
        open={detailsDialogOpen}
        onOpenChange={setDetailsDialogOpen}
        employee={employeeToView}
        onEdit={(employee) => {
          setDetailsDialogOpen(false);
          handleEditEmployee(employee);
        }}
        onDelete={(employee) => {
          setDetailsDialogOpen(false);
          handleDeleteEmployee(employee);
        }}
      />
    </div>
  );
};

export default EmployeeManagement;
