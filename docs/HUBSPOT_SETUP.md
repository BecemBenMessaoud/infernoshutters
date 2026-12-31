# HubSpot setup (Inferno Shutters website)

This site sends **all form leads** to **Formspree** (email notifications) and **HubSpot CRM** (contacts + notes). Glenn’s tracking script is installed in `index.html` (portal `247352385`).

## What the website does automatically

After a successful form submit:

1. **Formspree** receives the submission, including every field the visitor sent (quote requests also include UTM parameters, click ids, and the landing URL).
2. **HubSpot** creates or updates a **contact** by email. Quote requests that leave email blank are matched or created by phone instead. A **note** is added with the full form fields, UTMs, and form type (quote, contact, dealer, and so on).
3. If HubSpot rejects a custom property (for example it has not been created yet), the contact is saved again with the standard properties only. The note and the Formspree submission still contain the full payload, so the lead is not dropped.
4. A phone-only quote whose HubSpot sync fails is logged and the API still returns success, so the visitor reaches the thank-you page. Submissions that include an email still report a CRM error when HubSpot cannot save the contact.

Forms covered:

- Request a Quote (page + modal)
- Contact
- Become a Dealer
- Reservation
- Installation assessment / service call / wholesale (service modals)
- Footer newsletter is not synced here. It is sent to Formspree and HubSpot only after the person clicks the confirmation email.

## Required: Vercel environment variable

| Variable | Description |
|----------|-------------|
| `HUBSPOT_PRIVATE_APP_TOKEN` | Private app access token (server-only, **never** expose to the browser) |

Without this token, submissions still go to Formspree but **will not** sync to HubSpot (API returns success with `hubspot: skipped` only when token is missing in dev; in production you should always set the token).

Existing variables still required for protected forms:

- `RECAPTCHA_SECRET_KEY`
- `VITE_RECAPTCHA_SITE_KEY`

Newsletter confirmation also needs these server-only Production variables. Mail will not send until Resend has verified the domain `infernoshutters.com`.

| Variable | Description |
|----------|-------------|
| `NEWSLETTER_CONFIRM_SECRET` | Long random string that signs the confirmation link |
| `RESEND_API_KEY` | Resend API key |
| `NEWSLETTER_FROM_EMAIL` | `Inferno-Roll Shutters <info@infernoshutters.com>` |

After adding any of these variables, **redeploy** the Vercel project.

---

## Glenn / HubSpot admin checklist

### 1. Create a HubSpot private app

1. Log in to HubSpot → **Settings** (gear) → **Integrations** → **Private Apps**.
2. **Create a private app** (e.g. “Inferno Shutters Website”).
3. **Scopes** (minimum):
   - `crm.objects.contacts.read`
   - `crm.objects.contacts.write`
   - `crm.objects.notes.write`
   - `crm.objects.notes.read` (optional, for debugging)
4. Create the app and copy the **Access token**.
5. Send the token securely to your developer (or paste into Vercel yourself) as `HUBSPOT_PRIVATE_APP_TOKEN`.

### 2. Domains & tracking code

1. **Settings** → **Tracking & Analytics** → **Tracking code**.
2. Confirm portal ID **247352385** matches the script on the site.
3. Add / verify domains:
   - `www.infernoshutters.com`
   - `infernoshutters.com`
4. Keep HubSpot for CRM and tracking only. Do not submit `https://www.content.infernoshutters.com/sitemap.xml` in Search Console. The only sitemap Google should read is `https://www.infernoshutters.com/sitemap.xml`.
5. Leave leftover HubSpot landing pages unpublished. Permanent redirects send `www.content.infernoshutters.com` URLs to the matching pages on `https://www.infernoshutters.com`. The redirect map is in `docs/hubspot-url-redirects.csv`.

### 3. Optional contact properties for lead source and UTMs

Create these as custom contact properties (single-line text is enough) if you want them as filterable fields. Internal names must match exactly:

- `lead_source_self_reported` (the quote form's "How Did you hear about us" answer, including Instagram and LinkedIn)
- `utm_source`
- `utm_medium`
- `utm_campaign`
- `utm_content`
- `utm_term`
- `fbclid`
- `gclid`
- `landing_url`

Until those properties exist, HubSpot will reject them. The website retries without the custom fields and still stores every value on the contact note and in Formspree.

### 4. Verify CRM sync (after deploy)

1. Submit a **test quote** on the live site with a test email you control.
2. In HubSpot → **CRM** → **Contacts**, search for that email.
3. Open the contact → **Activity** / **Notes** — you should see a note titled with the form type and all field values.
4. Repeat for the **contact** form. For the footer newsletter, confirm the email first. Only the confirmed address should appear in HubSpot.

### 5. Sales & notifications (recommended)

1. **Settings** → **Users & Teams** — assign default **contact owners**.
2. **Automation** → **Workflows** — e.g. email sales when a new contact is created or when note contains “quote form”.
3. **Inbox** / **Conversations** — enable chat only if you want the HubSpot chat widget (optional; not required for form leads).

### 6. Privacy policy

Update the site **Privacy Policy** to mention HubSpot (analytics, cookies, CRM processing). Legal review if you serve EU/UK visitors (cookie consent may be required).

### 7. Optional: HubSpot marketing forms

The site keeps **your existing form design**. Leads are synced via API, not embedded HubSpot forms. If Glenn later wants native HubSpot form analytics per form, we can add **form GUID** mapping — not required for CRM contacts + notes.

---

## Troubleshooting

| Symptom | Likely cause |
|---------|----------------|
| Form works but user sees CRM error | Invalid/expired private app token, missing scopes, or HubSpot rejected an email-bearing contact |
| Phone-only quote succeeds but no contact | HubSpot refused a contact without email. The API still returns 200 and the lead is in Formspree. Check function logs. |
| No contact in HubSpot | Token not set in Vercel Production or not redeployed |
| Contact created, no note | Missing `crm.objects.notes.write` scope |
| UTMs missing as contact fields but present on the note | Custom properties from section 3 have not been created. The retry saved the contact without them. |
| Duplicate contacts | Same email merges into one contact. Phone-only leads match on the exact phone value. |

Check **Vercel** → **Deployments** → **Functions** → `api/submit-form` logs for HubSpot API errors.
