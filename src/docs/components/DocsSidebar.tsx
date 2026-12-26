import React from 'react';
import { MaterialIcon } from '../../datagrid/ui/MaterialIcon';
import {
  DOC_CATEGORY_LABELS,
  DOC_CATEGORY_ORDER,
  DocSection,
  DocSubItem,
  DocThemeColors,
} from '../types';

export interface DocsSidebarProps {
  sections: DocSection[];
  activeSectionId: string;
  activeSubId: string;
  expandedSections: Record<string, boolean>;
  expandedSubItems?: Record<string, boolean>;
  searchQuery: string;
  isTR: boolean;
  colors: DocThemeColors;
  isMobile?: boolean;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  onSearchChange: (q: string) => void;
  onSelectSection: (id: string) => void;
  onToggleExpandSection: (id: string) => void;
  onToggleExpandSubItem?: (subId: string) => void;
  onSelectSubItem: (sectionId: string, sub: DocSubItem, parentSubId?: string) => void;
}

const getSidebarStyle = (isMobile: boolean, colors: DocThemeColors): React.CSSProperties => ({
  position: isMobile ? 'fixed' : 'sticky',
  top: isMobile ? 56 : 0,
  left: isMobile ? 0 : undefined,
  bottom: isMobile ? 0 : undefined,
  alignSelf: isMobile ? undefined : 'flex-start',
  maxHeight: isMobile ? undefined : 'calc(100vh - 60px)',
  width: isMobile ? 'min(280px, 84vw)' : 244,
  backgroundColor: isMobile ? colors.sidebarBg : 'transparent',
  borderRight: `1px solid ${colors.border}`,
  padding: isMobile ? '16px 14px 28px' : '24px 16px 40px 0',
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
  overflowY: 'auto',
  flexShrink: 0,
  zIndex: isMobile ? 550 : undefined,
  boxShadow: isMobile ? '12px 0 36px rgba(0,0,0,0.28)' : undefined,
});

const getNavBtnStyle = (isActive: boolean, colors: DocThemeColors): React.CSSProperties => ({
  flex: 1,
  minWidth: 0,
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  textAlign: 'left',
  padding: '7px 10px',
  border: 'none',
  backgroundColor: 'transparent',
  color: isActive ? colors.accent : colors.text,
  fontSize: 13.5,
  fontWeight: isActive ? 600 : 500,
  cursor: 'pointer',
  lineHeight: 1.3,
});

const getSubBtnStyle = (
  isActive: boolean,
  isHighlighted: boolean,
  colors: DocThemeColors
): React.CSSProperties => ({
  display: 'flex',
  alignItems: 'center',
  gap: 5,
  textAlign: 'left',
  padding: '5px 8px',
  borderRadius: 6,
  border: 'none',
  backgroundColor: isActive ? colors.accentBg : 'transparent',
  color: isHighlighted ? colors.text : colors.muted,
  fontSize: 12.5,
  fontWeight: isHighlighted ? 600 : 400,
  cursor: 'pointer',
  lineHeight: 1.3,
});

const getChildBtnStyle = (isActive: boolean, colors: DocThemeColors): React.CSSProperties => ({
  textAlign: 'left',
  padding: '4px 8px',
  borderRadius: 5,
  border: 'none',
  backgroundColor: isActive ? colors.accentBg : 'transparent',
  color: isActive ? colors.accent : colors.muted,
  fontSize: 12,
  fontWeight: isActive ? 600 : 400,
  cursor: 'pointer',
  lineHeight: 1.3,
});

