import { useEffect, useState } from 'react';

/**
 * Hook to manage dialog z-index and prevent overlay conflicts
 * Ensures proper stacking order for nested or multiple dialogs
 */
export const useDialogZIndex = (isOpen: boolean, delay: number = 50) => {
  const [shouldShowContent, setShouldShowContent] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Small delay to ensure overlay renders first
      const timer = setTimeout(() => {
        setShouldShowContent(true);
      }, delay);

      return () => clearTimeout(timer);
    } else {
      setShouldShowContent(false);
      return undefined; // Explicitly return undefined when no cleanup is needed
    }
  }, [isOpen, delay]);

  return {
    shouldShowContent: isOpen && shouldShowContent,
    overlayZIndex: 'z-40',
    contentZIndex: 'z-[60]',
  };
};
