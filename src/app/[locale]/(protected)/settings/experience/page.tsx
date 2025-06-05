'use client';
import { SelectField } from '@/components/custom-fields/select-field';
import Appearance from '@/components/settings/appearance/appearance';
import HeadingForm from '@/components/ui/heading-form';
import { useAuth } from '@/contexts/auth-provider';
import { WorkspaceMemberDateFormatEnum } from '@/generated/graphql';
import { useUpdateOneRecordMutation } from '@/hooks/object-record/use-update-one-record-mutation';
import { CoreObjectNameSingular } from '@/types/graphql';
import { DateFormat } from '@/types/localization';
import { detectDateFormat } from '@/utils/detect-date-format';
import { detectTimeZone } from '@/utils/detect-timezone';
import { useMutation } from '@apollo/client';
import { formatInTimeZone } from 'date-fns-tz';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

const themeAppearance = [
  {
    value: 'Light',
    text: 'Light',
  },

  {
    value: 'Dark',
    text: 'Dark',
  },

  {
    value: 'System',
    text: 'System settings',
  },
];

const PageExperience = () => {
  const router = useRouter();
  const { workspaceMember } = useAuth();
  const { updateOneRecordMutation } = useUpdateOneRecordMutation({
    objectNameSingular: CoreObjectNameSingular.WorkspaceMember,
  });
  const [mutateUpdateRecord, { loading }] = useMutation(updateOneRecordMutation);
  const systemTimeZone = detectTimeZone();
  const timeZone = workspaceMember?.timeZone ?? '';
  const dateFormat
    = workspaceMember?.dateFormat === WorkspaceMemberDateFormatEnum.SYSTEM
      ? DateFormat.SYSTEM
      : workspaceMember?.dateFormat;

  const usedTimeZone = timeZone === 'system' ? systemTimeZone : timeZone;

  const systemDateFormat = DateFormat[detectDateFormat()];

  const systemDateFormatLabel = formatInTimeZone(
    Date.now(),
    usedTimeZone,
    systemDateFormat,
  );

  const handleChangeTheme = useCallback(async (theme?: string) => {
    if (loading) {
      return;
    }
    await mutateUpdateRecord({
      variables: {
        idToUpdate: workspaceMember?.id,
        input: {
          colorScheme: theme,
        },
      },
    });

    router.refresh();
  }, [workspaceMember?.id, mutateUpdateRecord, loading, router]);

  return (
    <>
      <HeadingForm title="Appearance" classNameContent="flex gap-5">
        {themeAppearance?.map((item) => {
          return <Appearance key={item?.value} color={item?.value?.toLocaleLowerCase() as any} isChecked={item?.value === workspaceMember?.colorScheme} text={item?.text} onClick={() => handleChangeTheme(item?.value)} />;
        })}
      </HeadingForm>

      <HeadingForm title="Date and time" description="Configure how dates are displayed across the app" classNameContent="grid grid-cols-1 gap-5">

        <SelectField
          options={[]}
          label="Time zone"
        />

        <SelectField
          selected={dateFormat as any}
          options={[
            {
              label: `System settings - ${systemDateFormatLabel}`,
              value: DateFormat.SYSTEM,
            },
            {
              label: `${formatInTimeZone(
                Date.now(),
                usedTimeZone,
                DateFormat.MONTH_FIRST,
              )}`,
              value: DateFormat.MONTH_FIRST,
            },
            {
              label: `${formatInTimeZone(
                Date.now(),
                usedTimeZone,
                DateFormat.DAY_FIRST,
              )}`,
              value: DateFormat.DAY_FIRST,
            },
            {
              label: `${formatInTimeZone(
                Date.now(),
                usedTimeZone,
                DateFormat.YEAR_FIRST,
              )}`,
              value: DateFormat.YEAR_FIRST,
            },
          ]}
          label="Date format"
        />

        <SelectField
          options={[]}
          label="Time format"
        />
      </HeadingForm>

      <HeadingForm title="Language" description="Select your preferred language">
        <SelectField
          options={[]}
        />
      </HeadingForm>
    </>
  );
};

export default PageExperience;
