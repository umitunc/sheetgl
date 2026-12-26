import {
  ComparisonRow,
  InstallCommandItem,
  InstallTabKey,
  LandingFaq,
  LandingFeature,
  LandingStat,
} from '../types';

export const SHEETGL_USAGE_SNIPPET = `import { SheetGL, ColumnDef } from 'sheetgl';

const columns: ColumnDef[] = [
  { id: 'id', title: 'ID', type: 'number', width: 65, pinned: 'left', readonly: true },
  { id: 'company', title: 'Company', type: 'text', width: 220, sortable: true, filterable: true },
  { id: 'balance', title: 'Balance ($)', type: 'currency', width: 150, currencySymbol: '$', summaryType: 'sum' },
  { id: 'rating', title: 'Trust Score', type: 'rating', width: 120 },
];

export default function App() {
  return (
    <div style={{ width: '100%', height: 560 }}>
      <SheetGL dataSource={rows} columns={columns} theme="apple-dark" locale="tr" batchEditMode />
    </div>
  );
}`;

export const FOOTER_CLI_COMMANDS = [
  { id: 'ft-sheetgl', cmd: 'npm i sheetgl' },
  { id: 'ft-npx-init', cmd: 'npx sheetgl init' },
  { id: 'ft-npx-create', cmd: 'npx sheetgl create my-excel-app' },
  { id: 'ft-uxigl', cmd: 'npm i truncgil-uxigl' },
] as const;

export function getInstallCommands(isTR: boolean): Record<InstallTabKey, InstallCommandItem> {
  return {
    npm: {
      label: 'npm',
      cmd: 'npm install sheetgl',
      hint: isTR ? 'Sıfır bağımlılıklı Canvas DataGrid kurulumu' : 'Zero-dependency Canvas DataGrid',
    },
    npx: {
      label: 'npx init',
      cmd: 'npx sheetgl init',
      hint: isTR ? 'Hazır <SheetGLGrid /> bileşeni üretir' : 'Scaffolds <SheetGLGrid /> component',
    },
    create: {
      label: 'npx create',
      cmd: 'npx sheetgl create my-excel-app',
      hint: isTR ? 'Hazır Vite + React + SheetGL projesi kurar' : 'Creates a Vite + React + SheetGL app',
    },
    pnpm: { label: 'pnpm', cmd: 'pnpm add sheetgl', hint: 'PNPM Workspace' },
    yarn: { label: 'yarn', cmd: 'yarn add sheetgl', hint: 'Yarn Package Manager' },
    bun: { label: 'bun', cmd: 'bun add sheetgl', hint: 'Bun Runtime' },
  };
}

export function getLandingStats(isTR: boolean): LandingStat[] {
  return [
    { value: '100,000+', label: isTR ? 'Satır @ 60 FPS' : 'Rows @ 60 FPS' },
    { value: '25', label: isTR ? 'Yerleşik Sütun Türü' : 'Built-in Column Types' },
    { value: '0', label: isTR ? 'Harici Bağımlılık' : 'Runtime Dependencies' },
    { value: '1 <canvas>', label: isTR ? 'Sıfır DOM Şişkinliği' : 'Zero DOM Bloat' },
    { value: 'MIT ($0)', label: isTR ? 'Açık Kaynak Lisans' : 'Free Commercial Use' },
  ];
}

