import { CellPaintContext } from '../../IColumnTypePlugin';
import { resolveSelectBadgeColors } from '../../../utils/badgeColorUtils';

export function paintSelect({
  ctx,
  value,
  column,
  theme,
  x,
  y,
  width,
  height,
  isSelected,
  isHovered,
}: CellPaintContext<string>): void {
  if (value == null || value === '') return;

  const valStr = String(value).trim();
  const valLower = valStr.toLowerCase();
  const isBadgeColumn = column.options?.some((o) => Boolean(o.bg || o.darkBg));

  const opt = column.options?.find(
    (o) =>
      o.value === value ||
      String(o.value) === valStr ||
      String(o.value).trim().toLowerCase() === valLower ||
      (Boolean(o.label) && String(o.label).trim().toLowerCase() === valLower)
  ) ?? {
    value,
    label: valStr,
    bg: isBadgeColumn ? (theme.isDark ? 'rgba(148, 163, 184, 0.16)' : '#F1F5F9') : undefined,
    fg: isBadgeColumn ? (theme.isDark ? '#94A3B8' : '#475569') : undefined,
  };

  const badgeInfo = resolveSelectBadgeColors(opt, theme.isDark);

  ctx.save();

  if (badgeInfo.isBadge && badgeInfo.bg) {
    // Yalnızca belirgin bir renk rozeti atanmış seçeneklerde renkli hap çiz
    const pad = 6;
    const pillH = 22;
    const pillY = y + (height - pillH) / 2;
    const pillW = Math.min(width - pad * 2 - 18, 180);

    if (pillW > 20) {
      ctx.fillStyle = badgeInfo.bg;
      ctx.beginPath();
      ctx.roundRect(x + pad, pillY, pillW, pillH, 4);
      ctx.fill();

      if (badgeInfo.border) {
        ctx.strokeStyle = badgeInfo.border;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      ctx.save();
      ctx.beginPath();
      ctx.rect(x + pad + 6, pillY, pillW - 12, pillH);
      ctx.clip();

      ctx.fillStyle = badgeInfo.fg || theme.canvas.cellText;
      ctx.font = `600 ${theme.fontSize - 1}px ${theme.fontFamily}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(opt.label, x + pad + 8, y + height / 2);
      ctx.restore();
    }
  } else {
    // Normal düzenlenebilir dropdown: Gri zemin YOK. Temiz hücre metni
    const textStartX = x + 8;
    const maxTextW = Math.max(0, width - 26);

    ctx.save();
    ctx.beginPath();
    ctx.rect(textStartX, y, maxTextW, height);
    ctx.clip();

    ctx.fillStyle = theme.canvas.cellText;
    ctx.font = `500 ${theme.fontSize}px ${theme.fontFamily}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(opt.label, textStartX, y + height / 2);
    ctx.restore();
  }

  // Sağ taraftaki zarif açılır ok ikonu (▼)
  if (width > 36) {
    const arrowX = x + width - 12;
    const arrowY = y + height / 2;
    ctx.fillStyle =
      isSelected || isHovered
        ? theme.dom.accentColor
        : theme.isDark
        ? '#8E8E93'
        : '#AEAEB2';
    ctx.beginPath();
    ctx.moveTo(arrowX - 3.5, arrowY - 2);
    ctx.lineTo(arrowX + 3.5, arrowY - 2);
    ctx.lineTo(arrowX, arrowY + 2.5);
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}
