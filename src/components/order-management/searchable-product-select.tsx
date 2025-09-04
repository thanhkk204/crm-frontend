'use client';

import type { ButtonProps } from '@/components/shadcn-ui/button';
import type { ObjectRecord } from '@/types/graphql';
import type { FormikHelpers } from 'formik';
import { Button } from '@/components/shadcn-ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/shadcn-ui/command';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/shadcn-ui/popover';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import { useProductSearch } from '@/hooks/product/use-product-search';
import { cn } from '@/utils/cn';
import { Check, ChevronDown, Loader2, Package } from 'lucide-react';
import { useEffect, useState } from 'react';

type SearchableProductSelectProps = {
  formik: {
    values: any;
    setFieldValue: FormikHelpers<any>['setFieldValue'];
  };
  name: string;
  defaultProducts: ObjectRecord[];
  label?: string;
  placeholder?: string;
  required?: boolean;
  buttonProps?: ButtonProps;
  className?: string;
};

export function SearchableProductSelect({
  formik,
  name,
  defaultProducts,
  label,
  placeholder = 'Chọn sản phẩm...',
  required = false,
  buttonProps,
  className,
}: SearchableProductSelectProps) {
  const [open, setOpen] = useState(false);
  const {
    searchTerm,
    searchResults,
    isSearching,
    handleSearchTermChange,
    clearSearch,
    hasSearchTerm,
  } = useProductSearch();

  const selectedValue = formik.values[name];

  // Combine default products and search results
  const products = hasSearchTerm ? searchResults : defaultProducts;

  const selectedProduct = products.find(
    product => product.id === selectedValue,
  );

  const handleSelectProduct = (productId: string) => {
    formik.setFieldValue(name, productId);
    setOpen(false);
    clearSearch();
  };

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      clearSearch();
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(price);
  };

  useEffect(() => {
    if (!open) {
      clearSearch();
    }
  }, [open, clearSearch]);

  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <Popover open={open} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            aria-expanded={open}
            {...buttonProps}
            className={cn(
              'w-full justify-between shadow-sm font-normal h-10',
              buttonProps?.className,
            )}
          >
            <div className="flex items-center gap-2 min-w-0 flex-1">
              <Package className="h-4 w-4 text-gray-500 flex-shrink-0" />
              <span className="truncate">
                {selectedProduct?.name || placeholder}
              </span>
            </div>
            <ChevronDown className="ml-2 h-4 w-4 flex-shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-full p-0" align="start">
          <Command shouldFilter={false}>
            <CommandInput
              placeholder="Tìm kiếm sản phẩm..."
              value={searchTerm}
              onValueChange={handleSearchTermChange}
              className="h-9"
            />

            <CommandList>
              {isSearching ? (
                <div className="flex items-center justify-center py-6">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="ml-2 text-sm text-gray-500">
                    Đang tìm kiếm...
                  </span>
                </div>
              ) : products.length === 0 ? (
                <CommandEmpty>
                  {hasSearchTerm
                    ? 'Không tìm thấy sản phẩm nào'
                    : 'Không có sản phẩm'}
                </CommandEmpty>
              ) : (
                <ScrollArea className="h-[200px]">
                  <CommandGroup>
                    {products.map(product => (
                      <CommandItem
                        key={product.id}
                        value={product.id as string}
                        onSelect={() => handleSelectProduct(product.id as string)}
                        className="flex items-center gap-3 py-2"
                      >
                        <Package className="h-4 w-4 text-gray-500 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">
                            {product.name}
                          </div>
                          <div className="text-sm text-gray-500 truncate">
                            {product.price && (
                              <span className="font-medium text-green-600">
                                {formatPrice(product.price as number)}
                              </span>
                            )}
                            {product.description && (
                              <span className="ml-2">
                                •
                                {' '}
                                {product.description}
                              </span>
                            )}
                          </div>
                        </div>
                        <Check
                          className={cn(
                            'ml-2 h-4 w-4 flex-shrink-0',
                            selectedValue === product.id
                              ? 'opacity-100'
                              : 'opacity-0',
                          )}
                        />
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </ScrollArea>
              )}
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
