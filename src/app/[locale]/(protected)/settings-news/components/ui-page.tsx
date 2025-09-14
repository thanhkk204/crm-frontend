'use client';
import { IconPlus } from '@tabler/icons-react';
import { useFormik } from 'formik';
import { useEffect } from 'react';
import UserCard from '@/components/core-ui/user-card';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import ImageUploadField from '@/components/custom-fields/image-upload-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import WapperField from '@/components/custom-fields/wapper-field';
import ProgressBar from '@/components/design/progress-bar';
import TextDescription from '@/components/design/text-description';
import TitleWithDescription from '@/components/design/title-with-description';
import { SelectScrollCurrency } from '@/components/selects-scroll/select-scroll-currency';
import { SelectScrollDateFormat } from '@/components/selects-scroll/select-scroll-date-format';
import { SelectScrollLanguage } from '@/components/selects-scroll/select-scroll-language';
import { SelectScrollTimezone } from '@/components/selects-scroll/select-scroll-timezone';
import Appearance from '@/components/settings/appearance/appearance';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { Card } from '@/components/shadcn-ui/card';
import { themeAppearance } from '@/configs/appearance';
import { SOURCE_LOCALE } from '@/constants/source-locale';
import { useAuth } from '@/contexts/auth-provider';
import { useUpdateWorkspaceMutation } from '@/generated/graphql';
import { useMutationMember } from '@/services/client/member/use-mutation-member';
import { useUploadWorkspace } from '@/services/client/workspace/use-upload-workspace';
import { DateFormat, TimeFormat } from '@/types/localization';
import { detectDateFormat } from '@/utils/date/detect-date-format';
import { detectTimeFormat } from '@/utils/date/detect-time-format';
import { detectTimeZone } from '@/utils/date/detect-timezone';
import { getDateFormatFromWorkspaceDateFormat } from '@/utils/date/get-date-format-from-workspace-date-format';
import { getTimeFormatFromWorkspaceTimeFormat } from '@/utils/date/get-time-format-from-workspace-time-format';
import { getWorkspaceDateFormatFromDateFormat } from '@/utils/date/get-workspace-date-format-from-date-format';
import { isDefined } from '@/utils/isDefined';

const mainColors = [
  'bg-blue-500',
  'bg-green-400',
  'bg-purple-400',
  'bg-yellow-400',
  'bg-pink-400',
  'bg-indigo-400',
  'bg-red-400',
  'bg-teal-400',
];

