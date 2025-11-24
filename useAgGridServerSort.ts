import type { SortModelItem } from 'ag-grid-community';
import { useCallback } from 'react';

import type {
  UseAgGridServerSortParams,
  UseAgGridServerSortReturnTypes,
} from 'components/complex/AgDataGrid/types';

import { useAppDispatch } from 'redux-store';
import { FilterSelector } from 'redux-store/slices/admin/types';

export const useAgGridServerSort = ({
  filterData,
  serverSortThunk,
}: UseAgGridServerSortParams): UseAgGridServerSortReturnTypes => {
  const dispatch = useAppDispatch();
  const handleSortChange = useCallback(
    (sortModel: SortModelItem[]): void => {
      const [primarySort] = sortModel;
      const field = primarySort?.colId;
      const direction = primarySort?.sort;
      const sortValue = field && direction ? `${field} ${direction}` : '';

      dispatch(filterData.clearListAction());
      dispatch(filterData.setOffsetAction(0));
      dispatch(
        filterData.setFilterAction({
          selector: FilterSelector.SORT,
          newValue: sortValue,
        }),
      );

      serverSortThunk();
    },
    [dispatch, filterData, serverSortThunk],
  );

  return { handleSortChange };
};
