# @capgo/capacitor-stripe-pay

Take card payments, Apple Pay and Google Pay in your Capacitor app with Stripe's native Payment Sheet, using the latest Stripe SDKs.

<a href="https://capgo.app/?ref=plugin_stripe_pay"><img src="https://capgo.app/readme-banner.svg?repo=Cap-go/capacitor-stripe-pay" alt="Capgo - Build Capacitor apps with AI, ship updates instantly" /></a>

<div align="center">
  <p><b>Capgo</b>: push fixes to your Capacitor users in minutes, build signed iOS and Android apps without a Mac, and roll back in one click.</p>
  <h2><a href="https://capgo.app/register/?ref=plugin_stripe_pay">➡️ Get started for free</a></h2>
  <p>14-day unlimited free trial. No credit card required</p>
</div>

> 🤖 **Building with an AI coding agent?** Install [Capgo skills](https://capgo.app/skills/?ref=plugin_stripe_pay) so Claude Code, Codex, Cursor, Copilot, or Gemini CLI know how to install and use `@capgo/capacitor-stripe-pay` in your Capacitor app: `npx skills add Cap-go/capgo-skills`. Then ask your agent: *"Add @capgo/capacitor-stripe-pay to my Capacitor app and wire it up."* [Agent setup guides](https://capgo.app/agents/?ref=plugin_stripe_pay) · [Hosted MCP](https://capgo.app/docs/ai/mcp/?ref=plugin_stripe_pay)

<p align="center">
  <img src="https://raw.githubusercontent.com/Cap-go/capacitor-stripe-pay/main/.github/assets/readme-hero.webp" alt="@capgo/capacitor-stripe-pay for Capacitor apps" width="300" />
</p>

## Built and maintained with AI

We build, improve and fix our plugins with heavy use of AI, so issues usually get fixed in under a day and pull requests get feedback the same day. A human still reviews, tests and merges 50+ pull requests daily.

- Most plugin issues get a fix pull request the same day, often within a couple of hours, and are usually resolved in one to two days.
- Every pull request goes through our AI review system, usually within minutes.
- Our AI pre-checks tests, code review, conventions and security, then a human reviews, tests and merges.
- A human, Martin, reviews, tests and merges 50+ pull requests every day.
- In the last 90 days, 95% of plugin issues were resolved.

[Learn more about how we build with AI](https://capgo.app/docs/plugins/ai-engineering/)

## Key features

- **Payment Sheet**: `createPaymentSheet()` and `presentPaymentSheet()` for a complete checkout UI.
- **Payment Flow**: `createPaymentFlow()`, `presentPaymentFlow()` and `confirmPaymentFlow()` to pick a method first and confirm later.
- **Apple Pay**: `isApplePayAvailable()`, `createApplePay()` and `presentApplePay()`, plus `updateApplePaySheet()` on iOS.
- **Google Pay**: `isGooglePayAvailable()`, `createGooglePay()` and `presentGooglePay()`.
- **Events and React**: loaded, completed, canceled and failed listeners, plus a React provider.
- **Platforms**: iOS, Android and Web. Web uses Stripe.js, with the Payment Request Button for Apple Pay and Google Pay. For store subscriptions, use `@capgo/native-purchases`.

Capacitor plugin for Stripe Payment Sheet, Apple Pay, and Google Pay on iOS and Android. Maintained by Capgo with the latest Stripe SDKs and fixes from the community fork.

> **Subscriptions:** For App Store / Play Store subscriptions, use [`@capgo/native-purchases`](https://capgo.app/docs/plugins/native-purchases/) instead of this plugin.

## Why this plugin

This plugin is a maintained fork of [@capacitor-community/stripe](https://github.com/capacitor-community/stripe). Capgo split the community project into focused packages, each with its own docs, example app, and CI.

We track open issues and pull requests in the community repository, merge relevant fixes into our repos, and ship them on current Stripe SDKs. Our goal is to be more reactive than the community maintainers when bugs land or platforms change.

This package covers **Payment Sheet, Apple Pay, and Google Pay**.

If you use the community package today, this is the maintained upgrade path from the community package.

## Documentation

The most complete documentation is available here: https://capgo.app/docs/plugins/stripe-pay/

## Compatibility

| Plugin version | Capacitor compatibility | Maintained |
| -------------- | ----------------------- | ---------- |
| v9.*.* | v9.*.* | ✅ |
| v8.*.* | v8.*.* | On demand |
| v7.*.*         | v7.*.*                  | On demand  |

> **Note:** The major version of this plugin follows the major version of Capacitor. Use the version that matches your Capacitor installation (e.g., plugin v9 for Capacitor 9). Only the latest major version is actively maintained.

## Migrating from v8 to v9

v9 of `@capgo/capacitor-stripe-pay` targets Capacitor 9. Update Capacitor and this plugin together, then sync the native projects:

```bash
npm install @capacitor/core@^9.0.0 @capacitor/cli@^9.0.0 @capacitor/ios@^9.0.0 @capacitor/android@^9.0.0 @capgo/capacitor-stripe-pay@^9.0.0
npx cap sync
```

Capacitor 9 needs Node.js 24+, iOS 16+ (Xcode 27) and Android minSdk 26 / compileSdk 37. Follow the official [Capacitor 9 update guide](https://capacitorjs.com/docs/updating/9-0) for the app side changes.

No plugin API was removed: the JavaScript API of v9 is the same as v8.

## Install

You can use our AI-Assisted Setup to install the plugin. Add the Capgo skills to your AI tool using the following command:

```bash
npx skills add https://github.com/cap-go/capacitor-skills --skill capacitor-plugins
```

Then use the following prompt:

```text
Use the `capacitor-plugins` skill from `cap-go/capacitor-skills` to install the `@capgo/capacitor-stripe-pay` plugin in my project.
```

If you prefer Manual Setup, install the plugin by running the following commands and follow the platform-specific instructions below:

```bash
# Install (choose one)
npm install @capgo/capacitor-stripe-pay
pnpm add @capgo/capacitor-stripe-pay
yarn add @capgo/capacitor-stripe-pay
bun add @capgo/capacitor-stripe-pay

# Then sync Capacitor (choose one)
npx cap sync
pnpm exec cap sync
yarn cap sync
bunx cap sync
```

## Platform setup

1. Create a [Stripe account](https://dashboard.stripe.com/register) and obtain your publishable key.
2. On your backend, create PaymentIntents or SetupIntents and return the `clientSecret` to your app.
3. Call `Stripe.initialize({ publishableKey })` once at app startup before any other Stripe API.
4. Configure Apple Pay and Google Pay in the Stripe Dashboard and native projects as described in the [Capgo docs](https://capgo.app/docs/plugins/stripe-pay/).

## Usage

```ts
import { Stripe } from '@capgo/capacitor-stripe-pay';

await Stripe.initialize({ publishableKey: 'pk_test_...' });

await Stripe.createPaymentSheet({
  paymentIntentClientSecret: 'pi_..._secret_...',
  merchantDisplayName: 'My Store',
});

const result = await Stripe.presentPaymentSheet();
console.log(result.paymentResult);
```

## API

<!-- capgo-related-plugins:start -->
## Related Capgo Plugins

### Looking for a smaller, single-purpose plugin?

If you only need one isolated capability from this plugin without the full feature set:

- [`@capgo/capacitor-pay`](https://github.com/Cap-go/capacitor-pay) ([docs](https://capgo.app/docs/plugins/pay/)) — Focused alternative if you only need Triggering native Apple Pay (iOS) and Google Pay (Android) payment sheets. Processor-agnostic native Apple Pay & Google Pay (`isPayAvailable`/`requestPayment`) that works with any payment gateway (Adyen, Braintree, Square, Checkout.com, or custom backend) without bundling the Stripe SDK.

### Complementary Capgo plugins

- [`@capgo/capacitor-stripe-terminal`](https://github.com/Cap-go/capacitor-stripe-terminal) ([docs](https://capgo.app/docs/plugins/stripe-terminal/)) — Stripe Terminal in-person payments via Bluetooth/USB card readers and Tap to Pay. Use for point-of-sale / in-person card readers alongside online checkout in `capacitor-stripe-pay`.
- [`@capgo/capacitor-stripe-identity`](https://github.com/Cap-go/capacitor-stripe-identity) ([docs](https://capgo.app/docs/plugins/stripe-identity/)) — Stripe Identity document & selfie verification sheet. Stripe KYC verification sibling to `capacitor-stripe-pay`.
- [`@capgo/native-purchases`](https://github.com/Cap-go/capacitor-native-purchases) ([docs](https://capgo.app/docs/plugins/native-purchases/)) — Apple StoreKit & Google Play Billing in-app purchases and subscriptions. Required for digital goods/subscriptions sold inside iOS & Android apps (whereas `capacitor-stripe-pay` and `capacitor-pay` are for physical goods & external services).

<!-- capgo-related-plugins:end -->

<docgen-index>

* [`initialize(...)`](#initialize)
* [`handleURLCallback(...)`](#handleurlcallback)
* [`getPluginVersion()`](#getpluginversion)
* [Interfaces](#interfaces)

</docgen-index>

<docgen-api>
<!--Update the source file JSDoc comments and rerun docgen to update the docs below-->

### initialize(...)

```typescript
initialize(opts: StripeInitializationOptions) => Promise<void>
```

| Param      | Type                                                                                |
| ---------- | ----------------------------------------------------------------------------------- |
| **`opts`** | <code><a href="#stripeinitializationoptions">StripeInitializationOptions</a></code> |

--------------------


### handleURLCallback(...)

```typescript
handleURLCallback(opts: StripeURLHandlingOptions) => Promise<void>
```

iOS Only

| Param      | Type                                                                          |
| ---------- | ----------------------------------------------------------------------------- |
| **`opts`** | <code><a href="#stripeurlhandlingoptions">StripeURLHandlingOptions</a></code> |

--------------------


### getPluginVersion()

```typescript
getPluginVersion() => Promise<{ version: string; }>
```

Get the native Capacitor plugin version.

On web, resolves with `{ version: 'web' }`.

On a native binary built before this method existed (9.1.0), the call rejects with
code `UNIMPLEMENTED`: treat that as a plugin version older than 9.1.0.
A binary without this plugin also rejects with `UNIMPLEMENTED`, so check
`Capacitor.isPluginAvailable('Stripe')` first: when it returns `false`, the
binary has no plugin version and every Stripe method fails.

**Returns:** <code>Promise&lt;{ version: string; }&gt;</code>

**Since:** 9.1.0

--------------------


### Interfaces


#### StripeInitializationOptions

| Prop                 | Type                | Description                                       |
| -------------------- | ------------------- | ------------------------------------------------- |
| **`publishableKey`** | <code>string</code> |                                                   |
| **`stripeAccount`**  | <code>string</code> | Optional. Making API calls for connected accounts |


#### StripeURLHandlingOptions

| Prop      | Type                |
| --------- | ------------------- |
| **`url`** | <code>string</code> |

</docgen-api>
