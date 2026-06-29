import PupuIcon from "@assets/icons/kettu.png";
import { findAssetId } from "@lib/api/assets";
import { registerSection } from "@ui/settings";

// Kept only so legacy imports keep resolving; this icon is no longer rendered
// anywhere user-visible.
export { PupuIcon };

export default function initSettings() {
    // A single, inconspicuous entry in Discord's settings. Everything else the
    // mod used to add (plugins, themes, fonts, developer, addon browser, the
    // branded "Kettu" page) is intentionally gone.
    registerSection({
        name: "Privacy Settings",
        items: [
            {
                key: "PRIVACY_SETTINGS",
                title: () => "Privacy Settings",
                icon: findAssetId("ic_eye_24px") ?? findAssetId("LockIcon"),
                render: () => import("@core/ui/settings/pages/PrivacySettings"),
            }
        ]
    });
}
