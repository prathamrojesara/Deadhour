/**
 * AWS Amplify configuration.
 *
 * In production this file is overridden by the `amplify_outputs.json` that
 * Amplify Gen 2/Gen 3 generates at deploy time.  For the demo (no backend
 * connected) we fall back to localStorage-only state so the app works fully
 * in-browser without any AWS account.
 *
 * To wire a real Amplify Gen 2 backend:
 *   1. Run `npx ampx sandbox` in the project root.
 *   2. Import the generated `amplify_outputs.json` and pass it to
 *      `Amplify.configure(outputs)` in main.tsx.
 */

// Only configure Amplify if real backend outputs are available at runtime.
// The app works fully in localStorage-only demo mode without any AWS backend.
export function tryConfigureAmplify(): boolean {
  try {
    // __AMPLIFY_OUTPUTS__ is injected by Amplify Gen 3 CI at build time.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const outputs = (window as any).__AMPLIFY_OUTPUTS__
    if (!outputs) return false

    // Dynamic import so aws-amplify is never evaluated unless outputs exist,
    // preventing initialisation errors in demo/local mode.
    import('aws-amplify').then(({ Amplify }) => {
      Amplify.configure(outputs)
    }).catch((_e: unknown) => { /* ignore */ })

    return true
  } catch (_e: unknown) {
    // No backend configured — demo mode runs fine.
    return false
  }
}
