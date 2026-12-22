// Email capture for the landscape report. Off until a provider is chosen.
// To enable: fill every field below and in mailProvider.ts, set enabled: true, rebuild.
// The privacy policy section and the form both read from here, so they cannot drift apart.
// The provider must send a double opt-in confirmation (required in Germany).
import { mailProvider, missingProviderFields } from './mailProvider';

export const reportGate = {
  enabled: false,
  // Form endpoint from the provider's embedded-form code (POST).
  action: '',
  // Name of the field the provider expects for the address, e.g. 'EMAIL'.
  emailField: 'EMAIL',
  provider: mailProvider,
};

if (reportGate.enabled) {
  const missing = [!reportGate.action && 'action', ...missingProviderFields()].filter(Boolean);
  if (missing.length) throw new Error(`reportGate enabled but missing: ${missing.join(', ')}`);
}
