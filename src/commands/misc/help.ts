import { ExampleBotClient } from "../../index.js"
import { defineCommand } from "@flint.js/core"
import { EmbedBuilder } from "@fluxerjs/core"
import { toCode } from "@flint.js/utils"

export default defineCommand({
    name: "help",
    description: "Help command",
    category: "Misc",
    aliases: ["h"],
    prefixes: ["-"],
    args: [
        {
            id: "command",
            type: "command",
            required: false
        }
    ] as const,

    generateCodeBlock(content: string): string {
        return `\`\`\`\n${content}\n\`\`\``
    },

    formatCommands(client: ExampleBotClient) {
        return client.commandHandler
            .getAll()
            .map((c) => `${c.name} - ${c.description}`).join("\n")
    },

    async execute(client, message, args) {

        let command = args?.command

        if (!command) {
            return await message.reply({
                content: this.generateCodeBlock(this.formatCommands(client))
            })
        }

        const usage = client.commandHandler.getCommandUsage(command)

        const optionals = [
            { name: "Prefixes", value: command.prefixes?.map(p => toCode(p)) },
            { name: "Aliases", value: command.aliases?.map(a => toCode(a)) },
            { name: "Usage", value: toCode(`${client.commandHandler.prefix}${usage.usage}`) },
            { name: "Flags", value: usage.flags.map(f => toCode(f)) },
            { name: "Options", value: usage.options.map(o => toCode(o)) },
            { name: "Permissions", value: client.commandHandler.resolveCommandPermissions(command.permissions) },
        ]

        let fields = []

        for (const option of optionals) {
            if (!option?.value?.length) continue
            fields.push({
                name: option.name,
                value: typeof option.value === "string" ? option.value : option.value.join(" | ")
            })
        }

        const embed = new EmbedBuilder()
            .setTitle(`${command.category} - ${command.name}`)
            .setDescription(command.description)
            .addFields(...fields)
            .setFooter({ text: "@flint.js" })
            .setTimestamp()

        return message.reply({ embeds: [embed] })

    }

})
