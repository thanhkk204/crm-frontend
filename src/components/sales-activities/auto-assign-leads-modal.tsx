'use client';
import type { FC } from 'react';
import type { BatchAssignmentInput } from '@/generated/graphql';
import type { IModalDefaultProps } from '@/types/default';
import { useFormik } from 'formik';
import { AlertTriangle, Info } from 'lucide-react';
import { useId } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/shadcn-ui/button';
import {
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import { useExecuteBatchAssignmentMutation, useGetAllAssignmentRulesQuery } from '@/generated/graphql';
import CheckboxField from '../custom-fields/control-field/checkbox-field';
import { InputField } from '../custom-fields/text-field/input-field';
import TitleWithDescription from '../design/title-with-description';
import SelectScrollCity from '../selects-scroll/select-scoll-city';
import SelectScrollPriorityLead from '../selects-scroll/select-scoll-priority-lead';
import SelectScrollSourceLead from '../selects-scroll/select-scoll-source-lead';
import SelectScrollStatusLead from '../selects-scroll/select-scoll-status-lead';
import { Label } from '../shadcn-ui/label';

type AutoAssignLeadsModalProps = {

} & IModalDefaultProps;

const AutoAssignLeadsModal: FC<AutoAssignLeadsModalProps> = ({
  open,
  onClose,
}) => {
  const formId = useId();
  const { data: dataAllAssignmentRules } = useGetAllAssignmentRulesQuery({
    skip: !open,
    // variables: {
    //   isActive: true,
    // },
  });

  const [executeBatchAssignment] = useExecuteBatchAssignmentMutation();

  const getAssignmentRules = dataAllAssignmentRules?.getAssignmentRules ?? [];

  const formik = useFormik<BatchAssignmentInput>({
    initialValues: {
      ruleId: '',
      filters: {
        statuses: [],
        region: '',
        source: '',
        priorities: [],
        onlyUnassigned: false,
      },
      createFollowUpTasks: false,
      dryRun: false,
      overrideExisting: false,
      sendNotifications: false,
    },
    onSubmit: (values, { resetForm }) => {
      executeBatchAssignment({
        variables: {
          input: values,
        },
        onCompleted: () => {
          resetForm();
          onClose?.();
          toast.success('Phân lead tự động thành công');
        },
      });
    },
  });

  const handleClose = () => {
    // Logic for assigning leads
    onClose?.();
  };

  return (
    <NonModalDialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            Phân leads tự động
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <form id={formId} onSubmit={formik?.handleSubmit}>
            <div className="space-y-6">
              {/* Chiến lược phân công */}
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center">
                  <Info className="h-5 w-5 mr-2 text-blue-500" />
                  Chiến lược phân công
                </h3>

                {/* Gợi ý lựa chọn */}
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-4">
                  <div className="flex items-start">
                    <Info className="h-4 w-4 text-blue-500 mt-0.5 mr-2 flex-shrink-0" />
                    <div className="text-sm text-blue-700">
                      <p className="font-medium mb-1">Gợi ý lựa chọn:</p>
                      <ul className="space-y-1 text-xs">
                        <li>
                          •
                          <strong>Đội mới/cùng trình độ:</strong>
                          {' '}
                          Chọn "Phân bổ
                          đều"
                        </li>
                        <li>
                          •
                          <strong>Có chuyên gia từng lĩnh vực:</strong>
                          {' '}
                          Chọn "Dựa
                          trên kỹ năng"
                        </li>
                        <li>
                          •
                          <strong>Muốn khen thưởng người giỏi:</strong>
                          {' '}
                          Chọn "Dựa
                          trên hiệu suất"
                        </li>
                        <li>
                          •
                          <strong>Cần băng khôi lượng:</strong>
                          {' '}
                          Chọn "Dựa trên
                          công việc"
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {getAssignmentRules?.map((item) => {
                    const id = item?.id;
                    const isChecked = id === formik?.values?.ruleId;
                    return (
                      <Label
                        key={id}
                        htmlFor={id}
                        className="flex items-start p-3 border rounded-lg cursor-pointer hover:bg-gray-50 gap-2"
                      >
                        <InputField
                          type="radio"
                          name={id}
                          checked={isChecked}
                          onChange={() => formik.setFieldValue('ruleId', id)}
                          className="h-4 w-4 p-0 text-blue-600"
                        />
                        <TitleWithDescription
                          title={item?.name}
                          description={item?.description ?? ''}
                          classNameTitle="text-sm"
                        />
                      </Label>
                    );
                  })}
                </div>
              </div>

              {/* Bộ lọc leads */}
              <div>
                <h3 className="text-lg font-semibold mb-3">Bộ lọc leads</h3>

                {/* Cảnh báo lưu ý */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
                  <div className="flex items-start">
                    <AlertTriangle className="h-4 w-4 text-yellow-600 mt-0.5 mr-2 flex-shrink-0" />
                    <div className="text-sm text-yellow-700">
                      <p className="font-medium">Lưu ý khi sử dụng bộ lọc:</p>
                      <p className="text-xs mt-1">
                        Chỉ những leads thỏa mãn
                        {' '}
                        <strong>TẤT CẢ</strong>
                        {' '}
                        điều kiện
                        được chọn mới được phân công. Bỏ trống các trường không
                        cần lọc.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <SelectScrollStatusLead
                    name="filters.statuses"
                    label="Trạng thái"
                    placeholder="Chọn trạng thái"
                    formik={formik}
                    isMulti
                  />

                  <SelectScrollPriorityLead
                    name="filters.priorities"
                    label="Độ ưu tiên"
                    placeholder="Chọn độ ưu tiên"
                    formik={formik}
                    isMulti
                  />

                  <SelectScrollSourceLead
                    name="filters.source"
                    label="Nguồn"
                    placeholder="Chọn nguồn"
                    formik={formik}
                  />

                  <SelectScrollCity
                    name="filters.region"
                    label="Khu vực"
                    placeholder="Chọn khu vực"
                    formik={formik}
                  />
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-3">Quy tắc phân công</h3>

                <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4">
                  <div className="flex items-start">
                    <div className="bg-green-100 rounded-full p-1 mr-2 mt-0.5">
                      <span className="text-green-600 text-xs">✓</span>
                    </div>
                    <div className="text-sm text-green-700">
                      <p className="font-medium">Quy tắc được khuyến nghị:</p>
                      <p className="text-xs mt-1">
                        Nên bật "Chỉ phân leads chưa được phân công" và "Gửi thông
                        báo" để đảm bảo hoạt động hiệu quả.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <CheckboxField
                    name="filters.onlyUnassigned"
                    label="Chỉ phân leads chưa được phân công"
                    formik={formik}
                  />

                  <CheckboxField
                    name="overrideExisting"
                    formik={formik}
                    label=" Ghi đè phân công hiện tại"
                  />

                  <CheckboxField
                    name="sendNotifications"
                    formik={formik}
                    label="Gửi thông báo cho nhân viên được phân công"
                  />

                  <CheckboxField
                    name="createFollowUpTasks"
                    formik={formik}
                    label="Tự động tạo tác vụ follow-up"
                  />
                </div>
              </div>

              {/* <div>
              <h3 className="text-lg font-semibold mb-3">Xem trước kết quả</h3>
              <ul className="space-y-2 text-sm">
                <li className="flex justify-between">
                  <span>Tổng số leads:</span>
                  <span className="font-bold">
                    {totalLeads}
                    {' '}
                    leads
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>Leads chưa phân công:</span>
                  <span className="font-bold">
                    {unassignedLeads}
                    {' '}
                    leads
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>Nhân viên sales hoạt động:</span>
                  <span className="font-bold">
                    {activeSalesStaff}
                    {' '}
                    người
                  </span>
                </li>
                <li className="flex justify-between">
                  <span>Trung bình mỗi người:</span>
                  <span className="font-bold">
                    {avgLeadsPerPerson}
                    {' '}
                    leads
                  </span>
                </li>
              </ul>

              {unassignedLeads === 0 && (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-4">
                  <div className="flex items-center">
                    <AlertTriangle className="h-4 w-4 text-yellow-600 mr-2" />
                    <span className="text-sm text-yellow-700 font-medium">
                      Không có leads nào cần phân công!
                    </span>
                  </div>
                </div>
              )}
            </div> */}
            </div>
          </form>

        </DialogBody>
        <DialogFooter className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="outline" onClick={handleClose}>
            Hủy
          </Button>
          <Button
            type="submit"
            form={formId}
            className="bg-purple-600 hover:bg-purple-700"
          >
            Thực hiện phân công
          </Button>
        </DialogFooter>
      </DialogContent>
    </NonModalDialog>
  );
};

export default AutoAssignLeadsModal;
