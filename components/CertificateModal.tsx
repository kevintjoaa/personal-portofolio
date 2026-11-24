'use client';

import { useEffect, useRef, useState, useCallback, memo } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  issuer: string;
  date: string;
  pdfUrl?: string;
  category?: string;
  credentialId?: string;
}

declare global {
  interface Window {
    pdfjsLib?: any;
  }
}

// Individual PDF Page Canvas Component (prevents timing issues and handles clean rerendering)
const PdfPageCanvas = memo(function PdfPageCanvas({
  pdfDoc,
  pageNum,
  zoomScale,
}: {
  pdfDoc: any;
  pageNum: number;
  zoomScale: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const renderTaskRef = useRef<any>(null);
  const [pageRendering, setPageRendering] = useState<boolean>(true);

  useEffect(() => {
    let active = true;
    const canvas = canvasRef.current;
    if (!canvas || !pdfDoc) return;

    (async () => {
      try {
        setPageRendering(true);
        const page = await pdfDoc.getPage(pageNum);
        if (!active) return;

        // Cancel previous render task if still running on this canvas
        if (renderTaskRef.current) {
          try {
            renderTaskRef.current.cancel();
          } catch (_) {}
        }

        const unscaledViewport = page.getViewport({ scale: 1.0 });
        const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1000;
        // Available width inside modal dialog (up to ~920px)
        const maxAvailableWidth = Math.min(screenWidth - 48, 920);
        const baseScale = Math.min(maxAvailableWidth / unscaledViewport.width, 1.4);
        const targetScale = Math.min(Math.max(baseScale * zoomScale, 0.5), 2.5);
        const viewport = page.getViewport({ scale: targetScale });

        const context = canvas.getContext('2d');
        if (!context) return;

        const outputScale = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
        canvas.width = Math.floor(viewport.width * outputScale);
        canvas.height = Math.floor(viewport.height * outputScale);
        canvas.style.width = Math.floor(viewport.width) + 'px';
        canvas.style.height = Math.floor(viewport.height) + 'px';

        const transform = outputScale !== 1 ? [outputScale, 0, 0, outputScale, 0, 0] : null;

        const renderTask = page.render({
          canvasContext: context,
          transform: transform,
          viewport: viewport,
        });
        renderTaskRef.current = renderTask;

        await renderTask.promise;
        if (!active) return;
        setPageRendering(false);
      } catch (err: any) {
        if (!active) return;
        if (err?.name !== 'RenderingCancelledException') {
          console.error(`Error rendering page ${pageNum}:`, err);
        }
        setPageRendering(false);
      }
    })();

    return () => {
      active = false;
      if (renderTaskRef.current) {
        try {
          renderTaskRef.current.cancel();
        } catch (_) {}
      }
    };
  }, [pdfDoc, pageNum, zoomScale]);

  return (
    <div className="cert-modal-canvas-page-wrapper">
      <div className="relative">
        <canvas ref={canvasRef} className="cert-modal-page-canvas" />
        {pageRendering && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/10 backdrop-blur-[2px] rounded-md">
            <div className="cert-modal-spinner" style={{ width: 28, height: 28 }} />
          </div>
        )}
      </div>
      <div className="text-center text-xs text-white/60 mt-2 font-mono select-none">
        — {pageNum} —
      </div>
    </div>
  );
});

