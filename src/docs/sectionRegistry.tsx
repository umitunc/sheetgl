import React from 'react';
import { ColumnCategory, DocSection, DocThemeColors } from './types';
import { COLUMN_GUIDES } from './data/columnGuides';
import { QuickStartSection } from './sections/QuickStartSection';
import { ColumnsSection } from './sections/ColumnsSection';
import { ValidationSection } from './sections/ValidationSection';
import { PermissionsSection } from './sections/PermissionsSection';
import { EventsSection } from './sections/EventsSection';
import { FilteringGroupingSection } from './sections/FilteringGroupingSection';
import { ExcelUxSection } from './sections/ExcelUxSection';
import { BatchStoreSection } from './sections/BatchStoreSection';
import { ToolbarSummarySection } from './sections/ToolbarSummarySection';
import { ThemingI18nSection } from './sections/ThemingI18nSection';
import { ColumnGroupsAndColorsSection } from './sections/ColumnGroupsAndColorsSection';

export interface BuildDocSectionsParams {
  isDark: boolean;
  isTR: boolean;
  colors: DocThemeColors;
  colCategoryFilter: ColumnCategory;
  onCategoryFilterChange: (cat: ColumnCategory) => void;
  selectedColumnType: string | null;
  onSelectColumnType: (colType: string | null, syncUrl?: boolean) => void;
}

