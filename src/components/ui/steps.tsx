'use client';

import { cn } from '@/utils/cn';
import React, { Fragment } from 'react';
import { CheckboxIcon } from '../shadcn-ui/checkbox';

type StepProps = {
  number: number;
  title: string;
  isActive?: boolean;
  isCompleted?: boolean;
};

const Step: React.FC<StepProps> = ({
  number,
  title,
  isActive,
  isCompleted,
}) => {
  return (
    <div className="flex items-center">
      <div className="flex items-center gap-2">
        <div
          className={cn(
            'flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium flex-shrink-0 relative',
            isCompleted && 'bg-blue-600 text-white',
            isActive && !isCompleted && 'bg-blue-600 text-white',
            !isActive && !isCompleted && 'bg-gray-200 text-gray-600',
          )}
        >
          <CheckboxIcon
            checked={isCompleted}
            className={cn(
              'size-4',
              isCompleted ? 'visible' : 'invisible',
              'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
            )}
          />
          {!isCompleted && number}
        </div>
        <span
          className={cn(
            'text-sm font-medium',
            isActive && 'text-blue-600',
            isCompleted && 'text-gray-900',
            !isActive && !isCompleted && 'text-gray-500',
            'truncate',
          )}
        >
          {title}
        </span>
      </div>
    </div>
  );
};

type StepsProps = {
  steps: Array<{ title: string }>;
  currentStep: number;
  className?: string;
};

const Steps: React.FC<StepsProps> = ({ steps, currentStep, className }) => {
  return (
    <div className={cn('flex items-center space-x-4', className)}>
      {steps.map((step, index) => {
        const key = `${index}`;
        const isLast = index === steps.length - 1;
        return (
          <Fragment key={key}>
            <Step
              number={index + 1}
              title={step.title}
              isActive={index === currentStep}
              isCompleted={index < currentStep}
            />
            {!isLast && <div className="h-[1px] w-full bg-999999"></div>}
          </Fragment>
        );
      })}
    </div>
  );
};

export { Step, Steps };
