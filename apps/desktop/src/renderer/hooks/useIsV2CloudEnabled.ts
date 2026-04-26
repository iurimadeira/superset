import { useV2LocalOverrideStore } from "renderer/stores/v2-local-override";

/**
 * Returns effective v2 state: remote PostHog flag AND local override.
 * Also returns the raw remote flag so the toggle can be shown conditionally.
 *
 * Fork: PostHog gating bypassed — v2 is always considered enabled remotely so
 * the fork build doesn't depend on upstream's feature-flag service. The local
 * `forceV1` override (and the VersionToggle that uses isRemoteV2Enabled) still
 * works as expected.
 */
export function useIsV2CloudEnabled() {
	const remoteV2Enabled = true;
	const forceV1 = useV2LocalOverrideStore((s) => s.forceV1);

	return {
		/** The effective value — use this wherever you previously checked the flag directly. */
		isV2CloudEnabled: remoteV2Enabled && !forceV1,
		/** Whether the remote PostHog flag is on (for showing the toggle). */
		isRemoteV2Enabled: remoteV2Enabled,
	};
}
