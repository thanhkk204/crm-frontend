import type { IFieldDisplay } from '@/types/fields';
import type { FC } from 'react';
import { useActorFieldDisplay } from '@/hooks/fields/use-actor-field-display';

export const ActorFieldDisplay: FC<IFieldDisplay> = () => {
  const actorFieldDisplay = useActorFieldDisplay({});

  console.warn('🚀 ~ actorFieldDisplay:', actorFieldDisplay);
  // const displayActorField = !useIsFieldEmpty();
  // if (!isDefined(actorFieldDisplay)) {
  //   return null;
  // }
  return <></>;

  // const { fieldValue, name, avatarUrl } = actorFieldDisplay;

  // return displayActorField
  //   ? (
  //       <ActorDisplay
  //         name={name}
  //         source={fieldValue.source}
  //         avatarUrl={avatarUrl}
  //         workspaceMemberId={fieldValue.workspaceMemberId}
  //         context={fieldValue.context}
  //       />
  //     )
  //   : null;
};
