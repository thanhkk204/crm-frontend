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
import { useCustomerSearch } from '@/hooks/customer/use-customer-search';
import { cn } from '@/utils/cn';
import { Check, ChevronDown, Loader2, User } from 'lucide-react';
import { useEffect, useState } from 'react';

type SearchableCustomerSelectProps = {
  formik: {
    values: any;
    setFieldValue: FormikHelpers<any>['setFieldValue'];
  };
  name: string;
  defaultCustomers: ObjectRecord[];
  label?: string;
  placeholder?: string;
  required?: boolean;
  buttonProps?: ButtonProps;
  className?: string;
};

export function SearchableCustomerSelect({
  formik,
  name,
  defaultCustomers,
  label,
  placeholder = 'Chọn khách hàng...',
  required = false,
  buttonProps,
  className,
}: SearchableCustomerSelectProps) {
  const [open, setOpen] = useState(false);
  const {
    searchTerm,
    searchResults,
    isSearching,
    handleSearchTermChange,
    clearSearch,
    hasSearchTerm,
  } = useCustomerSearch();

  const selectedValue = formik.values[name];

  // Combine default customers and search results
  const customers = hasSearchTerm ? searchResults : defaultCustomers;

  const selectedCustomer = customers.find(
    customer => customer.id === selectedValue,
  );

  const handleSelectCustomer = (customerId: string) => {
    formik.setFieldValue(name, customerId);
    setOpen(false);
    clearSearch();
  };

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      clearSearch();
    }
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
              <User className="h-4 w-4 text-gray-500 flex-shrink-0" />
              <span className="truncate">
                {selectedCustomer?.fullName || placeholder}
              </span>
            </div>
            <ChevronDown className="ml-2 h-4 w-4 flex-shrink-0 opacity-50" />
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-full p-0 z-[10000] command-dropdown" align="start">
          <Command shouldFilter={false}>
            <CommandInput
              placeholder="Tìm kiếm khách hàng..."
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
              ) : customers.length === 0 ? (
                <CommandEmpty>
                  {hasSearchTerm
                    ? 'Không tìm thấy khách hàng nào'
                    : 'Không có khách hàng'}
                </CommandEmpty>
              ) : (
                <ScrollArea className="h-[200px]">
                  <CommandGroup>
                    {customers.map(customer => (
                      <CommandItem
                        key={customer.id}
                        value={customer.id as string}
                        onSelect={() => handleSelectCustomer(customer.id as string)}
                        className="flex items-center gap-3 py-2"
                      >
                        <User className="h-4 w-4 text-gray-500 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">
                            {customer.fullName}
                          </div>
                          <div className="text-sm text-gray-500 truncate">
                            {customer.primaryEmail}
                            {customer.companyName && (
                              <span className="ml-2">
                                •
                                {' '}
                                {customer.companyName}
                              </span>
                            )}
                          </div>
                        </div>
                        <Check
                          className={cn(
                            'ml-2 h-4 w-4 flex-shrink-0',
                            selectedValue === customer.id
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
