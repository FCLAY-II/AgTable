import { themeQuartz } from 'ag-grid-community';

export const agTheme = themeQuartz.withParams({
  fontFamily: 'inherit',
  headerTextColor: 'var(--gray-palettes-100)',
  foregroundColor: 'var(--gray-palettes-100)',
  borderColor: 'var(--gray-palettes-30)',
  headerBackgroundColor: 'var(--gray-palettes-5)',
  rowHeight: 48,
  headerFontSize: 16,
  headerHeight: 48,
  accentColor: 'var(--blue-palettes-90)',
  fontSize: 16,
  headerFontWeight: 600,
  //Рамка
  rowBorder: {
    style: 'solid',
    width: 1,
    color: 'var(--gray-palettes-30)',
  },
  headerRowBorder: {
    style: 'solid',
    width: 1,
    color: 'var(--gray-palettes-30)',
  },
  columnBorder: {
    style: 'solid',
    width: 1,
    color: 'var(--gray-palettes-30)',
  },
  headerColumnBorder: {
    style: 'solid',
    width: 1,
    color: 'var(--gray-palettes-30)',
  },
  wrapperBorder: {
    width: 1,
    style: 'solid',
    color: 'var(--gray-palettes-30)',
  },
});
