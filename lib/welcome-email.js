// Welcome email sent by api/subscribe.js after someone joins the list.
// Kept outside api/ so Vercel doesn't serve it as an endpoint.

const SITE = 'https://www.betryd.com';
const INSTAGRAM = 'https://www.instagram.com/betryd.studio/';
const SUPPORT = 'support@betryd.com';

const INK = '#120d0f';
const MUTED = '#6b6266';
const RULE = '#e6e3e0';
const PAPER = '#f4f3f1';
const FONT = "'Helvetica Neue', Helvetica, Arial, sans-serif";

// What people on the list get, as promised on the sign-up page
const PERKS = [
  ['Early access', 'Get in before the public launch.'],
  ['Exclusive rewards', 'Perks for people on the list, sent to this inbox.'],
  ['Launch news', 'We’ll email you the moment we go live.'],
];

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

/**
 * @param {{ name?: string, siteUrl?: string }} options
 *   name: what the person typed in the Name field (may be empty)
 *   siteUrl: where images load from; only changed for local previews
 * @returns {{ subject: string, html: string, text: string }}
 */
export function welcomeEmail({ name = '', siteUrl = SITE } = {}) {
  const firstName = name.trim().split(/\s+/)[0] || '';
  const heading = firstName ? `You’re on the list, ${escapeHtml(firstName)}.` : 'You’re on the list.';
  const year = new Date().getFullYear();

  const subject = 'You’re on the Betryd Studio list';
  const preheader = 'Early access, exclusive rewards and launch news are on their way.';

  const perkRows = PERKS.map(
    ([title, body], i) => `
              <tr>
                <td style="padding:16px 0; ${i ? `border-top:1px solid ${RULE};` : ''} font-family:${FONT};">
                  <div style="font-size:16px; line-height:1.4; font-weight:700; color:${INK};">${title}</div>
                  <div style="margin-top:2px; font-size:15px; line-height:1.5; color:${MUTED};">${body}</div>
                </td>
              </tr>`,
  ).join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light">
<title>${subject}</title>
<style>
  @media (max-width: 480px) {
    .px { padding-left: 24px !important; padding-right: 24px !important; }
    .h1 { font-size: 30px !important; }
  }
</style>
</head>
<body style="margin:0; padding:0; background:${PAPER};">
<div style="display:none; max-height:0; overflow:hidden; opacity:0; color:${PAPER};">${preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${PAPER};">
  <tr>
    <td align="center" style="padding:32px 12px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px; background:#ffffff;">

        <tr>
          <td align="center" class="px" style="padding:40px 40px 32px; border-bottom:1px solid ${RULE};">
            <a href="${SITE}" style="text-decoration:none;"><img src="${siteUrl}/logo-black.png" width="60" height="49" alt="Betryd Studio" style="display:block; width:60px; height:49px; border:0;"></a>
          </td>
        </tr>

        <tr>
          <td class="px" style="padding:44px 40px 0; font-family:${FONT}; color:${INK};">
            <h1 class="h1" style="margin:0; font-size:36px; line-height:1.1; font-weight:800; letter-spacing:-1px;">${heading}</h1>
            <p style="margin:18px 0 0; font-size:17px; line-height:1.6;">Thanks for signing up to Betryd Studio. We’re getting ready to launch, and you’ll hear from us first.</p>
          </td>
        </tr>

        <tr>
          <td class="px" style="padding:28px 40px 0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:2px solid ${INK}; border-bottom:1px solid ${RULE};">${perkRows}
            </table>
          </td>
        </tr>

        <tr>
          <td class="px" style="padding:32px 40px 48px; font-family:${FONT};">
            <p style="margin:0 0 18px; font-size:16px; line-height:1.6; color:${INK};">Until then, follow along on Instagram.</p>
            <table role="presentation" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="background:${INK};">
                  <a href="${INSTAGRAM}" style="display:inline-block; padding:15px 28px; font-family:${FONT}; font-size:15px; font-weight:700; color:#ffffff; text-decoration:none;">Follow @betryd.studio</a>
                </td>
              </tr>
            </table>
          </td>
        </tr>

        <tr>
          <td class="px" style="padding:28px 40px 32px; background:${INK}; font-family:${FONT}; font-size:13px; line-height:1.7; color:#bdb5b9;">
            <div style="font-size:15px; font-weight:800; color:#ffffff;">Betryd Studio</div>
            <div style="margin-top:6px;">Questions? Email <a href="mailto:${SUPPORT}" style="color:#ffffff;">${SUPPORT}</a></div>
            <div style="margin-top:14px;">You’re getting this because you signed up at <a href="${SITE}" style="color:#ffffff;">betryd.com</a>. To stop these emails, write to <a href="mailto:${SUPPORT}?subject=Unsubscribe" style="color:#ffffff;">${SUPPORT}</a>.</div>
            <div style="margin-top:14px;">© ${year} Betryd Studio</div>
          </td>
        </tr>

      </table>
    </td>
  </tr>
</table>
</body>
</html>`;

  const text = [
    'BETRYD STUDIO',
    '',
    firstName ? `You’re on the list, ${firstName}.` : 'You’re on the list.',
    '',
    'Thanks for signing up to Betryd Studio. We’re getting ready to launch, and you’ll hear from us first.',
    '',
    ...PERKS.map(([title, body]) => `- ${title}: ${body}`),
    '',
    `Until then, follow along on Instagram: ${INSTAGRAM}`,
    '',
    '—',
    `Questions? Email ${SUPPORT}`,
    `You’re getting this because you signed up at betryd.com. To stop these emails, write to ${SUPPORT}.`,
    `© ${year} Betryd Studio`,
  ].join('\n');

  return { subject, html, text };
}