const UiPage = () => {
  const { workspaceMember, currentWorkspace } = useAuth();
  const { handleUpdateMember, loading: isLoadingMember } = useMutationMember();
  const [updateWorkspace, { loading: isLoadingWorkspace }]
    = useUpdateWorkspaceMutation();
  const { handleUploadPicture, loading } = useUploadWorkspace();
  const isLoading = isLoadingMember || isLoadingWorkspace;

  const formik = useFormik({
    initialValues: {
      colorScheme: '',
      locale: '',
      timeZone: '',
      dateFormat: '',
      timeFormat: '',
      displayName: '',
    },
    onSubmit: ({ displayName, dateFormat, timeFormat, ...payload }) => {
      const newDateFormat = dateFormat
        ? getWorkspaceDateFormatFromDateFormat(dateFormat as DateFormat)
        : dateFormat;
      handleUpdateMember(workspaceMember?.id, {
        ...(payload as any),
        dateFormat: newDateFormat,
      });
      updateWorkspace({ variables: { input: { displayName } } });
    },
  });

  useEffect(() => {
    if (workspaceMember) {
      formik.setValues({
        colorScheme: workspaceMember?.colorScheme ?? 'System',
        locale: workspaceMember?.locale ?? SOURCE_LOCALE,
        displayName: currentWorkspace?.displayName ?? '',
        timeZone:
          workspaceMember.timeZone && workspaceMember.timeZone !== 'system'
            ? workspaceMember.timeZone
            : detectTimeZone(),
        dateFormat: isDefined(workspaceMember.dateFormat)
          ? getDateFormatFromWorkspaceDateFormat(workspaceMember.dateFormat)
          : DateFormat[detectDateFormat()],
        timeFormat: isDefined(workspaceMember.timeFormat)
          ? getTimeFormatFromWorkspaceTimeFormat(workspaceMember.timeFormat)
          : TimeFormat[detectTimeFormat()],
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [workspaceMember]);

  return (
    <form onSubmit={formik.handleSubmit}>
      <div className="space-y-5">
        <TitleWithDescription
          title="Giao diện & Ngôn ngữ"
          description="Tùy chỉnh giao diện và cài đặt ngôn ngữ hệ thống"
          className="flex items-center justify-between gap-5"
          classNameTitle="text-xl"
        >
          <div className="flex items-center gap-5">
            <Button type="submit" disabled={isLoading}>
              <IconPlus size={16} />
              Lưu cài đặt
            </Button>
          </div>
        </TitleWithDescription>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Giao diện */}
          <Card className="p-6 flex flex-col gap-4">
            <TitleWithDescription
              classNameTitle="text-base"
              title="Giao diện"
              description="Tùy chỉnh giao diện hệ thống"
            />
            {/* Chủ đề */}
            <WapperField label="Chủ đề">
              <div className="flex items-center gap-4">
                {themeAppearance?.map((item) => {
                  const isActive = item?.value === formik?.values?.colorScheme;
                  return (
                    <Appearance
                      key={item?.value}
                      color={item?.value?.toLocaleLowerCase() as any}
                      text={item?.text}
                      isChecked={isActive}
                      onClick={() =>
                        formik?.setFieldValue('colorScheme', item?.value)}
                    />
                  );
                })}
              </div>
            </WapperField>

            <WapperField label="Màu chính">
              <div className="flex gap-3 flex-wrap">
                {mainColors.map((color, idx) => {
                  const key = `key-${idx}`;
                  return (
                    <Badge
                      key={key}
                      className={`w-10 h-10 rounded-lg cursor-pointer ${color} hover:${color}`}
                    />
                  );
                })}
              </div>
            </WapperField>

            <WapperField label="Logo công ty">
              <ImageUploadField
                disabled={loading}
                changeFile={async ({ fileList }) =>
                  handleUploadPicture(fileList?.[0]?.originFileObj)}
                thumbnailUrl={currentWorkspace?.logo ?? ''}
              />
            </WapperField>

            <InputField
              label="Tên công ty"
              placeholder="Tên công ty"
              name="displayName"
              formik={formik}
            />

            <InputField
              label="Tên hệ thống"
              placeholder="CRM System"
              onChange={() => {}}
            />
          </Card>

          {/* Ngôn ngữ & Địa phương */}
          <Card className="p-6 flex flex-col gap-4">
            <TitleWithDescription
              classNameTitle="text-base"
              title="Ngôn ngữ & địa phương"
              description="Cài đặt ngôn ngữ và định dạng"
            />
            <SelectScrollLanguage
              name="locale"
              label="Ngôn ngữ chính"
              placeholder="Chọn ngôn ngữ"
              formik={formik}
            />
            <SelectScrollTimezone
              label="Múi giờ"
              placeholder="Chọn múi giờ"
              formik={formik}
            />
            <SelectScrollDateFormat
              label="Định dạng ngày"
              placeholder="Chọn định dạng ngày"
              formik={formik}
              timeZone={workspaceMember?.timeZone ?? ''}
            />

            <SelectField
              options={[
                {
                  value: '1,000.00',
                  label: '1,000.00',
                },
              ]}
              label="Định dạng số"
              placeholder="Chọn định dạng số"
            />

            <SelectScrollCurrency
              label="Đơn vị tiền tệ"
              placeholder="Chọn đơn vị tiền tệ"
            />
          </Card>
        </div>

        <Card className="p-6 mb-5">
          <TitleWithDescription
            classNameTitle="text-base"
            title="Quản lý ngôn ngữ"
            description="Quản lý các ngôn ngữ được hỗ trợ trong hệ thống"
          />
          <div className="flex flex-col gap-3 mt-4">
            {/* Language Card */}
            {[
              {
                code: 'VN',
                name: 'Tiếng Việt',
                desc: 'Vietnamese',
                percent: 100,
                active: true,
              },
              {
                code: 'US',
                name: 'English',
                desc: 'English',
                percent: 95,
                active: true,
              },
              {
                code: 'CN',
                name: '中文',
                desc: 'Chinese',
                percent: 60,
                active: false,
              },
            ].map(lang => (
              <Card
                key={lang.code}
                className="flex items-center justify-between px-4 py-3"
              >
                <UserCard
                  rounded="sm"
                  title={lang.name}
                  description={lang.desc}
                  classNameIcon="shadow-md"
                  textIcon={lang.code}
                />
                <div className="flex items-center gap-3 min-w-[200px]">
                  <div className="flex flex-col items-end">
                    <TextDescription className="text-xs">
                      {lang.percent}
                      %
                    </TextDescription>

                    <ProgressBar
                      value={lang.percent}
                      color="blue"
                      disabled={!lang.active}
                      className="w-24"
                    />
                  </div>
                  <Badge
                    className="min-w-20 justify-center"
                    variant={lang.active ? 'default' : 'secondary'}
                  >
                    {lang.active ? 'Đang dùng' : 'Tắt'}
                  </Badge>
                  <SwitchField checked={lang.active} />
                </div>
              </Card>
            ))}
            <Button variant="outline" className="mt-2 w-fit gap-1">
              <IconPlus size={20} />
              Thêm ngôn ngữ mới
            </Button>
          </div>
        </Card>

        <Card className="p-6">
          <TitleWithDescription
            classNameTitle="text-base"
            title="Cài đặt nâng cao"
            description="Các tuỳ chọn giao diện nâng cao"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <div className="flex flex-col gap-4">
              <SwitchField
                label="Thu gọn thanh bên mặc định"
                position="left"
                classWapper="justify-between w-full"
              />

              <SwitchField
                label="Tự động lưu"
                position="left"
                classWapper="justify-between w-full"
              />

              <SwitchField
                label="Cho phép người dùng tuỳ chỉnh"
                position="left"
                classWapper="justify-between w-full"
              />
            </div>
            <div className="flex flex-col gap-4">
              <SelectField
                options={[]}
                label="Số dòng trên mỗi trang"
                placeholder="Chọn số dòng"
              />
            </div>

            <div className="col-span-2 space-y-2">
              <TextAreaField
                label="CSS tuỳ chỉnh"
                placeholder="/* Nhập CSS tuỳ chỉnh của bạn */"
                onChange={() => {}}
              />
              <TextDescription className="text-xs">
                Lưu ý: CSS tuỳ chỉnh có thể ảnh hưởng đến giao diện hệ thống
              </TextDescription>
            </div>
          </div>
        </Card>
      </div>
    </form>
  );
};

export default UiPage;
