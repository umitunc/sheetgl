export type DocToastVariant = 'info' | 'danger';

let activeContainer: HTMLDivElement | null = null;

function getToastContainer(): HTMLDivElement {
  if (activeContainer && document.body.contains(activeContainer)) {
    return activeContainer;
  }
  const el = document.createElement('div');
  el.setAttribute('data-sheetgl-doc-toast-container', 'true');
  el.style.position = 'fixed';
  el.style.right = '20px';
  el.style.bottom = '20px';
  el.style.zIndex = '99999';
  el.style.display = 'flex';
  el.style.flexDirection = 'column';
  el.style.gap = '8px';
  el.style.pointerEvents = 'none';
  document.body.appendChild(el);
  activeContainer = el;
  return el;
}

export function showDocToast(message: string, variant: DocToastVariant = 'info'): void {
  if (typeof document === 'undefined') return;
  const container = getToastContainer();

  const toast = document.createElement('div');
  toast.textContent = message;
  toast.style.pointerEvents = 'auto';
  toast.style.padding = '10px 14px';
  toast.style.borderRadius = '10px';
  toast.style.fontSize = '13px';
  toast.style.fontWeight = '600';
  toast.style.fontFamily = 'system-ui, -apple-system, sans-serif';
  toast.style.color = '#ffffff';
  toast.style.backgroundColor = variant === 'danger' ? 'rgba(220, 38, 38, 0.95)' : 'rgba(24, 24, 27, 0.94)';
  toast.style.border = variant === 'danger'
    ? '1px solid rgba(248, 113, 113, 0.45)'
    : '1px solid rgba(255, 255, 255, 0.14)';
  toast.style.boxShadow = '0 10px 28px rgba(0, 0, 0, 0.35)';
  toast.style.backdropFilter = 'blur(8px)';
  toast.style.opacity = '0';
  toast.style.transform = 'translateY(8px)';
  toast.style.transition = 'opacity 160ms ease, transform 160ms ease';

  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
  });

  window.setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    window.setTimeout(() => {
      toast.remove();
    }, 180);
  }, 2600);
}
