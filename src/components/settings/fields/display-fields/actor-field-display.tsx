import type { FC } from 'react';
import type { IFieldDisplay } from '@/types/fields';
import { useActorFieldDisplay } from '@/hooks/fields/use-actor-field-display';
import { useIsFieldEmpty } from '@/hooks/fields/use-is-field-empty';
import { isDefined } from '@/utils/isDefined';
import { ActorDisplay } from '../display/actor-display';

export const ActorFieldDisplay: FC<IFieldDisplay> = ({ fieldDefinition }) => {
  const actorFieldDisplay = useActorFieldDisplay({ fieldDefinition });
  const displayActorField = !useIsFieldEmpty({ fieldDefinition });
  if (!isDefined(actorFieldDisplay)) {
    return null;
  }
  const { fieldValue, name, avatarUrl } = actorFieldDisplay;
  return displayActorField
    ? (
        <ActorDisplay
          name={name}
          source={fieldValue.source}
          avatarUrl={avatarUrl}
          workspaceMemberId={fieldValue.workspaceMemberId}
          context={fieldValue.context}
        />
      )
    : null;
};
