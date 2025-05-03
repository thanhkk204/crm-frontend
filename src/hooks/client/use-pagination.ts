import { useCallback, useMemo } from 'react';

export const usePagination = (
  page: number,
  maxPage: number,
  dot: number = -1,
) => {
  const generatePageNumbers = useCallback(() => {
    const pages = [];
    // Trang đầu tiên
    pages.push(1);

    if (page > 3) {
      pages.push(dot);
    }
    // Các trang liền kề với trang hiện tại (trước và sau)
    for (
      let i = Math.max(2, page - 2);
      i <= Math.min(maxPage - 1, page + 2);
      i++
    ) {
      pages.push(i);
    }

    if (page < maxPage - 2) {
      pages.push(dot);
    }

    // Trang cuối cùng
    if (maxPage > 1) {
      pages.push(maxPage);
    }
    return pages;
  }, [page, maxPage, dot]);

  const pagesToShow = useMemo(
    () => generatePageNumbers(),
    [generatePageNumbers],
  );

  return useMemo(
    () => ({
      pagesToShow,
      generatePageNumbers,
      isMaxPage: page === maxPage,
      isMinPage: page === 1,
    }),
    [pagesToShow, generatePageNumbers, page, maxPage],
  );
};
