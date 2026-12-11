// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import React from 'react';
import { render, fireEvent, screen } from '@testing-library/react';
import { PdfPreviewModalOverlay } from '../../src/datagrid/overlays/PdfPreviewModalOverlay';
import { appleDark } from '../../src/datagrid/theme/presets/appleDark';
import { enUS } from '../../src/datagrid/i18n/locales/enUS';

describe('PdfPreviewModalOverlay Component', () => {
  it('renders document title and closes on Escape key', () => {
    const onClose = vi.fn();
    render(
      <PdfPreviewModalOverlay
        modal={{ url: 'https://example.com/specs/report.pdf', title: 'Annual Report' }}
        theme={appleDark}
        locale={enUS}
        onClose={onClose}
      />
    );

    expect(screen.getByText('Annual Report')).toBeDefined();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes when clicking the backdrop overlay', () => {
    const onClose = vi.fn();
    const { container } = render(
      <PdfPreviewModalOverlay
        modal={{ url: 'https://example.com/file.pdf', title: 'Spec' }}
        theme={appleDark}
        locale={enUS}
        onClose={onClose}
      />
    );

    fireEvent.click(container.firstElementChild as HTMLElement);
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
