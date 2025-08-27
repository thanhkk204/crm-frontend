import type { SelectScrollBaseProps } from '@/types/default';
import { useProductsSelectSearch } from '@/hooks/products/use-products-select-search';
import { SelectField } from '../custom-fields/select-field';

const SelectScrollProduct = <T extends boolean,>({ ...props }: SelectScrollBaseProps<T>) => {
  const { productOptions } = useProductsSelectSearch();

  return (<SelectField options={productOptions ?? []} {...props} />);
};

export default SelectScrollProduct;
