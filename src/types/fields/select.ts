export type IOptionSelect = {
  label: string;
  value: string | number | boolean;
  originValue?: any;
};

export type IGetValueSelect<T extends boolean = false> = {
  values?: T extends false ? IOptionSelect['value'] : IOptionSelect['value'][];
  originValue?: T extends false ? IOptionSelect : IOptionSelect[];
};