export function getLandingFeatures(isTR: boolean): LandingFeature[] {
  if (isTR) {
    return [
      {
        icon: 'bolt',
        title: 'Yüksek Performanslı HTML5 Canvas Motoru',
        desc: '100.000+ satırı sıfır DOM şişkinliği ve 60 FPS hızıyla çizer. Otomatik kenar kaydırma ve hızlı satır atlama yerleşiktir.',
      },
      {
        icon: 'grid_on',
        title: 'Tam Microsoft Excel Deneyimi',
        desc: 'Fill Handle seri doldurma, (+) çoğaltma, Ctrl+D / Ctrl+R ve native Excel TSV Kopyala/Yapıştır desteği.',
      },
      {
        icon: 'sync',
        title: 'Asenkron Backend Senkronizasyonu',
        desc: 'Hücre değişimlerinde ilişkili alanları API’den çekerek satırı canlı günceller.',
      },
      {
        icon: 'lock',
        title: '3 Katmanlı Yetkilendirme',
        desc: 'Tablo, sütun ve satır bazlı write / readonly / read izinleri ile senkron-asenkron doğrulama kuralları.',
      },
      {
        icon: 'save',
        title: 'Batch Save & Değişiklik Takibi',
        desc: 'Değişiklikleri yeşil işaretçilerle izler; atomik Toplu Kayıt, Discard ve 100 adımlı Undo/Redo sunar.',
      },
      {
        icon: 'calculate',
        title: 'Dinamik Özetler & Çift Modlu Filtreler',
        desc: 'Çalışma zamanında SUM, AVG, MIN, MAX, COUNT seçimi ve Değer/Koşul tabanlı Excel filtreleri.',
      },
    ];
  }
  return [
    {
      icon: 'bolt',
      title: 'High-Performance HTML5 Canvas Engine',
      desc: 'Renders 100,000+ rows at 60 FPS with zero DOM bloat, edge auto-scroll, and quick row navigation.',
    },
    {
      icon: 'grid_on',
      title: 'Complete Microsoft Excel UX',
      desc: 'Fill Handle series, (+) duplicate handle, Ctrl+D / Ctrl+R, and native Excel TSV Copy/Paste.',
    },
    {
      icon: 'sync',
      title: 'Async Cascading Backend Sync',
      desc: 'Updates dependent row fields asynchronously from your API whenever a cell changes.',
    },
    {
      icon: 'lock',
      title: '3-Tier Permissions',
      desc: 'Grid, column, and conditional row-level write / readonly / read rules with inline validation.',
    },
    {
      icon: 'save',
      title: 'Batch Save & Dirty Tracking',
      desc: 'Highlights edits with Canvas markers and ships atomic Batch Save, Discard, and 100-step Undo/Redo.',
    },
    {
      icon: 'calculate',
      title: 'Dynamic Summaries & Dual Filters',
      desc: 'Runtime SUM, AVG, MIN, MAX, COUNT summaries plus Excel Value and Condition filters.',
    },
  ];
}

export function getComparisonRows(isTR: boolean): ComparisonRow[] {
  return [
    {
      cap: isTR ? 'Lisans & Maliyet' : 'License & Pricing',
      sheetgl: isTR ? 'MIT (100% Ücretsiz)' : 'MIT (100% Free)',
      ag: isTR ? 'Ticari (~$999+/gel/yıl)' : 'Commercial ($999+/dev/yr)',
      dev: isTR ? 'Ticari (~$499+/gel/yıl)' : 'Commercial ($499+/dev/yr)',
      hot: isTR ? 'Ticari (SaaS/OEM ücretli)' : 'Commercial License',
    },
    {
      cap: isTR ? 'Çizim Motoru' : 'Rendering Engine',
      sheetgl: 'HTML5 Canvas + Micro-DOM',
      ag: 'DOM Virtualization',
      dev: 'DOM Virtualization',
      hot: 'DOM Table',
    },
    {
      cap: isTR ? 'Excel Fill Handle & TSV' : 'Excel Fill Handle & TSV',
      sheetgl: isTR ? 'Yerleşik (Ücretsiz)' : 'Built-in (Free)',
      ag: isTR ? 'Yalnızca Enterprise' : 'Enterprise Only',
      dev: isTR ? 'Sınırlı / Eklenti' : 'Partial / Custom',
      hot: isTR ? 'Yerleşik' : 'Built-in',
    },
    {
      cap: isTR ? 'Batch CRUD & Yeşil Takip' : 'Batch CRUD & Dirty Tracking',
      sheetgl: isTR ? 'Yerleşik (batchEditMode)' : 'Built-in (batchEditMode)',
      ag: isTR ? 'Manuel API' : 'Manual Transaction API',
      dev: isTR ? 'Yerleşik' : 'Built-in',
      hot: isTR ? 'Manuel' : 'Manual',
    },
    {
      cap: isTR ? 'Yerleşik Sütun Türleri' : 'Built-in Column Types',
      sheetgl: isTR ? '25 Sütun Eklentisi' : '25 Column Plugins',
      ag: isTR ? 'Temel + Özel Render' : 'Core + Custom Renderers',
      dev: isTR ? '8+ Temel Editör' : '8+ Core Editors',
      hot: isTR ? '10+ Hücre Tipi' : '10+ Cell Types',
    },
    {
      cap: isTR ? 'Harici Bağımlılık' : 'Runtime Dependencies',
      sheetgl: isTR ? '0 (Sıfır Bağımlılık)' : '0 (Zero Dependencies)',
      ag: isTR ? 'Çekirdek + Modüller' : 'Core + Modules',
      dev: 'DevExtreme Core',
      hot: 'Pikaday, NumPy/etc.',
    },
  ];
}

