/**
 * PDF Navigation Utilities
 * 
 * Helper functions to navigate to specific pages in the TCCD Study Guide PDF
 */

/**
 * PDF Page Offset
 * The TCCD Study Guide PDF has 15 pages before the actual content starts (page 1).
 * We need to add this offset to match the page numbers referenced in questions.
 */
const PDF_PAGE_OFFSET = 15;

/**
 * Navigate to a specific page in the PDF viewer
 * Opens in current window - use for main navigation
 * 
 * @param navigate - React Router navigate function
 * @param page - Page number to jump to (1-based, as shown in Study Guide)
 * @param newWindow - If true, opens in new window instead of navigating
 * 
 * @example
 * import { navigateToPDFPage } from '../utils/pdfNavigation';
 * 
 * // In a component
 * const navigate = useNavigate();
 * navigateToPDFPage(navigate, 42);  // Navigate to page 42
 * navigateToPDFPage(navigate, 42, true);  // Open page 42 in new window
 */
export const navigateToPDFPage = (navigate: any, page: number, newWindow: boolean = false) => {
  const actualPage = page + PDF_PAGE_OFFSET;
  
  if (newWindow) {
    // Open in new window/tab to preserve quiz state
    openPDFInNewWindow(page);
  } else {
    // Navigate within app
    navigate(`/pdf?page=${actualPage}`);
  }
};

/**
 * Create a link to a specific PDF page
 * 
 * @param page - Page number to jump to (1-based, as shown in Study Guide)
 * @returns URL string
 * 
 * @example
 * const link = getPDFPageLink(42);
 * // Returns: "/pdf?page=57" (42 + 15 offset)
 */
export const getPDFPageLink = (page: number): string => {
  const actualPage = page + PDF_PAGE_OFFSET;
  return `/pdf?page=${actualPage}`;
};

/**
 * Open PDF in new window/tab with specific page
 * 
 * @param page - Page number to jump to (1-based, as shown in Study Guide)
 * 
 * @example
 * openPDFInNewWindow(42);  // Opens PDF at actual page 57 in new tab
 */
export const openPDFInNewWindow = (page?: number) => {
  if (page) {
    const actualPage = page + PDF_PAGE_OFFSET;
    const url = `/typo3-certified-developer-3rd-edition-en.pdf#page=${actualPage}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  } else {
    window.open('/typo3-certified-developer-3rd-edition-en.pdf', '_blank', 'noopener,noreferrer');
  }
};
