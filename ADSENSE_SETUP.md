# Dyasse Shop — AdSense & Offerwall activation

These safeguards are intentionally **off** until your AdSense account is approved and the correct consent-management solution is configured. The site does not generate fake publisher IDs, serve third-party CPA ads or put advertisements in checkout.

## 1. Publisher identity and site verification

In Vercel → Dyasse production environment variables, set:

| Name | Example shape | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` | `ca-pub-<16 digits>` | Outputs `google-adsense-account` metadata and identifies the script |
| `ADSENSE_PUBLISHER_ID` | `pub-<same 16 digits>` | Makes `/ads.txt` return the authoritative Google line |
| `NEXT_PUBLIC_ADSENSE_ENABLED` | `false` until approved | Gates loading of Google ad scripts |
| `NEXT_PUBLIC_ADSENSE_CMP_READY` | `false` until verified | Prevents scripts running before consent preparation |
| `NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE` | optional numeric slot ID | Shows fixed-height mid-article/lesson ads |
| `NEXT_PUBLIC_ADSENSE_SLOT_FOOTER` | optional numeric slot ID | Reserved optional editorial-footer slot |

**There are no default publisher identifiers.** A configured account ID alone can publish the Google verification metadata without turning ads on. Set `ADSENSE_PUBLISHER_ID` separately: /ads.txt remains 404 until it contains a valid real ID.

## 2. Consent and account approval

1. Have AdSense approve the site. Confirm Google's site setup and policies and ensure the pages comply with applicable local laws.
2. In AdSense → Privacy & messaging, publish **Google CMP** (or another Google-certified IAB TCF CMP) for the EEA, UK and Switzerland. Audit behavior before ad scripts run; existing analytics consent preferences are **not** a replacement for the advertising CMP.
3. In AdSense, create ad units and use their real numeric slot IDs. Restrict **Auto ads** to exclude checkout, account, legal, and private Academy pages, or keep Auto ads disabled. Our script loader itself runs only on the seven public guide routes and other public educational routes (/guides/*, 6 public lessons).
4. Set `NEXT_PUBLIC_ADSENSE_CMP_READY=true` **only after** the CMP is configured and tested, then set `NEXT_PUBLIC_ADSENSE_ENABLED=true`. Redeploy Vercel to apply environment changes.
5. Check `https://dyasse.com/ads.txt` returns `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0` exactly, and verify the `google-adsense-account` meta tag and page fetch status. Ads can remain empty until Google fills them.

## 3. Offerwall

Google's **Offerwall** is created and published in the AdSense Privacy & messaging dashboard, with frequency, audience, and allowed pages determined there. A Google AdSense script being present does **not** automatically publish an Offerwall, and the site does not implement a homemade reward wall or subscriptions. For the free Academy, keep instructional accessibility clear and do not block users from agreed free access.

## 4. Operational constraints

- The client ID and `pub-` ID are distinct strings (though their 16 digits match).
- This integration never makes an eligibility or approval guarantee.
- Recheck Lighthouse/Core Web Vitals and ads.txt after enabling. Ads are disabled in preview and while required flags are false.
- Keep `images.unoptimized: true` to avoid former Vercel HTTP 402 image optimization charges.
- Use `dyasse@gmail.com` or configure `NEXT_PUBLIC_SUPPORT_EMAIL` with the genuinely monitored support address.
