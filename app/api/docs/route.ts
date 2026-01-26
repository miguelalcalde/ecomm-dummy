import { ApiReference } from "@scalar/nextjs-api-reference"
import { openApiSpec } from "@/lib/api/openapi"

export const GET = ApiReference({
  content: openApiSpec,
  theme: "none",
  pageTitle: "E-Commerce API Docs",
  forceDarkModeState: "light",
  hideDarkModeToggle: true,
  withDefaultFonts: false,
  customCss: `
    /* Base colors matching app design tokens */
    :root {
      /* Text colors */
      --scalar-color-1: #000000;
      --scalar-color-2: #171717;
      --scalar-color-3: #6b7280;
      --scalar-color-accent: #000000;
      
      /* Background colors */
      --scalar-background-1: #ffffff;
      --scalar-background-2: #fafafa;
      --scalar-background-3: #e5e7eb;
      --scalar-background-accent: #000000;
      
      /* Border */
      --scalar-border-color: #d1d5db;
      
      /* Sidebar */
      --scalar-sidebar-background-1: #fafafa;
      --scalar-sidebar-color-1: #000000;
      --scalar-sidebar-color-2: #171717;
      --scalar-sidebar-color-active: #000000;
      --scalar-sidebar-item-hover-background: #e5e7eb;
      --scalar-sidebar-item-active-background: #e5e7eb;
      
      /* Buttons */
      --scalar-button-1: #000000;
      --scalar-button-1-hover: #171717;
      --scalar-button-1-color: #ffffff;
      
      /* Typography */
      --scalar-font: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      --scalar-font-code: ui-monospace, SFMono-Regular, 'SF Mono', Menlo, monospace;
      
      /* Radius for a cleaner look */
      --scalar-radius: 6px;
      --scalar-radius-lg: 8px;
    }
    
    /* Hide the Powered by Scalar watermark */
    .darklight-reference-promo,
    .scalar-api-reference__footer,
    [class*="powered-by"],
    a[href*="scalar.com"]:has(svg) {
      display: none !important;
    }
  `,
})
