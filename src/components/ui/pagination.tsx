'use client';
import type { FC } from 'react';
import { usePagination } from '@/hooks/client/use-pagination';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Fragment } from 'react';
import {
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  Pagination as PaginationShadcn,
} from '../shadcn-ui/pagination';

type PaginationProps = {
  page: number;
  maxPage: number;
  hiddenChevron?: boolean;
  onChange?: (page: number) => void;
};

const dot = -1;

const Pagination: FC<PaginationProps> = ({
  page,
  maxPage,
  hiddenChevron,
  onChange,
}) => {
  const { pagesToShow, isMaxPage, isMinPage } = usePagination(
    page,
    maxPage,
    dot,
  );

  const handleChange = (page: number) => {
    onChange?.(page);
  };

  return (
    <PaginationShadcn className="!mx-0 w-fit">
      <PaginationContent>
        {!hiddenChevron && (
          <PaginationItem
            onClick={() => handleChange(page - 1)}
            size="icon"
            disabled={isMinPage}
          >
            <ChevronLeft className="h-4 w-4" />
          </PaginationItem>
        )}

        {pagesToShow?.map((pageShow, index) => {
          const isDot = pageShow === dot;
          return (
            // eslint-disable-next-line react/no-array-index-key
            <Fragment key={index}>
              {!isDot && (
                <PaginationItem
                  onClick={() => handleChange(pageShow)}
                  className="cursor-pointer"
                  size="icon"
                  isActive={pageShow === page}
                >
                  {pageShow}
                </PaginationItem>
              )}
              {isDot && <PaginationEllipsis />}
            </Fragment>
          );
        })}

        {!hiddenChevron && (
          <PaginationItem
            onClick={() => handleChange(page + 1)}
            size="icon"
            disabled={isMaxPage}
          >
            <ChevronRight className="h-4 w-4" />
          </PaginationItem>
        )}
      </PaginationContent>
    </PaginationShadcn>
  );
};

export default Pagination;
