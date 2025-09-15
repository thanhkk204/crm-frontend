import type { FC } from 'react';
import type { CreateTeamInput, EmployeeOutput, Team } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { IOptionSelect } from '@/types/fields';
import { useFormik } from 'formik';
import { useCallback, useEffect, useId, useState } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import SelectScrollDepartment from '@/components/selects-scroll/select-scroll-department';
import {
  DialogBody,
  DialogContent,
  DialogControl,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import {
  useCreateOneTeamMutation,
  useUpdateOneTeamMutation,
} from '@/generated/graphql';
import { joinFullName } from '@/utils/functions';

type ModalTeamProps = {
  onReload?: () => void;
  team?: Team;
} & IModalDefaultProps;

const validateSchemaTeam = z.object({
  name: z.string({
    required_error: 'Vui lòng nhập tên đội nhóm',
  }),
});

const ModalTeam: FC<ModalTeamProps> = ({ open, onClose, onReload, team }) => {
  const formId = useId();
  const [createOneTeam, { loading: loadingCreate }]
    = useCreateOneTeamMutation();
  const [updateOneTeam, { loading: loadingUpdate }]
    = useUpdateOneTeamMutation();
  const isLoading = loadingCreate || loadingUpdate;
  const isUpdate = !!team;
  const [filteredEmployees, setFilteredEmployees] = useState<IOptionSelect[]>([]);

  const formik = useFormik<CreateTeamInput>({
    initialValues: {
      name: '',
      description: '',
      departmentId: '',
      teamLeaderId: '',
    },
    validationSchema: toFormikValidationSchema(validateSchemaTeam),
    onSubmit: (values, { resetForm }) => {
      const onCompleted = (isUpdate: boolean) => {
        onClose?.();
        resetForm();
        toast.success(
          isUpdate ? 'Cập nhật team thành công' : 'Thêm team thành công',
        );
        onReload?.();
      };

      if (team) {
        updateOneTeam({
          variables: {
            input: values,
            updateOneTeamId: team.id,
          },
          onCompleted: () => onCompleted(true),
        });
        return;
      }

      createOneTeam({
        variables: {
          input: values,
        },
        onCompleted: () => onCompleted(false),
      });
    },
  });

  const handleClose = useCallback(() => {
    onClose?.();
    formik?.resetForm();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose]);

  useEffect(() => {
    if (team && open) {
      formik.setValues({
        name: team.name ?? '',
        description: team.description ?? '',
        departmentId: team?.department?.id ?? '',
        teamLeaderId: team.teamLead?.id ?? '',
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [team, open]);
  return (
    <NonModalDialog open={open} onOpenChange={isLoading ? undefined : handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isUpdate ? 'Chinh sửa' : 'Thêm mới'}
            {' '}
            team
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form
            id={formId}
            onSubmit={formik?.handleSubmit}
            className="space-y-5"
          >
            <InputField
              name="name"
              placeholder="Nhập tên team"
              label="Tên team"
              formik={formik}
              required
            />

            <div className="grid grid-cols-2 gap-5">
              <SelectScrollDepartment
                name="departmentId"
                label="Phòng ban"
                placeholder="Chọn phòng ban"
                formik={formik}
                onChangeSelected={(_, { originValue }: any) => {
                  if (originValue) {
                    const options: IOptionSelect[] = (originValue?.employees as EmployeeOutput[]).map((option) => {
                      return {
                        label: joinFullName({ name: option as any }),
                        value: option.id,
                      };
                    });
                    setFilteredEmployees(options);
                  }
                }}
              />
              <SelectField
                name="teamLeaderId"
                label="Trưởng nhóm"
                placeholder="Chọn trưởng nhóm"
                formik={formik}
                options={filteredEmployees}
                selected
              />
            </div>

            <TextAreaField
              name="description"
              placeholder="Nhập mô tả team"
              label="Mô tả team"
              formik={formik}
            />
          </form>
        </DialogBody>

        <DialogControl
          formId={formId}
          handleClose={handleClose}
          isLoading={isLoading}
          isUpdateText={isUpdate}
        />
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalTeam;
