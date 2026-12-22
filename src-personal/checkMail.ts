// "Ergebnis per E-Mail erhalten" under the KI-Check result. Off until the config is complete.
// To enable: fill every field below and in mailProvider.ts, set enabled: true, rebuild.
// The form, the privacy sentence on the check and the sections on /datenschutz/ and /en/privacy/ all read
// from here, so they cannot drift apart. A missing field fails the build.
//
// What leaves the browser, and only after the visitor submits the form: the email address,
// the stage and the advice shown on screen. Never the individual answers.
//
// Provider setup (Brevo, decided 18 Dec 2026 on issue #21):
// - one double opt-in form for the result list; its POST endpoint goes into `action`
// - text attributes for stage, advice and language; their names go into `fields`
// - a second list for occasional new analyses, offered as an unticked checkbox in the same
//   form; the checkbox name and value come from the form's list-selection field
// - an automation that sends the result once the address is confirmed and deletes contacts
//   that are only on the result list after `retentionDays`
import { mailProvider, missingProviderFields } from './mailProvider';

export const checkMail = {
  enabled: false,
  action: '',                    // POST endpoint from the provider's embedded-form code
  fields: {
    email: 'EMAIL',
    stage: '',                   // text attribute, filled with e.g. "3 · Erste Vorhaben"
    advice: '',                  // text attribute, filled with the advice shown on screen
    lang: '',                    // text attribute, 'de' or 'en'
    updates: '',                 // name of the checkbox for occasional new analyses
  },
  updatesValue: '',              // value that checkbox sends (e.g. the second list's ID)
  since: '',                     // month the form went live, 'YYYY-MM', shown as the privacy pages' date
  retentionDays: 30,             // result-only contacts are deleted after this many days
  provider: mailProvider,
};

if (checkMail.enabled) {
  const f = checkMail.fields;
  const missing = [
    !checkMail.action && 'action',
    !f.email && 'fields.email',
    !f.stage && 'fields.stage',
    !f.advice && 'fields.advice',
    !f.lang && 'fields.lang',
    !f.updates && 'fields.updates',
    !checkMail.updatesValue && 'updatesValue',
    !(checkMail.retentionDays > 0) && 'retentionDays',
    !/^\d{4}-\d{2}$/.test(checkMail.since) && 'since (YYYY-MM)',
    ...missingProviderFields(),
  ].filter(Boolean);
  if (missing.length) throw new Error(`checkMail enabled but missing: ${missing.join(', ')}`);
}

// "Stand" / "Last updated" on both privacy pages: the month the form went live, else the last text change.
export function privacyDate(locale: 'de' | 'en') {
  const month = checkMail.enabled ? checkMail.since : '2026-10';
  return new Intl.DateTimeFormat(locale === 'de' ? 'de-DE' : 'en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${month}-01T00:00:00Z`));
}
