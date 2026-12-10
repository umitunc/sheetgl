export interface IGridLocale {
  code: string;
  language: string;

  // Toolbar & Theme
  searchPlaceholder: string;
  addGroup: string;
  exportCsv: string;
  exportExcel?: string;
  rows: string;
  columns: string;
  systemTheme: string;

  // Formula Bar & Status
  formulaBarPlaceholder: string;
  totalRecords: string;

  // Header Filter Popover
  searchValuesPlaceholder: string;
  selectAll: string;
  clear: string;
  apply: string;
  cancel?: string;
  loading: string;
  loadingMoreRows?: string;
  noMatches: string;

  // Common Values
  emptyText: string;
  trueText: string;
  falseText: string;
  ratingOutOf: (val: number) => string;
  groupRecordCount: (count: number) => string;

  // Pagination & Hybrid Scroll Footer
  paginationPage?: string;
  paginationPerPage?: string;
  paginationAll?: string;
  paginationFirstPage?: string;
  paginationPrevPage?: string;
  paginationNextPage?: string;
  paginationLastPage?: string;
  paginationRange?: (start: number, end: number, total: number) => string;
}
