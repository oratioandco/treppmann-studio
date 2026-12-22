// The one email provider behind every form on treppmann.de (report, KI-Check result).
// Fill it once, from the provider's data processing agreement (DPA). The privacy
// policy reads these fields directly, so the page always names who sends the mail.
// Chosen on 18 Dec 2026: Brevo (EU-based, double opt-in). Fill in once the DPA is signed.
export const mailProvider = {
  name: '',        // e.g. 'Brevo'
  company: '',     // legal entity and postal address, from the provider's DPA
  privacyUrl: '',
  // One sentence on third-country transfers, from the DPA, in each language; both '' if EU-only.
  transfersDe: '',
  transfersEn: '',
};

export function missingProviderFields() {
  return [
    !mailProvider.name && 'provider.name',
    !mailProvider.company && 'provider.company',
    !mailProvider.privacyUrl && 'provider.privacyUrl',
    !!mailProvider.transfersDe !== !!mailProvider.transfersEn && 'provider.transfersDe/transfersEn (fill both or neither)',
  ].filter(Boolean) as string[];
}
