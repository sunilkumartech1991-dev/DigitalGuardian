# Contact form email — support@digitalfraudsafe.in

The **Contact us** page sends mail through the API to **support@digitalfraudsafe.in**. Replies use the visitor's email (Reply-To header).

---

## 1. Create the mailbox (GoDaddy)

1. Log in to [GoDaddy](https://www.godaddy.com) → **My Products**
2. **digitalfraudsafe.in** → **Email** (Microsoft 365 / Professional Email / Workspace Email)
3. Create mailbox: **support@digitalfraudsafe.in**
4. Set a strong password — you need it for SMTP below

If you don't have email on the domain yet, add **GoDaddy Professional Email** or **Microsoft 365** for the domain first.

---

## 2. GoDaddy SMTP settings

**Microsoft 365 / GoDaddy Professional Email** (most common):

```env
CONTACT_SMTP_HOST=smtp.office365.com
CONTACT_SMTP_PORT=587
CONTACT_SMTP_USE_SSL=true
CONTACT_SMTP_USERNAME=support@digitalfraudsafe.in
CONTACT_SMTP_PASSWORD=your-mailbox-password
```

**Legacy GoDaddy Workspace Email** (cPanel):

```env
CONTACT_SMTP_HOST=smtpout.secureserver.net
CONTACT_SMTP_PORT=587
CONTACT_SMTP_USE_SSL=true
```

If login fails with `535 Authentication unsuccessful`:

1. Sign in at [GoDaddy Email](https://email.godaddy.com) or Outlook with **support@digitalfraudsafe.in** and confirm the password.
2. If MFA is on, create an **app password** in Microsoft account security settings and use that for `CONTACT_SMTP_PASSWORD`.
3. In GoDaddy → **Email & Office** → **Manage** → ensure SMTP AUTH is allowed for the mailbox.

Some home/office networks block outbound SMTP (ports 587/465). Test from the Oracle VM if local sends time out.

---

## 3. Apply on the Oracle VM

```bash
cd /opt/digitalguardian
nano .env.staging
# Add CONTACT_SMTP_* lines above (keep existing POSTGRES_PASSWORD, AUTH_JWT_SECRET, etc.)

docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging up -d --build api
```

Only the **api** container needs restart for SMTP changes; rebuild **web** after contact page UI updates:

```bash
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging up -d --build
```

---

## 4. Test

### API (from VM or PC)

```bash
curl -s -X POST https://api.digitalfraudsafe.in/api/v1/public/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"you@gmail.com","subject":"General inquiry","message":"Hello from curl test"}'
```

Expected: `{"message":"Your message was sent..."}`

Check inbox: **support@digitalfraudsafe.in**

### Website

1. Open https://www.digitalfraudsafe.in/contact
2. Fill form → **Send message**
3. Confirm success banner and email in inbox

---

## 5. Before SMTP is configured

If `CONTACT_SMTP_PASSWORD` is empty, the API returns **503** and the form shows:

> Contact email is not configured yet. Please email support@digitalfraudsafe.in directly.

The page still displays **support@digitalfraudsafe.in** for manual contact.

---

## 6. Security notes

- Never commit `CONTACT_SMTP_PASSWORD` to git
- Rate limit: **5 submissions per IP per day**
- From address is always **support@digitalfraudsafe.in** (not spoofable from the form)

---

## 7. Troubleshooting

| Issue | Fix |
|-------|-----|
| 503 CONTACT_EMAIL_NOT_CONFIGURED | Set `CONTACT_SMTP_HOST` and `CONTACT_SMTP_PASSWORD` in `.env.staging`, restart api |
| 502 EMAIL_SEND_FAILED | Wrong password, port, or GoDaddy SMTP blocked — try port 465 |
| Email not in inbox | Check spam; verify mailbox exists in GoDaddy |
| CORS error in browser | API CORS must include https://www.digitalfraudsafe.in (already in staging) |

---

## Related

- Contact page: `web/src/app/contact/page.tsx`
- API endpoint: `POST /api/v1/public/contact`
- Config section: `ContactEmail` in `appsettings.json`
- Welcome templates: [templates/WELCOME_MESSAGE.md](./templates/WELCOME_MESSAGE.md)
