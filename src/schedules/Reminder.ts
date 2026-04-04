import { Schedule, ScheduledTask } from "@flint.js/core"
import type { ExampleBotClient } from "../index.js"
import { TextChannel } from "@fluxerjs/core"
import ms from "ms"

interface ReminderData {
    messageId: string
    userId: string
    guildId: string
    channelId: string
    reminder: string
}

export default class Reminder extends Schedule<ReminderData> {

    constructor() {
        super("reminder")
    }

    async run(client: ExampleBotClient, task: ScheduledTask<ReminderData>) {

        const guild = client.guilds.get(task.data.guildId)
        if (!guild) return

        const member = await guild?.fetchMember(task.data.userId).catch(() => null)
        if (!member) return

        const channel = guild.channels.get(task.data.channelId) as TextChannel | undefined
        if (!channel) return

        const message = await channel.messages.fetch(task.data.messageId).catch(() => null)
        const reminder = `You asked me \`${ms(Date.now() - new Date(task.createdAt).getTime(), { long: true })}\` ago to remind you: ${task.data.reminder}`

        if (message) {
            await message.reply({ content: reminder })
            return
        } else {
            await channel.send({ content: `<@${task.data.userId}> ` + reminder })
            return
        }

    }
}
