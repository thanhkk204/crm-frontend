'use client';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import SelectorDefaultBox from '@/components/settings/default/selector-default-box';
import HeadingForm from '@/components/ui/heading-form';
import { SelectorListWrapper } from '@/components/ui/selector';
import { eventSettingsVisibilityOptions } from '@/configs/accounts';
import { useFindManyCalendarsChannel } from '@/services/client/accounts/use-find-many-calendars-channel';
import { useUpdateCalendarChannels } from '@/services/client/accounts/use-update-calendar-channels';
import { IconUserPin } from '@tabler/icons-react';
import { Fragment } from 'react';

const Calendars = () => {
  const { data } = useFindManyCalendarsChannel();
  const { handleContactAutoCreationToggle, handleVisibilityChange }
    = useUpdateCalendarChannels();
  return (
    <>
      {data?.calendarChannels?.edges?.map((item) => {
        const currentCalendar = item?.node;
        return (
          <Fragment key={currentCalendar?.id}>
            <HeadingForm
              title="Visibility"
              description="Define what will be visible to other users in your workspace"
            >
              <SelectorListWrapper>
                {eventSettingsVisibilityOptions?.map((visibility) => {
                  const isChecked
                    = visibility?.value === currentCalendar?.visibility;
                  return (
                    <SelectorDefaultBox
                      key={visibility?.value}
                      icon={
                        <IconUserPin size={16} color="rgb(153, 153, 153)" />
                      }
                      title={visibility?.title}
                      description={visibility?.description}
                      selectorWrapperProps={{
                        className: 'cursor-pointer',
                        onClick: () =>
                          handleVisibilityChange(
                            currentCalendar?.id,
                            visibility?.value,
                          ),
                      }}
                    >
                      <SwitchField
                        onChange={() =>
                          handleVisibilityChange(
                            currentCalendar?.id,
                            visibility?.value,
                          )}
                        checked={isChecked}
                        classWapper="ml-auto"
                      />
                    </SelectorDefaultBox>
                  );
                })}
              </SelectorListWrapper>
            </HeadingForm>

            <HeadingForm
              title="Contact auto-creation"
              description="Automatically create People records when receiving or sending emails"
              classNameContent="space-y-5"
            >
              <SelectorDefaultBox
                selectorWrapperProps={{
                  className: 'cursor-pointer',
                  onClick: () =>
                    handleContactAutoCreationToggle(
                      currentCalendar?.id,
                      !currentCalendar?.isContactAutoCreationEnabled,
                    ),
                }}
                icon={<IconUserPin size={16} color="rgb(153, 153, 153)" />}
                title="Auto-creation"
                description="Automatically create contacts for people."
              >
                <SwitchField
                  onChange={() =>
                    handleContactAutoCreationToggle(
                      currentCalendar?.id,
                      !currentCalendar?.isContactAutoCreationEnabled,
                    )}
                  checked={currentCalendar?.isContactAutoCreationEnabled}
                  classWapper="ml-auto"
                />
              </SelectorDefaultBox>
            </HeadingForm>
          </Fragment>
        );
      })}
    </>
  );
};

export default Calendars;
