import type { FieldEmailsValue } from '@/types/fieldDataTypes';
import { RoundedLink } from '@/components/ui/rounded-link';
import { isDefined } from '@/utils/isDefined';
import { useMemo } from 'react';

type EmailsDisplayProps = {
  value?: FieldEmailsValue;
  isFocused?: boolean;
};

export const EmailsDisplay = ({ value, isFocused }: EmailsDisplayProps) => {
  const emails = useMemo(
    () =>
      [
        value?.primaryEmail ? value.primaryEmail : null,
        ...(value?.additionalEmails ?? []),
      ].filter(isDefined),
    [value?.primaryEmail, value?.additionalEmails],
  );

  return isFocused
    ? (
        <></>
        // <ExpandableList isChipCountDisplayed>
        //   {emails.map((email, index) => {
        //     const key = `${email}-${index}`;
        //     return (
        //       <RoundedLink key={key} label={email} href={`mailto:${email}`} />
        //     );
        //   })}
        // </ExpandableList>
      )
    : (
        <div className="flex items-center gap-3 justify-start max-w-full overflow-hidden w-full">
          {emails.map((email, index) => {
            const key = `${email}-${index}`;
            return (
              <RoundedLink key={key} label={email} href={`mailto:${email}`} />
            );
          })}
        </div>
      );
};
