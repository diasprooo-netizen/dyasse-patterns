# Account recovery / local acceptance checklist

This is a local code change, not a live Supabase or email configuration change.

## Before an approved deployment

- Set a new random server-only DYASSE_AUTH_RECOVERY_SECRET of at least 32 bytes, consistently across application instances. Do not put this value into NEXT_PUBLIC_* env variables.
- In Supabase Authentication URL Configuration, allow the exact recovery redirect https://dyasse.com/auth/recovery-callback. Keep existing signup and Academy redirects.
- Confirm the Recovery email template uses the Supabase ConfirmationURL that completes the PKCE flow (not a custom token_hash link). Confirm the recovery email's expiry, delivery provider and rate limits.
- All recovery emails must be opened in the same browser which initiated recovery, because its Supabase PKCE verifier and signed pending cookie are required. A cookie-independent OTP option would need a separate design.
- The exact locked auth-js 2.70.0 sets the recovery PKCE verifier marker in resetPasswordForEmail and returns data.redirectType on code exchange. Recheck this compatibility and test with a sandbox project after auth library upgrades. Source: https://github.com/supabase/auth-js/blob/v2.70.0/src/GoTrueClient.ts
- Documentation: https://supabase.com/docs/reference/javascript/auth-resetpasswordforemail ; https://supabase.com/docs/guides/auth/sessions/pkce-flow
- Use an isolated HTTPS sandbox and an approved disposable account to test actual provider email delivery and redirect behavior before production. The canonical-host gate intentionally does not send mail from an unapproved preview host; tests mock the canonical origin, provider, and sessions. Do not weaken that gate for temporary previews.
- Confirm form POST requests arrive with the same serialized Origin; Vercel's trusted ingress must preserve the public origin when constructing Request.url.
- Provider-side recovery rate limits are required; the same-browser cookie cooldown is not a global anti-abuse mechanism.

## Security properties

Return destinations are local allowlisted paths, with constrained queries and no redirects to API/auth routes, external hosts, encoded path delimiters, or ambiguous paths. Sign-in, signup, sign-out, profile and password-recovery mutations check same-origin. Responses use generic errors, no-store and no-referrer. Recovery requires a signed 30-minute email-bound pending cookie, successful recovery-marked PKCE exchange, provider verification of the exact access token, and a signed 10-minute grant bound to verified user ID and session ID. There is no claim of a globally one-time application grant: normal browser completion clears it and requests global provider sign-out (refresh-session revocation), but short-lived access tokens and copied cookies have expiry limits. No passwords, provider error details, or recovery tokens are placed in UI return messages.

Run node scripts/test-auth-recovery.cjs for mock-only regression coverage. All fixture user identities, tokens, and network calls are synthetic. This is not an actual email-delivery or account reset test.