export function buildDocSections({
  isDark,
  isTR,
  colors,
  colCategoryFilter,
  onCategoryFilterChange,
  selectedColumnType,
  onSelectColumnType,
}: BuildDocSectionsParams): DocSection[] {
  return [
    {
      id: 'quickstart',
      step: '1',
      category: 'start',
      icon: 'rocket_launch',
      navLabelTr: 'Kurulum',
      navLabelEn: 'Quick Start',
      badgeTr: 'BAŞLANGIÇ',
      badgeEn: 'QUICK START',
      titleTr: 'Kurulum ve Hızlı Başlangıç',
      titleEn: 'Quick Start',
      subtitleTr: 'SheetGL paketini kurun ve ilk etkileşimli tablonuzu dakikalar içinde oluşturun.',
      subtitleEn: 'Install SheetGL and render your first interactive grid in minutes.',
      subItems: [
        { id: 'qs-live', labelTr: 'Canlı Örnek', labelEn: 'Live Example' },
        { id: 'qs-install', labelTr: 'Kurulum', labelEn: 'Installation' },
        { id: 'qs-code', labelTr: 'Başlangıç Kodu', labelEn: 'Starter Code' },
      ],
      render: () => <QuickStartSection isDark={isDark} isTR={isTR} colors={colors} />,
    },
    {
      id: 'columns',
      step: '2',
      category: 'start',
      icon: 'view_column',
      navLabelTr: 'Sütunlar',
      navLabelEn: 'Columns',
      badgeTr: `${COLUMN_GUIDES.length} SÜTUN TÜRÜ`,
      badgeEn: `${COLUMN_GUIDES.length} COLUMN TYPES`,
      titleTr: `Sütun Türleri (${COLUMN_GUIDES.length})`,
      titleEn: `Column Types (${COLUMN_GUIDES.length})`,
      subtitleTr: 'Her sütun türünün veri yapısını, editörünü ve kod örneğini inceleyin.',
      subtitleEn: 'Explore data shapes, editors, and TSX examples for every column type.',
      subItems: [
        {
          id: 'col-playground',
          labelTr: 'Genel Bakış',
          labelEn: 'Overview',
          onSelect: () => {
            onCategoryFilterChange('all');
            onSelectColumnType(null, false);
          },
        },
        ...COLUMN_GUIDES.map((g) => ({
          id: `col-type-${g.type}`,
          labelTr: g.type,
          labelEn: g.type,
          onSelect: () => {
            onCategoryFilterChange('all');
            onSelectColumnType(g.type, false);
          },
          children: [
            {
              id: `col-type-${g.type}-overview`,
              labelTr: 'Overview',
              labelEn: 'Overview',
              onSelect: () => {
                onCategoryFilterChange('all');
                onSelectColumnType(g.type, false);
              },
            },
            {
              id: `col-type-${g.type}-formatting`,
              labelTr: 'Formatting',
              labelEn: 'Formatting',
              onSelect: () => {
                onCategoryFilterChange('all');
                onSelectColumnType(g.type, false);
              },
            },
          ],
        })),
      ],
      render: () => (
        <ColumnsSection
          isDark={isDark}
          isTR={isTR}
          colors={colors}
          colCategoryFilter={colCategoryFilter}
          onCategoryFilterChange={onCategoryFilterChange}
          selectedColumnType={selectedColumnType}
          onSelectColumnType={onSelectColumnType}
        />
      ),
    },
    {
      id: 'validation',
      step: '3',
      category: 'data',
      icon: 'verified',
      navLabelTr: 'Doğrulama',
      navLabelEn: 'Validation',
      badgeTr: 'DOĞRULAMA',
      badgeEn: 'VALIDATION',
      titleTr: 'Doğrulama Kuralları',
      titleEn: 'Validation Rules',
      subtitleTr: 'Statik ve asenkron Deferred kurallarıyla geçersiz hücre girişlerini engelleyin.',
      subtitleEn: 'Block invalid edits with static rules and async Deferred checks.',
      subItems: [
        { id: 'val-live', labelTr: 'Canlı Örnek', labelEn: 'Live Example' },
        { id: 'val-deferred', labelTr: 'Async Deferred', labelEn: 'Async Deferred' },
        { id: 'val-table', labelTr: 'Kural Referansı', labelEn: 'Rules Reference' },
      ],
      render: () => <ValidationSection isDark={isDark} isTR={isTR} colors={colors} />,
    },
    {
      id: 'permissions',
      step: '4',
      category: 'data',
      icon: 'lock',
      navLabelTr: 'Yetkiler',
      navLabelEn: 'Permissions',
      badgeTr: 'YETKİLENDİRME',
      badgeEn: 'PERMISSIONS',
      titleTr: 'Yetkilendirme',
      titleEn: 'Permissions',
      subtitleTr: 'Tablo, sütun ve satır düzeyinde yazma ve salt-okunur kurallarını tanımlayın.',
      subtitleEn: 'Control editable and read-only rules at grid, column, and row level.',
      subItems: [
        { id: 'perm-live', labelTr: 'Canlı Örnek', labelEn: 'Live Example' },
        { id: 'perm-code', labelTr: 'Yetki Kodu', labelEn: 'Permissions Code' },
      ],
      render: () => <PermissionsSection isDark={isDark} isTR={isTR} colors={colors} />,
    },
    {
      id: 'events',
      step: '5',
      category: 'data',
      icon: 'bolt',
      navLabelTr: 'Olaylar',
      navLabelEn: 'Events',
      badgeTr: 'OLAYLAR',
      badgeEn: 'EVENTS',
      titleTr: 'Olaylar ve Tetikleyiciler',
      titleEn: 'Events & Triggers',
      subtitleTr: 'Bir hücre değiştiğinde bağımlı alanları senkron veya API ile güncelleyin.',
      subtitleEn: 'Update dependent cells synchronously or asynchronously on change.',
      subItems: [
        { id: 'evt-live', labelTr: 'Canlı Örnek', labelEn: 'Live Example' },
        { id: 'evt-code', labelTr: 'setCellValue Kodu', labelEn: 'setCellValue Code' },
      ],
      render: () => <EventsSection isDark={isDark} isTR={isTR} colors={colors} />,
    },
    {
      id: 'filtering',
      step: '6',
      category: 'data',
      icon: 'filter_alt',
      navLabelTr: 'Filtre & Grup',
      navLabelEn: 'Filter & Group',
      badgeTr: 'FİLTRE & GRUPLAMA',
      badgeEn: 'FILTER & GROUP',
      titleTr: 'Filtreleme ve Gruplama',
      titleEn: 'Filtering & Grouping',
      subtitleTr: 'Değer ve koşul filtreleri, çok seviyeli gruplama ve özet satırları.',
      subtitleEn: 'Value and condition filters, multi-level grouping, and summary rows.',
      subItems: [
        { id: 'flt-live', labelTr: 'Canlı Örnek', labelEn: 'Live Example' },
        { id: 'flt-code', labelTr: 'Gruplama Kodu', labelEn: 'Grouping Code' },
        { id: 'flt-enterprise-grouping', labelTr: 'Kontrollü groupBy', labelEn: 'Controlled groupBy' },
        { id: 'flt-grouping-engine', labelTr: 'RowGroupingEngine', labelEn: 'RowGroupingEngine' },
      ],
      render: () => <FilteringGroupingSection isDark={isDark} isTR={isTR} colors={colors} />,
    },
    {
      id: 'excel-ux',
      step: '7',
      category: 'ux',
      icon: 'keyboard',
      navLabelTr: 'Excel UX',
      navLabelEn: 'Excel UX',
      badgeTr: 'KLAVYE & PANO',
      badgeEn: 'KEYBOARD & CLIPBOARD',
      titleTr: 'Excel Kısayolları',
      titleEn: 'Excel Shortcuts',
      subtitleTr: 'Excel ve Google Sheets uyumlu klavye, Fill Handle ve pano etkileşimleri.',
      subtitleEn: 'Keyboard navigation, Fill Handle, and TSV clipboard compatible with Excel.',
      subItems: [
        { id: 'ux-table', labelTr: 'Kısayol Tablosu', labelEn: 'Shortcuts Table' },
      ],
      render: () => <ExcelUxSection isTR={isTR} colors={colors} />,
    },
    {
      id: 'batch-store',
      step: '8',
      category: 'data',
      icon: 'save',
      navLabelTr: 'Batch & Store',
      navLabelEn: 'Batch & Store',
      badgeTr: 'VERİ KATMANI',
      badgeEn: 'DATA LAYER',
      titleTr: 'Batch Save ve Store',
      titleEn: 'Batch Save & Stores',
      subtitleTr: 'Değişiklik vurgusu, satır ekleme/çoğaltma ve toplu kaydetme işlemleri.',
      subtitleEn: 'Dirty cell highlighting, row insertion, and transactional save or discard.',
      subItems: [
        { id: 'batch-live', labelTr: 'Canlı Örnek', labelEn: 'Live Example' },
        { id: 'batch-code', labelTr: 'onSaving Kodu', labelEn: 'onSaving Code' },
      ],
      render: () => <BatchStoreSection isDark={isDark} isTR={isTR} colors={colors} />,
    },
    {
      id: 'toolbar-summary',
      step: '9',
      category: 'ux',
      icon: 'tune',
      navLabelTr: 'Toolbar',
      navLabelEn: 'Toolbar',
      badgeTr: 'TOOLBAR & ÖZET',
      badgeEn: 'TOOLBAR & SUMMARY',
      titleTr: 'Toolbar ve Özet Satırı',
      titleEn: 'Toolbar & Summary Row',
      subtitleTr: 'Buton görünüm modları, Material Symbols ikonları ve özet satırı ayarları.',
      subtitleEn: 'Button display modes, Material Symbols icons, and summary row options.',
      subItems: [
        { id: 'tb-live', labelTr: 'Canlı Örnek', labelEn: 'Live Example' },
        { id: 'tb-modes', labelTr: 'Görünüm Modları', labelEn: 'Display Modes' },
        { id: 'tb-summary', labelTr: 'Özet Satırı', labelEn: 'Summary Row' },
        { id: 'tb-icons', labelTr: 'Material Symbols', labelEn: 'Material Symbols' },
      ],
      render: () => <ToolbarSummarySection isDark={isDark} isTR={isTR} colors={colors} />,
    },
    {
      id: 'theming-i18n',
      step: '10',
      category: 'customize',
      icon: 'palette',
      navLabelTr: 'Tema & Dil',
      navLabelEn: 'Theme & i18n',
      badgeTr: 'TEMA & i18n',
      badgeEn: 'THEME & i18n',
      titleTr: 'Tema ve Çoklu Dil',
      titleEn: 'Theming & i18n',
      subtitleTr: 'Hazır temalar, özel tasarım belirteçleri ve TR / EN dil desteği.',
      subtitleEn: 'Built-in themes, custom design tokens, and localized TR / EN labels.',
      subItems: [
        { id: 'thm-code', labelTr: 'Tema Token Kodu', labelEn: 'Theme Tokens' },
      ],
      render: () => <ThemingI18nSection isDark={isDark} isTR={isTR} colors={colors} />,
    },
    {
      id: 'column-groups-colors',
      step: '11',
      category: 'customize',
      icon: 'gradient',
      navLabelTr: 'Gruplar & Renk',
      navLabelEn: 'Groups & Colors',
      badgeTr: 'SÜTUN GRUPLARI',
      badgeEn: 'COLUMN GROUPS',
      titleTr: 'Sütun Grupları ve Renkler',
      titleEn: 'Column Groups & Colors',
      subtitleTr: 'Üst grup başlıkları, renk mirası ve Light / Dark uyumlu sütun renkleri.',
      subtitleEn: 'Banded headers, color inheritance, and theme-aware column coloring.',
      subItems: [
        { id: 'cgc-live', labelTr: 'Canlı Örnek', labelEn: 'Live Example' },
        { id: 'cgc-groups', labelTr: 'ColumnGroupDef', labelEn: 'ColumnGroupDef' },
        { id: 'cgc-colors', labelTr: 'Renk Ayarları', labelEn: 'Color Overrides' },
        { id: 'cgc-reference', labelTr: 'Renk Paleti', labelEn: 'Color Palette' },
      ],
      render: () => <ColumnGroupsAndColorsSection isDark={isDark} isTR={isTR} colors={colors} />,
    },
  ];
}
