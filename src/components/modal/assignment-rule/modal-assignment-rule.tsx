import type { AssignmentConditionsInput, CreateAssignmentRuleInput, LeadAssignmentRuleDto } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import type { FC } from 'react';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import WapperField from '@/components/custom-fields/wapper-field';
import TitleWithDescription from '@/components/design/title-with-description';
import SelectScrollCity from '@/components/selects-scroll/select-scoll-city';
import SelectScrollPriorityLead from '@/components/selects-scroll/select-scoll-priority-lead';
import SelectScrollSourceLead from '@/components/selects-scroll/select-scoll-source-lead';
import SelectScrollStatusLead from '@/components/selects-scroll/select-scoll-status-lead';
import SelectScrollDepartment from '@/components/selects-scroll/select-scroll-department';
import SelectScrollMembers from '@/components/selects-scroll/select-scroll-members';
import SelectScrollProduct from '@/components/selects-scroll/select-scroll-product';
import SelectScrollRoles from '@/components/selects-scroll/select-scroll-roles';
import {
  DialogBody,
  DialogContent,
  DialogControl,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import { optionsLeadAssignmentType } from '@/configs/options/assignment-rule';
import { useCreateAssignmentRuleMutation, useUpdateAssignmentRuleMutation } from '@/generated/graphql';
import { diffObjects } from '@/utils/clients/functions';
import { useFormik } from 'formik';
import { useEffect, useId } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';

type ModalAssignmentRuleProps = {
  rule?: LeadAssignmentRuleDto;
} & IModalDefaultProps;

const validationSchema = z.object({
  name: z.string({
    required_error: 'Vui lòng nhập tên quy tắc gán',
  }),
  assignmentType: z.string({
    required_error: 'Vui lòng chọn loại quy tắc gán',
  }),
});

const ModalAssignmentRule: FC<ModalAssignmentRuleProps> = ({ open, onClose, rule }) => {
  const formId = useId();
  const isEdit = !!rule?.id;
  const [createAssignmentRule, { loading: loadingCreate }] = useCreateAssignmentRuleMutation();
  const [updateAssignmentRule, { loading: loadingUpdate }] = useUpdateAssignmentRuleMutation();
  const isLoading = loadingCreate || loadingUpdate;

  const formik = useFormik<CreateAssignmentRuleInput>({
    initialValues: {
      name: '',
      assignmentType: '',
      priority: 0,
      description: '',
      isActive: true,
      createFollowUpTasks: false,
      sendNotifications: false,
      excludeMembers: [],
      requiredSkills: [],
      targetDepartment: '',
      targetTeam: '',
      targetMembers: [],
      maxLeadsPerDay: 0,
      maxLeadsPerMonth: 0,
      maxLeadsPerWeek: 0,
      workloadThreshold: 0,
      rotationIndex: 0,
      validFrom: undefined,
      validUntil: undefined,
      conditions: {
        interactionLevel: '',
        leadScoreMax: 0,
        leadScoreMin: 0,
        onlyUnassigned: false,
        priorities: [],
        productsOfInterest: [],
        region: '',
        source: '',
        statuses: [],
      },
      memberFilter: {
        departments: [],
        isActive: false,
        levels: [],
        maxWorkload: 0,
        region: '',
        roles: [],
        teams: [],
      },
    },
    validationSchema: toFormikValidationSchema(validationSchema),
    onSubmit: (values, { resetForm }) => {
      if (rule?.id) {
        updateAssignmentRule({
          variables: {
            input: {
              id: rule?.id,
              ...diffObjects(rule, values),
            },
          },
        });
        return;
      }

      createAssignmentRule({
        refetchQueries: ['getAllAssignmentRules'],
        variables: {
          input: values,
        },
        onCompleted: () => {
          resetForm?.();
          onClose?.();
          toast.success('Thêm mới quy tắc gán thành công');
        },
      });
    },
  });

  const validFrom = formik?.values?.validFrom;
  const validUntil = formik?.values?.validUntil;

  const handleClose = () => {
    onClose?.();
    formik?.resetForm();
  };

  useEffect(() => {
    if (rule && open) {
      formik?.setValues({
        name: rule?.name ?? '',
        assignmentType: rule?.assignmentType ?? '',
        priority: rule?.priority ?? 0,
        conditions: rule?.conditions as AssignmentConditionsInput,
        description: rule?.description ?? '',
        createFollowUpTasks: rule?.createFollowUpTasks ?? false,
        excludeMembers: rule?.excludeMembers ?? [],
        isActive: rule?.isActive ?? false,
        maxLeadsPerDay: rule?.maxLeadsPerDay ?? 0,
        maxLeadsPerMonth: rule?.maxLeadsPerMonth ?? 0,
        maxLeadsPerWeek: rule?.maxLeadsPerWeek ?? 0,
        rotationIndex: rule?.rotationIndex ?? 0,
        sendNotifications: rule?.sendNotifications ?? false,
        targetDepartment: '',
        targetMembers: rule?.targetMembers ?? [],
        targetTeam: '',
        validFrom: rule?.validFrom ?? '',
        validUntil: rule?.validUntil ?? '',
        memberFilter: {},
        workloadThreshold: rule?.workloadThreshold ?? 0,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rule, open]);

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {isEdit ? 'Chỉnh sửa' : 'Thêm mới'}
            {' '}
            quy tắc gán
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form
            id={formId}
            onSubmit={formik.handleSubmit}
            className="space-y-8"
          >
            <TitleWithDescription
              classNameTitle="text-base"
              title="Thông tin cơ bản"
            >
              <div className="grid grid-cols-2 gap-5 mt-5">
                <InputField
                  name="name"
                  placeholder="Nhập tên quy tắc gán"
                  label="Tên quy tắc gán"
                  required
                  formik={formik}
                  classWapper="col-span-2"
                />

                <SelectField
                  name="assignmentType"
                  placeholder="Chọn loại quy tắc gán"
                  options={optionsLeadAssignmentType}
                  required
                  label="Loại quy tắc gán"
                  formik={formik}
                />

                <InputField
                  name="priority"
                  placeholder="Nhập độ ưu tiên"
                  label="Độ ưu tiên"
                  required
                  type="number"
                  min={1}
                  formik={formik}
                />

                <WapperField
                  label="Cài đặt"
                  classWapper="col-span-2"
                >
                  <CheckboxField
                    formik={formik}
                    name="isActive"
                    label="Trạng thái"
                  />
                  <CheckboxField
                    formik={formik}
                    name="createFollowUpTasks"
                    label="Gửi thông báo"
                  />
                  <CheckboxField
                    formik={formik}
                    name="sendNotifications"
                    label="Tạo nhiệm vụ thông báo"
                  />
                </WapperField>

                <DatePickerV2Field
                  placeholder="Chọn ngày bắt đầu"
                  label="Ngày bắt đầu"
                  selected={validFrom ? new Date(validFrom) : undefined}
                  onSelect={(e) => {
                    formik?.setFieldValue('validFrom', e?.toISOString());
                  }}
                />

                <DatePickerV2Field
                  placeholder="Chọn ngày kết thúc"
                  label="Ngày kết thúc"
                  selected={validUntil ? new Date(validUntil) : undefined}
                  onSelect={(e) => {
                    formik?.setFieldValue('validUntil', e?.toISOString());
                  }}
                />

                <TextAreaField
                  name="description"
                  placeholder="Nhập mô tả"
                  label="Mô tả"
                  classWapper="col-span-2"
                  formik={formik}
                  rows={4}
                />
              </div>
            </TitleWithDescription>

            <TitleWithDescription
              classNameTitle="text-base"
              title="Cấu hình mục tiêu"
            >
              <div className="grid grid-cols-2 gap-5 mt-5">
                <SelectScrollDepartment
                  name="targetDepartment"
                  placeholder="Chọn phòng ban"
                  label="Phòng ban"
                  formik={formik}
                />

                <SelectField
                  options={[]}
                  name="targetTeam"
                  placeholder="Chọn team"
                  label="Team"
                  formik={formik}
                />

                <SelectScrollMembers
                  name="targetMembers"
                  formik={formik}
                  isMulti
                  renderValue={undefined}
                />

                <SelectScrollMembers
                  name="excludeMembers"
                  label="Loại trừ thành viên"
                  placeholder="Chọn loại trừ thành viên"
                  formik={formik}
                  isMulti
                  renderValue={undefined}
                />
              </div>
            </TitleWithDescription>

            <TitleWithDescription
              classNameTitle="text-base"
              title="Cấu hình mục tiêu"
            >
              <div className="grid grid-cols-6 gap-5 mt-5">
                <InputField
                  type="number"
                  name="maxLeadsPerDay"
                  placeholder="Nhập lead tối đa mỗi ngày"
                  label="Lead tối đa mỗi ngày"
                  min={0}
                  classWapper="col-span-2"
                  formik={formik}
                />

                <InputField
                  type="number"
                  name="maxLeadsPerWeek"
                  placeholder="Nhập lead tối đa mỗi tuần"
                  label="Lead tối đa mỗi tuần"
                  min={0}
                  classWapper="col-span-2"
                  formik={formik}
                />

                <InputField
                  type="number"
                  name="maxLeadsPerMonth"
                  placeholder="Nhập lead tối đa mỗi tháng"
                  label="Lead tối đa mỗi tháng"
                  min={0}
                  classWapper="col-span-2"
                  formik={formik}
                />

                <InputField
                  type="number"
                  name="workloadThreshold"
                  placeholder="Nhập khối lượng công việc"
                  label="Khối lượng công việc (%)"
                  min={0}
                  classWapper="col-span-3"
                  formik={formik}
                />

                <InputField
                  type="number"
                  name="rotationIndex"
                  placeholder="Nhập vị trí phân bổ"
                  label="Vị trí phân bổ"
                  min={0}
                  classWapper="col-span-3"
                  formik={formik}
                />
              </div>
            </TitleWithDescription>

            <TitleWithDescription
              classNameTitle="text-base"
              title="Bộ lọc thành viên"
            >
              <div className="grid grid-cols-2 gap-5 mt-5">
                <SelectScrollDepartment
                  name="memberFilter.departments"
                  placeholder="Chọn phòng ban"
                  label="Phòng ban"
                  isMulti
                  formik={formik}
                />

                <SelectField
                  options={[]}
                  name="memberFilter.teams"
                  placeholder="Chọn team"
                  label="Team"
                  isMulti
                  formik={formik}
                />

                <SelectScrollRoles
                  name="memberFilter.roles"
                  placeholder="Chọn vai trò"
                  label="Vai trò"
                  formik={formik}
                />

                <SelectScrollCity
                  name="memberFilter.region"
                  placeholder="Chọn khu vực"
                  label="Khu vực"
                  formik={formik}
                />

                <InputField
                  type="number"
                  name="memberFilter.maxWorkload"
                  placeholder="Nhập khối lượng công việc"
                  label="Khối lượng công việc (%)"
                  min={0}
                  classWapper="col-span-2"
                  formik={formik}
                />

                <CheckboxField
                  name="memberFilter.isActive"
                  classNameWapper="col-span-2"
                  label="Lọc các thành viên hoạt động"
                  formik={formik}
                />
              </div>
            </TitleWithDescription>

            <TitleWithDescription
              classNameTitle="text-base"
              title="Điều kiện áp dụng"
            >
              <div className="grid grid-cols-2 gap-5 mt-5">
                <SelectScrollSourceLead
                  name="conditions.source"
                  placeholder="Chọn nguồn lead"
                  label="Nguồn lead"
                  formik={formik}
                />

                <SelectScrollCity
                  name="conditions.region"
                  placeholder="Chọn khu vực"
                  label="Khu vực"
                  formik={formik}
                />

                <InputField
                  name="conditions.leadScoreMin"
                  type="number"
                  placeholder="Nhập điểm lead tối thiểu"
                  label="Điểm lead tối thiểu"
                  formik={formik}
                />

                <InputField
                  name="conditions.leadScoreMax"
                  type="number"
                  placeholder="Nhập điểm lead tối đa"
                  label="Điểm lead tối đa"
                  formik={formik}
                />

                <SelectScrollStatusLead
                  name="conditions.statuses"
                  placeholder="Chọn trạng thái lead"
                  label="Trạng thái lead"
                  isMulti
                  formik={formik}
                />

                <SelectScrollPriorityLead
                  name="conditions.priorities"
                  placeholder="Chọn mức độ ưu tiên lead"
                  label="Mức độ ưu tiên"
                  isMulti
                  formik={formik}
                />

                <SelectScrollProduct
                  name="conditions.productsOfInterest"
                  placeholder="Chọn sản phẩm quan tâm"
                  label="Sản phẩm quan tâm"
                  isMulti
                  classWapper="col-span-2"
                  formik={formik}
                />

                <CheckboxField
                  name="conditions.onlyUnassigned"
                  classNameWapper="col-span-2"
                  label="Chỉ gán những lead chưa được phân công"
                  formik={formik}
                />
              </div>
            </TitleWithDescription>
          </form>
        </DialogBody>

        <DialogControl
          formId={formId}
          isLoading={isLoading || !formik?.isValid}
          handleClose={handleClose}
        />
      </DialogContent>
    </NonModalDialog>
  );
};

export default ModalAssignmentRule;
