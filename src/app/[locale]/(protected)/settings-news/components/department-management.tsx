/* eslint-disable style/indent */
'use client';

import type {
  DepartmentCardData,
  DepartmentFormValues,
} from '@/hooks/departments/types';
import { IconDownload, IconPlus } from '@tabler/icons-react';
import { useState } from 'react';
import AddDepartmentDialogWrapper from '@/components/departments/add-department-dialog-wrapper';
import DeleteDepartmentDialog from '@/components/departments/delete-department-dialog';
import DepartmentDetailModal from '@/components/departments/department-detail-modal';
import DepartmentListStates from '@/components/departments/department-list-states';
import EmployeeSelectionDialog from '@/components/departments/employee-selection-dialog';
import EnhancedDepartmentCard from '@/components/departments/enhanced-department-card';
import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import { useCreateDepartment } from '@/hooks/departments/use-create-department';
import { useDeleteDepartment } from '@/hooks/departments/use-delete-department';
import { useDepartmentEmployeeManagement } from '@/hooks/departments/use-department-employee-management';
import { useDepartmentsList } from '@/hooks/departments/use-departments-list';
import { useUpdateDepartment } from '@/hooks/departments/use-update-department';

const DepartmentManagement = () => {
  // State for modals
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment]
    = useState<DepartmentCardData | null>(null);
  const [editMode, setEditMode] = useState<'create' | 'edit'>('create');

  // State for delete confirmation
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [departmentToDelete, setDepartmentToDelete]
    = useState<DepartmentCardData | null>(null);

  // State for detail modal
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [departmentToView, setDepartmentToView]
    = useState<DepartmentCardData | null>(null);

  // State for employee selection dialog
  const [employeeSelectionOpen, setEmployeeSelectionOpen] = useState(false);
  const [employeeSelectionMode, setEmployeeSelectionMode] = useState<
    'add' | 'remove'
  >('add');
  const [selectedDepartmentForEmployees, setSelectedDepartmentForEmployees]
    = useState<DepartmentCardData | null>(null);

  // Use the departments list hook
  const {
    departmentCards,
    loading,
    error,
    hasActiveFilters,
    clearFilters,
    refetch,
  } = useDepartmentsList();

  // Use the create department hook
  const { createDepartment, loading: createLoading } = useCreateDepartment(
    () => {
      // Refetch departments list after successful creation
      refetch();
      setAddDialogOpen(false);
      setSelectedDepartment(null);
    },
  );

  // Use the update department hook
  const { updateDepartment, loading: updateLoading } = useUpdateDepartment(
    () => {
      // Refetch departments list after successful update
      refetch();
      setAddDialogOpen(false);
      setSelectedDepartment(null);
    },
  );

  // Use the delete department hook
  const { deleteDepartment, loading: deleteLoading } = useDeleteDepartment(
    () => {
      // Refetch departments list after successful deletion
      refetch();
      setDeleteDialogOpen(false);
      setDepartmentToDelete(null);
    },
  );

  // Use the department employee management hook
  const {
    addEmployeeToDepartment,
    removeEmployeeFromDepartment,
    loading: employeeActionLoading,
  } = useDepartmentEmployeeManagement(() => {
    // Refetch departments list after successful employee action
    refetch();
    setEmployeeSelectionOpen(false);
    setSelectedDepartmentForEmployees(null);
  });

  // Handle create new department
  const handleCreateDepartment = () => {
    setSelectedDepartment(null);
    setEditMode('create');
    setAddDialogOpen(true);
  };

  // Handle edit department
  const handleEditDepartment = (department: DepartmentCardData) => {
    setSelectedDepartment(department);
    setEditMode('edit');
    setAddDialogOpen(true);
  };

  // Handle delete department
  const handleDeleteDepartment = (department: DepartmentCardData) => {
    setDepartmentToDelete(department);
    setDeleteDialogOpen(true);
  };

  // Handle view department details
  const handleViewDetails = (department: DepartmentCardData) => {
    setDepartmentToView(department);
    setDetailModalOpen(true);
  };

  // Handle add employee to department
  const handleAddEmployee = (department: DepartmentCardData) => {
    setSelectedDepartmentForEmployees(department);
    setEmployeeSelectionMode('add');
    setEmployeeSelectionOpen(true);
  };

  // Handle remove employee from department
  const handleRemoveEmployee = (department: DepartmentCardData) => {
    setSelectedDepartmentForEmployees(department);
    setEmployeeSelectionMode('remove');
    setEmployeeSelectionOpen(true);
  };

  // Handle view employees in department
  const handleViewEmployees = (department: DepartmentCardData) => {
    // TODO: Navigate to employee list filtered by department
    console.warn('View employees in department:', department.name);
  };

  // Handle manage department settings
  const handleManageSettings = (department: DepartmentCardData) => {
    // TODO: Open department settings dialog
    console.warn('Manage settings for department:', department.name);
  };

  // Transform employee data to match expected type
  const transformEmployeeData = (employees: any[]) => {
    return employees?.map(emp => ({
      id: emp.id,
      employeeCode: emp.employeeCode || undefined,
      email: emp.email || undefined,
      phone: emp.phone || undefined,
      firstName: emp.firstName || undefined,
      lastName: emp.lastName || undefined,
      status: emp.status || undefined,
      employmentType: emp.employmentType || undefined,
      position: emp.position || undefined,
      level: emp.level || undefined,
    }));
  };
  // Handle employee selection confirmation
  const handleEmployeeSelectionConfirm = async (
    selectedEmployeeIds: string[],
  ) => {
    if (!selectedDepartmentForEmployees) {
      return;
    }

    try {
      for (const employeeId of selectedEmployeeIds) {
        if (employeeSelectionMode === 'add') {
          await addEmployeeToDepartment(
            selectedDepartmentForEmployees.id,
            employeeId,
          );
        } else {
          await removeEmployeeFromDepartment(
            selectedDepartmentForEmployees.id,
            employeeId,
          );
        }
      }
    } catch (error) {
      console.error('Error managing department employees:', error);
    }
  };

  // Handle form submission for create/edit
  const handleFormSubmit = async (values: DepartmentFormValues) => {
    try {
      if (editMode === 'create') {
        await createDepartment(values);
      } else if (selectedDepartment) {
        await updateDepartment(selectedDepartment.id, values);
      }
    } catch (error) {
      console.error('Form submission error:', error);
    }
  };

  // Handle delete confirmation
  const handleDeleteConfirm = async () => {
    if (departmentToDelete) {
      try {
        await deleteDepartment(departmentToDelete.id);
      } catch (error) {
        console.error('Delete error:', error);
      }
    }
  };
  // Determine if we should show loading/error/empty states
  const isLoading = loading;
  const isError = !!error;
  const isEmpty = departmentCards.length === 0 && !loading && !error;
  const shouldShowStates = isLoading || isError || isEmpty;
  return (
    <div className="space-y-5">
      <TitleWithDescription
        title="Quản lý phòng ban"
        description="Quản lý các phòng ban trong công ty"
        className="flex items-center justify-between gap-5"
        classNameTitle="text-base"
      >
        <div className="flex items-center gap-5">
          <Button variant="outline" disabled={loading}>
            <IconDownload size={16} />
            Xuất danh sách
          </Button>

          <Button
            onClick={handleCreateDepartment}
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
                  Thêm phòng ban
                </>
              )}
          </Button>
        </div>
      </TitleWithDescription>

      {/* Show loading, error, or empty states */}
      {shouldShowStates
        ? (
          <DepartmentListStates
            loading={isLoading}
            error={error}
            isEmpty={isEmpty}
            hasFilters={hasActiveFilters}
            onRetry={() => refetch()}
            onAddDepartment={handleCreateDepartment}
            onClearFilters={clearFilters}
          />
        )
        : (
          /* Department Cards Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {departmentCards.map(department => (
              <EnhancedDepartmentCard
                key={department.id}
                id={department.id}
                name={department.name}
                description={department.description}
                manager={department.manager}
                employeeCount={department.employeeCount}
                isActive={department.isActive}
                status={department.status}
                createdAt={undefined}
                type="DEPARTMENT"
                employees={transformEmployeeData(department.employees || [])}
                onViewDetails={handleViewDetails}
                onEdit={handleEditDepartment}
                onDelete={handleDeleteDepartment}
                onViewEmployees={handleViewEmployees}
                onAddEmployee={handleAddEmployee}
                onManageSettings={handleManageSettings}
                isDeleting={deleteLoading}
                isUpdating={updateLoading}
                isManagingEmployees={employeeActionLoading}
              />
            ))}
          </div>
        )}

      {/* Add/Edit Department Dialog */}
      <AddDepartmentDialogWrapper
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        onSubmit={handleFormSubmit}
        loading={createLoading || updateLoading}
        department={selectedDepartment}
        mode={editMode}
      />

      {/* Delete Department Dialog */}
      <DeleteDepartmentDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onConfirm={handleDeleteConfirm}
        loading={deleteLoading}
        department={departmentToDelete
          ? {
            id: departmentToDelete.id,
            name: departmentToDelete.name,
            employeeCount: departmentToDelete.employeeCount,
          }
          : undefined}
      />

      {/* Department Detail Modal */}
      <DepartmentDetailModal
        open={detailModalOpen}
        onOpenChange={setDetailModalOpen}
        department={departmentToView
          ? {
            id: departmentToView.id,
            name: departmentToView.name,
            description: departmentToView.description,
            status: departmentToView.status,
            managerId: departmentToView.managerId,
            employeeCount: departmentToView.employeeCount,
            employees: departmentToView.employees,
            manager: departmentToView.manager,
          }
          : undefined}
        onEdit={handleEditDepartment}
        onDelete={handleDeleteDepartment}
        onViewEmployees={handleViewEmployees}
        onAddEmployee={handleAddEmployee}
        onRemoveEmployee={handleRemoveEmployee}
      />

      {/* Employee Selection Dialog */}
      <EmployeeSelectionDialog
        open={employeeSelectionOpen}
        onOpenChange={setEmployeeSelectionOpen}
        onConfirm={handleEmployeeSelectionConfirm}
        loading={employeeActionLoading}
        department={selectedDepartmentForEmployees}
        mode={employeeSelectionMode}
      />
    </div>
  );
};

export default DepartmentManagement;
