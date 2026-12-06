import type { ApplePayDefinitions } from './applepay/index.js';
import type { GooglePayDefinitions } from './googlepay/index.js';
import type { PaymentFlowDefinitions } from './paymentflow/index.js';
import type { PaymentSheetDefinitions } from './paymentsheet/index.js';

export * from './applepay/index.js';
export * from './googlepay/index.js';
export * from './paymentflow/index.js';
export * from './paymentsheet/index.js';
export * from './shared/index.js';

type StripeDefinitions = PaymentSheetDefinitions & PaymentFlowDefinitions & ApplePayDefinitions & GooglePayDefinitions;

export interface StripePlugin extends StripeDefinitions {
  initialize(opts: StripeInitializationOptions): Promise<void>;
  /**
   * iOS Only
   * @url https://stripe.com/docs/payments/3d-secure#return-url
   */
  handleURLCallback?(opts: StripeURLHandlingOptions): Promise<void>;

  /**
   * Get the native Capacitor plugin version.
   *
   * On web, resolves with `{ version: 'web' }`.
   *
   * On a native binary built before this method existed (9.1.0), the call rejects with
   * code `UNIMPLEMENTED`: treat that as a plugin version older than 9.1.0.
   * A binary without this plugin also rejects with `UNIMPLEMENTED`, so check
   * `Capacitor.isPluginAvailable('Stripe')` first: when it returns `false`, the
   * binary has no plugin version and every Stripe method fails.
   *
   * @returns Promise that resolves with the plugin version
   * @since 9.1.0
   */
  getPluginVersion(): Promise<{ version: string }>;
}

export interface StripeInitializationOptions {
  publishableKey: string;

  /**
   * Optional. Making API calls for connected accounts
   * @info https://stripe.com/docs/connect/authentication
   */
  stripeAccount?: string;
}

export interface StripeURLHandlingOptions {
  url: string;
}

export interface CapacitorStripeContext {
  stripe: StripePlugin;
  isApplePayAvailable: boolean;
  isGooglePayAvailable: boolean;
}
