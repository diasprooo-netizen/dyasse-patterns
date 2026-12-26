import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'

export default defineConfig([
  ...nextVitals,
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
  // The Next 16 lint preset adds React compiler diagnostics not enforced by
  // Next 14. Preserve visibility on existing code without rewriting payment,
  // login, consent and UI state as part of the framework security migration.
  // Rules of Hooks, dependency checks and all other new rules stay enabled.
  { files: ['app/academy/complete/page.tsx'], rules: { 'react-hooks/error-boundaries': 'warn' } },
  { files: ['app/admin/funnel/page.tsx','components/ui/sidebar.tsx'], rules: { 'react-hooks/purity': 'warn' } },
  { files: [
    'app/admin/pdf-bulk-upload/page.tsx','components/admin/review-moderation.tsx',
    'components/checkout-account-choice.tsx','components/cookieless-analytics.tsx',
    'components/gumroad-checkout-link.tsx','components/product-reviews.tsx',
    'components/support-chat.tsx','components/ui/carousel.tsx','components/ui/use-mobile.tsx',
    'context/CartContext.tsx','context/FavoritesContext.tsx','hooks/use-mobile.ts',
  ], rules: { 'react-hooks/set-state-in-effect': 'warn' } },
])
