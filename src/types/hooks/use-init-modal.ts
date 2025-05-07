export type IUseInitModalReturn<T> = {
  handleForm: (data: T) => void;
  values: T;
  isOpen: boolean;
  onClose: () => void;
};
