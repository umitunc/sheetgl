export type ToolbarAppearance = 'default' | 'glass';

export interface IGridThemeTokens {
  name: 'apple-light' | 'apple-dark' | 'google-light' | 'google-dark' | string;
  isDark: boolean;

  // Tipografi
  fontFamily: string;
  fontSize: number;
  headerFontSize: number;
  fontFeatureSettings: string; // 'tnum' (Tabular Rakamlar)

  // Canvas 2D Doğrudan Çizim Renkleri
  canvas: {
    bg: string;
    zebraRowBg?: string;
    rowHoverBg?: string;
    gridLine: string;
    headerBg: string;
    headerText: string;
    headerBorder: string;
    cellText: string;
    rowNumberBg: string;
    rowNumberText: string;
    rowNumberBorder: string;
    frozenDividerShadow: string;
    groupRowBg: string;
    groupRowText: string;
    groupRowBorder: string;
    selectionBorder: string;
    selectionFill: string;
    fillHandleColor: string;
    searchHighlight: string;
    skeletonBar: string;
  };

  // DOM Katmanı Stilleri (Toolbar, FormulaBar, Overlays, Popovers)
  dom: {
    toolbarBg: string;
    toolbarBorder: string;
    toolbarText: string;
    glassBackdrop: string;
    popoverBg: string;
    popoverBorder: string;
    popoverShadow: string;
    popoverText: string;
    inputBg: string;
    inputText: string;
    inputBorder: string;
    inputFocusBorder: string;
    accentColor: string;
    buttonHoverBg: string;
    badgeBg: string;
    badgeText: string;
    /** Whether host/runtime Liquid Glass quality mode is active (inherited from uxigl) */
    glassActive?: boolean;
    /** Default appearance for toolbar controls ('default' = performance flat, 'glass' = quality glass) */
    buttonAppearance?: ToolbarAppearance;
    /** Translucent glass surface fill for toolbar controls in quality mode */
    buttonGlassBg?: string;
    /** Specular glass border color for toolbar controls in quality mode */
    buttonGlassBorder?: string;
    /** Hover glass surface fill for toolbar controls in quality mode */
    buttonGlassHoverBg?: string;
    /** Elevation and depth shadow for toolbar controls in quality mode */
    buttonGlassShadow?: string;
  };
}

export interface ResolvedButtonGlassTokens {
  bg: string;
  border: string;
  hoverBg: string;
  shadow: string;
}

export const DEFAULT_LIGHT_BUTTON_GLASS: ResolvedButtonGlassTokens = {
  bg: 'rgba(255, 255, 255, 0.68)',
  border: 'rgba(15, 23, 42, 0.12)',
  hoverBg: 'rgba(255, 255, 255, 0.88)',
  shadow: '0 2px 8px rgba(15, 23, 42, 0.08), 0 1px 2px rgba(15, 23, 42, 0.04)',
};

export const DEFAULT_DARK_BUTTON_GLASS: ResolvedButtonGlassTokens = {
  bg: 'rgba(255, 255, 255, 0.09)',
  border: 'rgba(255, 255, 255, 0.18)',
  hoverBg: 'rgba(255, 255, 255, 0.16)',
  shadow: '0 4px 12px rgba(0, 0, 0, 0.34), 0 1px 2px rgba(0, 0, 0, 0.22)',
};

export function resolveButtonGlassTokens(theme: IGridThemeTokens): ResolvedButtonGlassTokens {
  const fallback = theme.isDark ? DEFAULT_DARK_BUTTON_GLASS : DEFAULT_LIGHT_BUTTON_GLASS;
  return {
    bg: theme.dom.buttonGlassBg ?? fallback.bg,
    border: theme.dom.buttonGlassBorder ?? fallback.border,
    hoverBg: theme.dom.buttonGlassHoverBg ?? fallback.hoverBg,
    shadow: theme.dom.buttonGlassShadow ?? fallback.shadow,
  };
}

export function resolveThemeButtonAppearance(theme: IGridThemeTokens): ToolbarAppearance {
  if (theme.dom.buttonAppearance === 'glass' || theme.dom.buttonAppearance === 'default') {
    return theme.dom.buttonAppearance;
  }
  return theme.dom.glassActive ? 'glass' : 'default';
}
