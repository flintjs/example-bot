import { defineListener, FlintClientListeners } from "@flint.js/core"
import { ExampleBotClient } from "../../index.js"

export default defineListener({
    event: FlintClientListeners.CommandMissingRequiredArgument,
    name: "commandMissingArgument",
    priority: 0,

    async execute(client: ExampleBotClient, { ctx, command, argument }) {
        const embed = {
            title: client.i18n.t("COMMAND_ARG_MISSING_EMBED_TITLE"),
            description: client.i18n.t("COMMAND_ARG_MISSING_EMBED_DESCRIPTION", {
                commandName: command.name,
                argument,
                usage: `${client.commandHandler.prefix}${client.commandHandler.getCommandUsage(command).usage}`,
            }),
        }
        await ctx.message.reply({ embeds: [embed] })
    }

})
