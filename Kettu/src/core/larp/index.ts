import { createMMKVBackend, createStorage } from "@core/vendetta/storage";

import larpFactory from "./larpSource";

interface LarpInstance {
    onLoad?(): void;
    onUnload?(): void;
    settings: React.ComponentType<any>;
}

// Storage key is intentionally neutral so nothing on-disk reveals the mod.
const STORAGE_ID = "privacy-settings";

let instance: LarpInstance | null = null;

/**
 * Initializes the inlined privacy plugin. The plugin code is bundled directly
 * (see ./larpSource) — nothing is fetched or evaluated from a remote source.
 */
export async function initLarp(): Promise<() => void> {
    if (!instance) {
        try {
            const storage = await createStorage<Record<string, any>>(createMMKVBackend(STORAGE_ID));

            const scopedVendetta = {
                ...window.vendetta,
                plugin: {
                    id: STORAGE_ID,
                    manifest: { name: "Privacy Settings" },
                    storage,
                },
            };

            instance = larpFactory(scopedVendetta) as LarpInstance;
            instance.onLoad?.();
        } catch (e) {
            console.error("[PrivacySettings] failed to initialize", e);
        }
    }

    return () => {
        try {
            instance?.onUnload?.();
        } catch { /* no-op */ }
    };
}

/** Returns the React component rendering the privacy settings UI, if ready. */
export function getLarpSettings(): React.ComponentType<any> | null {
    return instance?.settings ?? null;
}
