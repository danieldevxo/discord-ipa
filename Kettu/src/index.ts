import patchErrorBoundary from "@core/debug/patches/patchErrorBoundary";
import initFixes from "@core/fixes";
import { initLarp } from "@core/larp";
import initSettings from "@core/ui/settings";
import { initVendettaObject } from "@core/vendetta/api";
import { updateFonts } from "@lib/addons/fonts";
import { initThemes } from "@lib/addons/themes";
import { patchLogHook } from "@lib/api/debug";
import { injectFluxInterceptor } from "@lib/api/flux";
import { patchJsx } from "@lib/api/react/jsx";
import { logger } from "@lib/utils/logger";
import { patchSettings } from "@ui/settings";
import { initDebugger } from "@lib/api/debug";

import * as lib from "./lib";

export default async () => {
    // Load everything in parallel.
    //
    // Intentionally omitted vs. upstream: external plugin/repo fetching, remote
    // i18n fetching, and slash-command registration. Nothing is loaded from a
    // remote source — the privacy plugin is bundled inline (see @core/larp).
    await Promise.all([
        initThemes(),
        injectFluxInterceptor(),
        patchSettings(),
        patchLogHook(),
        patchJsx(),
        initVendettaObject(),
        initSettings(),
        initFixes(),
        patchErrorBoundary(),
        updateFonts(),
    ]).then(
        // Push them all to unloader
        u => u.forEach(f => f && lib.unload.push(f))
    );

    // The vendetta global is now ready; bring up the inlined privacy plugin.
    lib.unload.push(await initLarp());

    initDebugger();

    // Assign window object
    window.bunny = lib;

    logger.log("Ready");
};
