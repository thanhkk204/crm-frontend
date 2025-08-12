'use client';

import type { SetWidgetAgentInput } from '@/generated/graphql';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import { SelectField } from '@/components/custom-fields/select-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import TextWithIcon from '@/components/design/text-with-icon';
import SelectScrollAgent from '@/components/selects-scroll/select-scroll-agent';
import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardHeader } from '@/components/shadcn-ui/card';
import { useGetWidgetAgentProvider } from '@/contexts/widget-agent-provider';
import { useSetWidgetAgentMutation } from '@/generated/graphql';
import { useFormik } from 'formik';
import { Save } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';
import { toFormikValidationSchema } from 'zod-formik-adapter';

// Validation schema with Zod
const chatbotConfigSchema = z.object({
  agentId: z.string({ required_error: 'Vui lòng chọn agent' }),
  isEnabled: z.boolean(),
  position: z.string({
    required_error: 'Vui lòng chọn vị trí hiển thị',
  }),
  size: z.string({
    required_error: 'Vui lòng chọn kích thước',
  }),
  theme: z.string({
    required_error: 'Vui lòng chọn theme',
  }),
  autoOpen: z.boolean(),
  greeting: z.string({ required_error: 'Lời chào là bắt buộc' }),
});

// Options for select fields
const positionOptions = [
  { value: 'BOTTOM_RIGHT', label: 'Góc dưới phải' },
  { value: 'BOTTOM_LEFT', label: 'Góc dưới trái' },
  { value: 'TOP_RIGHT', label: 'Góc trên phải' },
  { value: 'TOP_LEFT', label: 'Góc trên trái' },
];

const sizeOptions = [
  { value: 'small', label: 'Nhỏ' },
  { value: 'medium', label: 'Trung bình' },
  { value: 'large', label: 'Lớn' },
];

const themeOptions = [
  { value: 'auto', label: 'Tự động' },
  { value: 'light', label: 'Sáng' },
  { value: 'dark', label: 'Tối' },
];

const ChatbotAsSidebar = () => {
  const { widgetAgent } = useGetWidgetAgentProvider();
  const router = useRouter();
  const [setWidgetAgent, { loading: isLoading }] = useSetWidgetAgentMutation();

  const formik = useFormik<SetWidgetAgentInput>({
    initialValues: {
      agentId: '',
      isEnabled: true,
      position: 'BOTTOM_RIGHT',
      size: 'medium',
      theme: '',
      autoOpen: false,
      greeting: '',
    },
    validationSchema: toFormikValidationSchema(chatbotConfigSchema),
    onSubmit: async (values) => {
      setWidgetAgent({
        variables: {
          input: values,
        },
        onCompleted: () => {
          toast.success('Cập nhật cài đặt chatbot thành công');
          router.refresh();
        },
      });
    },
  });

  useEffect(() => {
    if (widgetAgent) {
      formik.setValues({
        agentId: widgetAgent?.id ?? '',
        isEnabled: true,
        autoOpen: widgetAgent?.widgetAutoOpen ?? false,
        greeting: widgetAgent?.widgetGreeting ?? '',
        position: widgetAgent?.widgetPosition ?? 'BOTTOM_RIGHT',
        size: widgetAgent?.widgetSize ?? 'medium',
        theme: widgetAgent?.widgetTheme ?? 'auto',
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [widgetAgent]);

  return (
    <Card className="col-span-2">
      <CardHeader>
        <TextWithIcon
          icon="Bot"
          title="Cài đặt Chatbot"
          classNameTitle="text-base"
          description=" Cấu hình chatbot AI để hỗ trợ khách hàng trên website"
        />
      </CardHeader>

      <CardContent>
        <form onSubmit={formik.handleSubmit} className="space-y-6">
          <SelectScrollAgent
            name="agentId"
            placeholder="Chọn agent"
            formik={formik}
            required
            label="Agent"
          />

          <SwitchField
            label="Kích hoạt Chatbot"
            name="isEnabled"
            formik={formik}
            position="right"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SelectField
              label="Vị trí hiển thị"
              name="position"
              placeholder="Chọn vị trí"
              options={positionOptions}
              formik={formik}
              required
            />

            <SelectField
              label="Kích thước"
              name="size"
              placeholder="Chọn kích thước"
              options={sizeOptions}
              formik={formik}
              required
            />
          </div>

          <SelectField
            label="Theme"
            name="theme"
            placeholder="Chọn theme"
            options={themeOptions}
            formik={formik}
            required
          />

          <SwitchField
            label="Tự động mở khi load trang"
            name="autoOpen"
            formik={formik}
            position="right"
          />

          <TextAreaField
            label="Lời chào"
            name="greeting"
            placeholder="Nhập lời chào cho khách hàng"
            formik={formik}
            required
            rows={3}
          />

          {/* Submit Button */}
          <div className="flex justify-end space-x-3 pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={() => formik.resetForm()}
            >
              Đặt lại
            </Button>
            <Button
              type="submit"
              disabled={isLoading || !formik.isValid}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Save className="h-4 w-4 mr-2" />
              {isLoading ? 'Đang lưu...' : 'Lưu cài đặt'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ChatbotAsSidebar;