export default function CertificateModal({
  isOpen,
  onClose,
  title,
  issuer,
  date,
  pdfUrl,
  category,
  credentialId,
}: CertificateModalProps) {
  const { language, t } = useLanguage();
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [pdfDoc, setPdfDoc] = useState<any>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [zoomScale, setZoomScale] = useState<number>(1.0);

  // Load PDF.js from self-hosted vendor directory
  const loadPdfJs = useCallback((): Promise<any> => {
    return new Promise((resolve, reject) => {
      if (typeof window === 'undefined') return;

      if (window.pdfjsLib) {
        resolve(window.pdfjsLib);
        return;
      }

      const existingScript = document.querySelector('script[src="/vendor/pdfjs/pdf.min.js"]');
      if (existingScript) {
        existingScript.addEventListener('load', () => {
          if (window.pdfjsLib) {
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = '/vendor/pdfjs/pdf.worker.min.js';
            resolve(window.pdfjsLib);
          } else {
            reject(new Error('PDF.js failed to initialize'));
          }
        });
        existingScript.addEventListener('error', () => reject(new Error('Failed to load PDF.js script')));
        return;
      }

      const script = document.createElement('script');
      script.src = '/vendor/pdfjs/pdf.min.js';
      script.async = true;
      script.onload = () => {
        if (window.pdfjsLib) {
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = '/vendor/pdfjs/pdf.worker.min.js';
          resolve(window.pdfjsLib);
        } else {
          reject(new Error('PDF.js failed to initialize'));
        }
      };
      script.onerror = () => reject(new Error('Failed to load PDF.js script'));
      document.body.appendChild(script);
    });
  }, []);

  // Fetch and parse PDF document safely via ArrayBuffer
  useEffect(() => {
    if (!isOpen || !pdfUrl) {
      setIsLoading(false);
      setLoadError(false);
      setPdfDoc(null);
      setNumPages(0);
      return;
    }

    let active = true;
    setIsLoading(true);
    setLoadError(false);
    setPdfDoc(null);
    setNumPages(0);

    (async () => {
      try {
        const pdfjs = await loadPdfJs();
        if (!active) return;

        // Fetch binary ArrayBuffer directly so browser/IDM never triggers an auto-download
        const res = await fetch(pdfUrl, {
          headers: {
            'X-Requested-With': 'XMLHttpRequest',
          },
        });

        if (!res.ok) {
          throw new Error('Failed to load PDF file');
        }

        const buffer = await res.arrayBuffer();
        if (!active) return;

        const loadingTask = pdfjs.getDocument({
          data: buffer,
        });

        const doc = await loadingTask.promise;
        if (!active) return;

        setPdfDoc(doc);
        setNumPages(doc.numPages);
        setIsLoading(false);
      } catch (err) {
        if (!active) return;
        console.error('Error loading certificate PDF:', err);
        setLoadError(true);
        setIsLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [isOpen, pdfUrl, loadPdfJs]);

  // Handle body scroll lock, Escape key, and focus management
  useEffect(() => {
    if (!isOpen) return;

    previousActiveElementRef.current = document.activeElement as HTMLElement;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);

      if (previousActiveElementRef.current && typeof previousActiveElementRef.current.focus === 'function') {
        previousActiveElementRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  const handleZoomIn = () => {
    setZoomScale((prev) => Math.min(prev + 0.2, 2.0));
  };

  const handleZoomOut = () => {
    setZoomScale((prev) => Math.max(prev - 0.2, 0.6));
  };

  const handleResetZoom = () => {
    setZoomScale(1.0);
  };

  if (!isOpen) return null;

  return (
    <div
      className="cert-modal-overlay"
      onClick={onClose}
      role="presentation"
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-modal-title"
        className="cert-modal-dialog"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="cert-modal-header">
          <div className="cert-modal-header-info">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {category && (
                <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--color-accent-bg)] text-[var(--color-accent)]">
                  {category}
                </span>
              )}
              {date && (
                <span className="text-xs font-semibold text-[var(--text-muted)] flex items-center gap-1.5">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {date}
                </span>
              )}
              {credentialId && (
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-[var(--bg-secondary)] text-[var(--text-muted)]">
                  ID: {credentialId}
                </span>
              )}
            </div>

            <h3 id="cert-modal-title" className="cert-modal-title">
              {title}
            </h3>

            <p className="cert-modal-issuer">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0 text-[var(--color-accent)]">
                <path d="M3 21h18M5 21V7l8-4v18M13 21V3l6 3v15" />
              </svg>
              <span>{issuer}</span>
            </p>
          </div>

          {/* Action buttons & Close */}
          <div className="cert-modal-actions">
            {pdfUrl && (
              <>
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-modal-action-btn"
                  title={t('certificate_modal.open_in_tab', 'Open in Tab')}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  <span className="hidden sm:inline">
                    {t('certificate_modal.open_in_tab', 'Open in Tab')}
                  </span>
                </a>

                {/* Explicit Download button: Only downloads when clicked */}
                <a
                  href={pdfUrl}
                  download
                  className="cert-modal-action-btn bg-[var(--color-accent)] text-white border-[var(--color-accent)] hover:opacity-90"
                  title={t('certificate_modal.download', 'Download')}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span className="hidden sm:inline">
                    {t('certificate_modal.download', 'Download')}
                  </span>
                </a>
              </>
            )}

            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              className="cert-modal-close-btn"
              aria-label={t('certificate_modal.close_aria', 'Close certificate preview')}
              title={t('certificate_modal.close', 'Close (Esc)')}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Modal Body / PDF Canvas Viewer Area */}
        <div className="cert-modal-body">
          {isLoading ? (
            <div className="cert-modal-loading">
              <div className="cert-modal-spinner" />
              <p className="text-sm font-medium text-[var(--text-secondary)] mt-4">
                {t('certificate_modal.loading', 'Loading certificate document...')}
              </p>
            </div>
          ) : loadError ? (
            <div className="cert-modal-empty-state">
              <div className="w-16 h-16 rounded-full bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--color-accent)] mb-4">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                {t('certificate_modal.error_title', 'Unable to Load Preview Directly')}
              </h4>
              <p className="text-sm text-[var(--text-secondary)] max-w-md text-center mb-5">
                {t(
                  'certificate_modal.error_desc',
                  'The file request could not be processed. You can open or download the document directly:'
                )}
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-modal-action-btn"
                >
                  {t('certificate_modal.open_in_tab', 'Open in Tab')}
                </a>
                <a
                  href={pdfUrl}
                  download
                  className="cert-modal-action-btn bg-[var(--color-accent)] text-white border-[var(--color-accent)]"
                >
                  {t('certificate_modal.download', 'Download')}
                </a>
              </div>
            </div>
          ) : pdfDoc && numPages > 0 ? (
            <div className="w-full h-full flex flex-col">
              {/* Toolbar Controls */}
              <div className="cert-modal-toolbar">
                <div className="cert-modal-toolbar-group">
                  <span className="font-semibold text-xs sm:text-sm text-[var(--text-primary)]">
                    {numPages} {t('certificate_modal.pages', 'Pages')}
                  </span>
                </div>

                <div className="cert-modal-toolbar-group">
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    className="cert-modal-tool-btn"
                    title={t('certificate_modal.zoom_out', 'Zoom Out')}
                    disabled={zoomScale <= 0.6}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetZoom}
                    className="text-xs font-semibold px-2.5 py-1 rounded bg-[var(--bg-secondary)] border border-[var(--border-primary)] hover:border-[var(--color-accent)] transition-colors text-[var(--text-primary)]"
                    title={t('certificate_modal.reset_zoom', 'Reset Zoom')}
                  >
                    {Math.round(zoomScale * 100)}%
                  </button>
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    className="cert-modal-tool-btn"
                    title={t('certificate_modal.zoom_in', 'Zoom In')}
                    disabled={zoomScale >= 2.0}
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Scrollable Canvas Container rendering pages cleanly */}
              <div className="cert-modal-canvas-wrapper">
                {Array.from({ length: numPages }, (_, idx) => (
                  <PdfPageCanvas
                    key={`${pdfUrl}-p${idx + 1}`}
                    pdfDoc={pdfDoc}
                    pageNum={idx + 1}
                    zoomScale={zoomScale}
                  />
                ))}
              </div>

              {/* Responsive helper footer */}
              <div className="cert-modal-footer-note">
                <p className="text-xs text-[var(--text-secondary)] flex items-center justify-between gap-2 flex-wrap">
                  <span className="flex items-center gap-1.5">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-[var(--color-accent)]">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="16" x2="12" y2="12" />
                      <line x1="12" y1="8" x2="12.01" y2="8" />
                    </svg>
                    <span>
                      {t(
                        'certificate_modal.footer_note',
                        'Official verified PDF document preview. Use the action buttons above to open in a new tab or download the file.'
                      )}
                    </span>
                  </span>
                  <span className="flex items-center gap-3">
                    <a
                      href={pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--color-accent)] font-medium hover:underline text-xs"
                    >
                      {t('certificate_modal.open_in_tab', 'Open in Tab')} &rarr;
                    </a>
                  </span>
                </p>
              </div>
            </div>
          ) : (
            <div className="cert-modal-empty-state">
              <div className="w-16 h-16 rounded-full bg-[var(--bg-secondary)] flex items-center justify-center text-[var(--text-muted)] mb-4">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="9" y1="15" x2="15" y2="15" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-[var(--text-primary)] mb-2">
                {t('certificate_modal.empty_title', 'Certificate File Not Uploaded')}
              </h4>
              <p className="text-sm text-[var(--text-secondary)] max-w-md text-center">
                {t(
                  'certificate_modal.empty_desc',
                  'This certificate document has not been uploaded to the public/certificates/ directory yet.'
                )}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