export const DocsSidebar: React.FC<DocsSidebarProps> = ({
  sections,
  activeSectionId,
  activeSubId,
  expandedSections,
  expandedSubItems = {},
  searchQuery,
  isTR,
  colors,
  isMobile = false,
  mobileOpen = false,
  onCloseMobile,
  onSearchChange,
  onSelectSection,
  onToggleExpandSection,
  onToggleExpandSubItem,
  onSelectSubItem,
}) => {
  if (isMobile && !mobileOpen) return null;

  const trimmedQuery = searchQuery.trim();
  const grouped = DOC_CATEGORY_ORDER.map((category) => ({
    category,
    label: isTR ? DOC_CATEGORY_LABELS[category].tr : DOC_CATEGORY_LABELS[category].en,
    items: sections.filter((s) => s.category === category),
  })).filter((g) => g.items.length > 0);

  return (
    <>
      {isMobile && mobileOpen && (
        <div
          onClick={onCloseMobile}
          style={{
            position: 'fixed',
            inset: 0,
            top: 56,
            backgroundColor: 'rgba(0, 0, 0, 0.45)',
            backdropFilter: 'blur(3px)',
            zIndex: 540,
          }}
        />
      )}
      <aside
        aria-label={isTR ? 'Dokümantasyon Menüsü' : 'Documentation Navigation'}
        style={getSidebarStyle(isMobile, colors)}
      >
        <div style={{ position: 'relative' }}>
          <MaterialIcon
            name="search"
            size={15}
            color={colors.muted}
            style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={isTR ? 'Dokümantasyonda ara...' : 'Search documentation...'}
            style={{
              width: '100%',
              padding: '8px 10px 8px 32px',
              borderRadius: 8,
              border: `1px solid ${colors.border}`,
              backgroundColor: colors.surface,
              color: colors.text,
              fontSize: 13,
              outline: 'none',
              boxSizing: 'border-box',
            }}
          />
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {grouped.map(({ category, label, items }) => (
            <div key={category} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <div style={{ padding: '0 10px 5px', fontSize: 10.5, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase', color: colors.muted }}>
                {label}
              </div>
              {items.map((sec) => {
                const isActive = sec.id === activeSectionId;
                const isExpanded = Boolean(expandedSections[sec.id] || isActive || trimmedQuery);
                return (
                  <div key={sec.id} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <div style={{ display: 'flex', alignItems: 'center', borderRadius: 8, backgroundColor: isActive ? colors.accentBg : 'transparent' }}>
                      <button type="button" onClick={() => onSelectSection(sec.id)} style={getNavBtnStyle(isActive, colors)}>
                        <MaterialIcon name={sec.icon} size={16} color={isActive ? colors.accent : colors.muted} style={{ flexShrink: 0 }} />
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {isTR ? sec.navLabelTr : sec.navLabelEn}
                        </span>
                      </button>
                      {sec.subItems.length > 0 && (
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); onToggleExpandSection(sec.id); }}
                          title={isTR ? 'Alt başlıkları aç/kapat' : 'Toggle sub-headings'}
                          aria-expanded={isExpanded}
                          style={{ padding: '6px 8px', border: 'none', backgroundColor: 'transparent', color: isActive ? colors.accent : colors.muted, cursor: 'pointer', display: 'inline-flex', alignItems: 'center' }}
                        >
                          <MaterialIcon name={isExpanded ? 'expand_more' : 'chevron_right'} size={15} color={isActive ? colors.accent : colors.muted} />
                        </button>
                      )}
                    </div>

                    {isExpanded && sec.subItems.length > 0 && (
                      <div style={{ marginLeft: 17, paddingLeft: 10, borderLeft: `1px solid ${isActive ? colors.accent : colors.border}`, display: 'flex', flexDirection: 'column', gap: 1, marginTop: 2, marginBottom: 4 }}>
                        {sec.subItems.map((sub) => {
                          const hasChildren = Boolean(sub.children?.length);
                          const isChildSelected = Boolean(isActive && sub.children?.some((c) => c.id === activeSubId));
                          const isSubActive = isActive && activeSubId === sub.id;
                          const isSubExpanded = Boolean(expandedSubItems[sub.id] || trimmedQuery || isChildSelected);
                          return (
                            <div key={sub.id} style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                              <button
                                type="button"
                                onClick={() => {
                                  if (hasChildren) {
                                    onToggleExpandSubItem?.(sub.id);
                                    if (!isSubExpanded) onSelectSubItem(sec.id, sub);
                                  } else {
                                    onSelectSubItem(sec.id, sub);
                                  }
                                }}
                                style={getSubBtnStyle(isSubActive, isSubActive || isChildSelected, colors)}
                              >
                                {hasChildren && <MaterialIcon name={isSubExpanded ? 'expand_more' : 'chevron_right'} size={13} color={isSubExpanded || isChildSelected ? colors.accent : colors.muted} />}
                                <span style={{ flex: 1 }}>{isTR ? sub.labelTr : sub.labelEn}</span>
                              </button>
                              {hasChildren && isSubExpanded && sub.children && (
                                <div style={{ marginLeft: 16, display: 'flex', flexDirection: 'column', gap: 1, marginBottom: 3 }}>
                                  {sub.children.map((child) => (
                                    <button
                                      key={child.id}
                                      type="button"
                                      onClick={() => onSelectSubItem(sec.id, child, sub.id)}
                                      style={getChildBtnStyle(isActive && activeSubId === child.id, colors)}
                                    >
                                      {isTR ? child.labelTr : child.labelEn}
                                    </button>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>
    </>
  );
};
