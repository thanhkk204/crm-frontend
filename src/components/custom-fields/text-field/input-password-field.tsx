'use client';
import type { InputFieldProps } from './input-field';
import { Button } from '@/components/shadcn-ui/button';
import { Eye, EyeClosed } from 'lucide-react';
import { useCallback, useState } from 'react';
import { InputField } from './input-field';

type InputPasswordFieldProps = { } & Omit<InputFieldProps, 'type'>;

const InputPasswordField = ({ ref, ...props }: InputPasswordFieldProps & { ref?: React.RefObject<HTMLInputElement | null> }) => {
  const [isVisible, setIsVisible] = useState(false);
  const toggleVisible = useCallback(() => setIsVisible(prev => !prev), []);

  return (
    <InputField
      type={isVisible ? 'text' : 'password'}
      endContent={(
        <Button
          type="button"
          className="absolute right-1 top-1/2 -translate-y-1/2 !size-7 rounded-full text-gray-500"
          size="icon"
          variant="ghost"
          onClick={toggleVisible}
        >
          {!isVisible
            ? (
                <Eye className="text-lg" />
              )
            : (
                <EyeClosed className="text-lg" />
              )}
        </Button>
      )}
      ref={ref}
      {...props}
    />
  );
};

InputPasswordField.displayName = 'InputPasswordField';

export default InputPasswordField;
