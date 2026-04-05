import { buildTimestamp, TimestampStyles } from "@flint.js/utils"
import { ExampleBotClient } from "../../index.js"
import { defineCommand } from "@flint.js/core"

export default defineCommand({
    name: "reminder",
    description: "Create a new reminder",
    category: "Misc",
    aliases: ["r"],
    cooldown: "5 seconds",
    args: [
        { id: "duration", type: "StringValue" },
        { id: "reminder", type: "string", match: "rest" },
    ] as const,

    async execute(client: ExampleBotClient, message, args) {

        if (!args?.duration) {
            return message.reply("Please provide a duration")
        }

        if (!args?.reminder) {
            return message.reply("Please provide a reminder")
        }

        const data = {
            runAt: new Date(Date.now() + args.duration),
            data: {
                messageId: message.id,
                channelId: message.channel!.id,
                userId: message.author.id,
                guildId: message.guild!.id,
                reminder: args.reminder
            }
        }
        const reminder = await client.scheduleHandler.create("reminder", data)

        return message.reply(`Reminder created. You will be reminded ${buildTimestamp(data.runAt, TimestampStyles.RelativeTime)}`)
    }

})
