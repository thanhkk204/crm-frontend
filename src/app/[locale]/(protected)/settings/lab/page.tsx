/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
'use client';
import type { FeatureFlagKey } from '@/generated/graphql';
import Image from 'next/image';
import SwitchField from '@/components/custom-fields/control-field/switch-field';
import HeadingForm from '@/components/ui/heading-form';
import {
  SelectorDescription,
  SelectorTitle,
  SelectorWrapper,
} from '@/components/ui/selector';
import { useLabPublicFeatureFlags } from '@/hooks/lab/use-lab-public-feature-flags';

const LabPage = () => {
  const { labPublicFeatureFlags, handleLabPublicFeatureFlagUpdate }
    = useLabPublicFeatureFlags();

  const handleToggle = async (key: FeatureFlagKey, value: boolean) => {
    await handleLabPublicFeatureFlagUpdate(key, value);
  };

  return (
    <HeadingForm title="Lab">
      {[...labPublicFeatureFlags]
        .sort((a, b) => {
          // Sort flags with images first
          if (a.metadata.imagePath !== '' && b.metadata.imagePath === '') {
            return -1;
          }
          if (a.metadata.imagePath === '' && b.metadata.imagePath !== '') {
            return 1;
          }
          return 0;
        })
        .map(flag => (
          <SelectorWrapper
            className="p-0 overflow-hidden max-w-[512px]"
            resetFlex
            key={flag.key}
          >
            {flag?.metadata?.imagePath && (
              <div className="h-32 w-full flex border-b overflow-hidden">
                <Image
                  className="object-cover h-32 w-full flex overflow-hidden"
                  src={flag.metadata.imagePath}
                  alt={flag?.metadata?.label}
                  width={1280}
                  height={720}
                />
              </div>
            )}

            <div
              className="p-4 flex items-start gap-4 cursor-pointer"
              onClick={() =>
                handleToggle(
                  flag.key as unknown as FeatureFlagKey,
                  !flag?.value,
                )}
            >
              <div className="flex-1">
                <SelectorTitle>{flag?.metadata?.label}</SelectorTitle>
                <SelectorDescription>
                  {flag?.metadata?.description}
                </SelectorDescription>
              </div>

              <SwitchField checked={flag?.value} />
            </div>
          </SelectorWrapper>
        ))}
    </HeadingForm>
  );
};

export default LabPage;
