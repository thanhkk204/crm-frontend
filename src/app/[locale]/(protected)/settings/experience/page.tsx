'use client';
import { useCallback } from 'react';
import { SelectScrollDateFormat } from '@/components/selects-scroll/select-scroll-date-format';
import { SelectScrollLanguage } from '@/components/selects-scroll/select-scroll-language';
import { SelectScrollTimeFormat } from '@/components/selects-scroll/select-scroll-time-format';
import { SelectScrollTimezone } from '@/components/selects-scroll/select-scroll-timezone';
import Appearance from '@/components/settings/appearance/appearance';
import HeadingForm from '@/components/ui/heading-form';
import { themeAppearance } from '@/configs/appearance';
import { useAuth } from '@/contexts/auth-provider';
import { useMutationMember } from '@/services/client/member/use-mutation-member';

const PageExperience = () => {
  const { workspaceMember } = useAuth();
  const { handleUpdateMember } = useMutationMember();

  const handleMember = useCallback(
    async (name: string, value?: string) => {
      await handleUpdateMember(workspaceMember?.id, { [name]: value });
    },
    [workspaceMember?.id, handleUpdateMember],
  );

  return (
    <>
      <HeadingForm title="Appearance" classNameContent="flex gap-5">
        {themeAppearance?.map((item) => {
          return (
            <Appearance
              key={item?.value}
              color={item?.value?.toLocaleLowerCase() as any}
              isChecked={item?.value === workspaceMember?.colorScheme}
              text={item?.text}
              onClick={() => handleMember('colorScheme', item?.value)}
            />
          );
        })}
      </HeadingForm>

      <HeadingForm
        title="Date and time"
        description="Configure how dates are displayed across the app"
        classNameContent="grid grid-cols-1 gap-5"
      >
        <SelectScrollTimezone
          selected={workspaceMember?.timeZone ?? ''}
          onChangeSelected={selected =>
            handleMember('timeZone', selected as string)}
        />

        <SelectScrollDateFormat
          timeZone={workspaceMember?.timeZone ?? ''}
          selected={workspaceMember?.dateFormat ?? ''}
          onChangeSelected={selected =>
            handleMember('dateFormat', selected as string)}
        />

        <SelectScrollTimeFormat
          timeZone={workspaceMember?.timeZone ?? ''}
          selected={workspaceMember?.timeFormat ?? ''}
          onChangeSelected={selected =>
            handleMember('timeFormat', selected as string)}
        />
      </HeadingForm>

      <HeadingForm
        title="Language"
        description="Select your preferred language"
      >
        <SelectScrollLanguage
          selected={workspaceMember?.locale ?? ''}
          onChangeSelected={selected =>
            handleMember('locale', selected as string)}
        />
      </HeadingForm>
    </>
  );
};

export default PageExperience;
