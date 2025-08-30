'use client';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import SelectorDefaultBox from '@/components/settings/default/selector-default-box';
import HeadingForm from '@/components/ui/heading-form';
import { SelectorListWrapper } from '@/components/ui/selector';
import { autoCreationOptions, listVisibility } from '@/configs/accounts';
import { useFindManyMessageChannel } from '@/services/client/accounts/use-find-many-message-channel';
import { useUpdateMessageChannels } from '@/services/client/accounts/use-update-message-channels';
import { IconBriefcase, IconUserPin, IconUsers } from '@tabler/icons-react';
import { Fragment } from 'react';

const Emails = () => {
  const { data } = useFindManyMessageChannel();
  const {
    handleVisibilityChange,
    handleContactAutoCreationChange,
    handleIsGroupEmailExcludedToggle,
    handleIsNonProfessionalEmailExcludedToggle,
  } = useUpdateMessageChannels();
  return (
    <>
      {data?.messageChannels?.edges?.map((calendar) => {
        const currentCalendar = calendar?.node;

        return (
          <Fragment key={currentCalendar?.id}>
            <HeadingForm
              title="Visibility"
              description="Define what will be visible to other users in your workspace"
            >
              <SelectorListWrapper>
                {listVisibility?.map((item) => {
                  const isChecked = item?.value === currentCalendar?.visibility;
                  return (
                    <SelectorDefaultBox
                      selectorWrapperProps={{
                        className: 'cursor-pointer',
                        onClick: () =>
                          handleVisibilityChange(
                            currentCalendar?.id,
                            item?.value,
                          ),
                      }}
                      key={item?.value}
                      title={item?.title}
                      description={item?.description}
                      icon={
                        <IconUserPin size={16} className="text-slate-gray" />
                      }
                    >
                      <SwitchField
                        onChange={() =>
                          handleVisibilityChange(
                            currentCalendar?.id,
                            item?.value,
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
              <SelectorListWrapper>
                {autoCreationOptions?.map((item) => {
                  const isChecked
                    = item?.value === currentCalendar?.contactAutoCreationPolicy;
                  return (
                    <SelectorDefaultBox
                      selectorWrapperProps={{
                        className: 'cursor-pointer',
                        onClick: () =>
                          handleContactAutoCreationChange(
                            currentCalendar?.id,
                            item?.value,
                          ),
                      }}
                      key={item?.value}
                      title={item?.title}
                      description={item?.description}
                      icon={
                        <IconUserPin size={16} className="text-slate-gray" />
                      }
                    >
                      <SwitchField
                        onChange={() =>
                          handleContactAutoCreationChange(
                            currentCalendar?.id,
                            item?.value,
                          )}
                        checked={isChecked}
                        classWapper="ml-auto"
                      />
                    </SelectorDefaultBox>
                  );
                })}
              </SelectorListWrapper>

              <SelectorListWrapper>
                <SelectorDefaultBox
                  selectorWrapperProps={{
                    className: 'cursor-pointer',
                    onClick: () =>
                      handleIsNonProfessionalEmailExcludedToggle(
                        currentCalendar?.id,
                        !currentCalendar?.excludeNonProfessionalEmails,
                      ),
                  }}
                  title="Exclude non-professional emails"
                  description="Don’t create contacts from/to Gmail, Outlook emails"
                  icon={(
                    <IconBriefcase
                      className="-rotate-[4deg] text-slate-gray"
                      size={16}
                    />
                  )}
                >
                  <SwitchField
                    onChange={() =>
                      handleIsNonProfessionalEmailExcludedToggle(
                        currentCalendar?.id,
                        !currentCalendar?.excludeNonProfessionalEmails,
                      )}
                    checked={currentCalendar?.excludeNonProfessionalEmails}
                    classWapper="ml-auto"
                  />
                </SelectorDefaultBox>
                <SelectorDefaultBox
                  selectorWrapperProps={{
                    className: 'cursor-pointer',
                    onClick: () =>
                      handleIsGroupEmailExcludedToggle(
                        currentCalendar?.id,
                        !currentCalendar?.excludeGroupEmails,
                      ),
                  }}
                  title="Exclude group emails"
                  description="Don’t sync emails from team@ support@ noreply@..."
                  icon={<IconUsers size={16} className="text-slate-gray" />}
                >
                  <SwitchField
                    onChange={() =>
                      handleIsGroupEmailExcludedToggle(
                        currentCalendar?.id,
                        !currentCalendar?.excludeGroupEmails,
                      )}
                    checked={currentCalendar?.excludeGroupEmails}
                    classWapper="ml-auto"
                  />
                </SelectorDefaultBox>
              </SelectorListWrapper>
            </HeadingForm>
          </Fragment>
        );
      })}
    </>
  );
};

export default Emails;
