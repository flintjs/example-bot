import { Language } from "@flint.js/i18n"

export default class enUS extends Language {
    constructor() {
        super("en-US")
        this.language = {
            DEFAULT: (key) => `${key} has not been localized for ${this.name} yet.`,
            CLIENT_READY: "Logged in as {username}",
            INHIBITOR_PERMISSIONS_EMBED_TITLE: "Missing Permissions",
            INHIBITOR_USER_PERMISSIONS_EMBED_DESCRIPTION: "You don't have the required permissions to execute this command",
            INHIBITOR_BOT_PERMISSIONS_EMBED_DESCRIPTION: "I don't have the required permissions to execute this command",
            INHIBITOR_BOT_PERMISSIONS_EMBED_FIELD_TITLE: "Missing",
            INHIBITOR_DISABLED_EMBED_TITLE: "Disabled",
            INHIBITOR_DISABLED_EMBED_DESCRIPTION: "This command is currently disabled",
            INHIBITOR_COOLDOWN_EMBED_TITLE: "Cooldown",
            INHIBITOR_COOLDOWN_EMBED_DESCRIPTION: "⏱️ You can run this command again in `{remaining}`",
            INHIBITOR_OWNER_ONLY_EMBED_TITLE: "Owner only",
            INHIBITOR_OWNER_ONLY_EMBED_DESCRIPTION: "This command is restricted to owners only",
            PINGING: "Pinging...",
            COMMAND_ARG_MISSING_EMBED_TITLE: "Missing Argument",
            COMMAND_ARG_MISSING_EMBED_DESCRIPTION: "Argument `{argument}` is required for `{commandName}`\nUsage: `{usage}`",
        }
    }
}