export function getLandingFaqs(isTR: boolean): LandingFaq[] {
  if (isTR) {
    return [
      {
        q: 'SheetGL, AG Grid veya DevExtreme gibi ticari lisans gerektirir mi?',
        a: 'Hayır. SheetGL, MIT lisanslı ve %100 ücretsizdir; Excel Fill Handle, gruplama, özetler ve Batch CRUD geliştirici başı ücret olmadan dahildir.',
      },
      {
        q: '100.000+ satırda tarayıcı neden donmaz?',
        a: 'O(1) prefix-sum araması ve WeakMap önbelleğiyle yalnızca görünür hücreleri tek bir HTML5 Canvas üzerine çizer.',
      },
      {
        q: 'Excel kısayolları, Fill Handle ve TSV kopyala/yapıştır destekleniyor mu?',
        a: 'Evet. Fill Handle seri doldurma, Ctrl+C/V (TSV), Ctrl+D, Ctrl+R, F2 inline edit, 100 adımlı Undo/Redo ve Formül Barı yerleşiktir.',
      },
      {
        q: 'React 18, React 19 ve TypeScript desteği var mı?',
        a: 'Evet. Katı TypeScript tipleriyle yazılmıştır ve sıfır çalışma zamanı bağımlılığıyla React 18/19 uyumludur.',
      },
      {
        q: 'Batch CRUD ve asenkron backend güncelleme nasıl çalışır?',
        a: 'batchEditMode={true} değişiklikleri { inserted, updated, deleted } olarak onSaving’de iletir; setCellValue Promise döndürerek bağlı alanları günceller.',
      },
      {
        q: 'Büyük uzak veri setleri için Server-Side Row Model (SSRM) var mı?',
        a: 'Evet. ServerSideRowStore ve RemoteDataStore blok önbellekleme, tembel yükleme ve uzak sıralama/filtreleme sunar.',
      },
      {
        q: 'SheetGL kaç adet yerleşik sütun türü içerir?',
        a: '25 yerleşik sütun eklentisi (text, number, currency, date, lookup, sparkline, pdf, rfi vb.) ve özel ColumnTypeRegistry API’si içerir.',
      },
    ];
  }
  return [
    {
      q: 'Does SheetGL require a commercial AG Grid or DevExtreme license?',
      a: 'No. SheetGL is 100% free and MIT-licensed with Excel Fill Handle, grouping, summaries, and Batch CRUD included.',
    },
    {
      q: 'How does SheetGL handle 100,000+ rows without browser lag?',
      a: 'It paints only visible cells onto one high-DPI HTML5 Canvas using O(1) prefix-sum search and WeakMap caching.',
    },
    {
      q: 'Are Excel shortcuts, Fill Handle, and TSV copy/paste supported?',
      a: 'Yes. Fill Handle series, TSV Ctrl+C/V, Ctrl+D, Ctrl+R, F2 edit, 100-step Undo/Redo, and a Formula Bar are built in.',
    },
    {
      q: 'Does SheetGL support React 18, React 19, and TypeScript?',
      a: 'Yes. It is written in strict TypeScript and supports React 18 and 19 with zero runtime dependencies.',
    },
    {
      q: 'How do Batch CRUD and async cascading backend updates work?',
      a: 'batchEditMode={true} commits { inserted, updated, deleted } atomically via onSaving; async setCellValue updates dependent columns.',
    },
    {
      q: 'Does SheetGL support Server-Side Row Model (SSRM) for remote datasets?',
      a: 'Yes. ServerSideRowStore and RemoteDataStore provide block caching, lazy viewport loading, and remote sort/filter.',
    },
    {
      q: 'How many built-in column types does SheetGL include?',
      a: '25 built-in column plugins (text, number, currency, date, lookup, sparkline, pdf, rfi, etc.) plus a custom ColumnTypeRegistry API.',
    },
  ];
}
