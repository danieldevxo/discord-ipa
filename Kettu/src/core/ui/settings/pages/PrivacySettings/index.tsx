import { getLarpSettings } from "@core/larp";

export default function PrivacySettings() {
    const Component = getLarpSettings();
    if (!Component) return null;
    return <Component />;
}
