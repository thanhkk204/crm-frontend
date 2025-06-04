import SwitchField from '@/components/custom-fields/control-field/switch-field';
import HeadingForm from '@/components/ui/heading-form';
import { SelectorDescription, SelectorTitle, SelectorWrapper } from '@/components/ui/selector';
import Image from 'next/image';

const LabPage = () => {
  return (
    <HeadingForm title="Lab">
      <SelectorWrapper className="p-0 overflow-hidden max-w-[512px]" resetFlex>
        <div className="h-32 w-full flex border-b overflow-hidden">
          <Image className="object-cover h-32 w-full flex overflow-hidden" src="https://twenty.com/images/lab/is-workflow-enabled.png" alt="workflow" width={1280} height={720} />
        </div>
        <div className="p-4 flex items-start gap-4">
          <div className="flex-1">
            <SelectorTitle>Workflows</SelectorTitle>
            <SelectorDescription>Create custom workflows to automate your work.</SelectorDescription>
          </div>

          <SwitchField />
        </div>
      </SelectorWrapper>
    </HeadingForm>
  );
};

export default LabPage;
