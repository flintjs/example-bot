import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3"
import { Database, PrismaProvider } from "@flint.js/providers"
import type { LanguageKeys } from "./i18n/i18n.js"
import { LanguageHandler } from "@flint.js/i18n"
import { PrismaClient } from "@prisma/client"
import { Logger } from "@flint.js/logger"
import {
    AntilinkMonitor,
    BotPermissionsInhibitor,
    ChannelTypeInhibitor,
    UserPermissionsInhibitor,
    CommandHandler,
    FlintClient,
    InhibitorHandler,
    ListenerHandler,
    MonitorHandler,
    ScheduleHandler,
    JSONProvider,
    StatusType,
    FluxerClientOptions
} from "@flint.js/core"
import type { Schedules } from "./types.js"

import { config } from "./config.js"
import "dotenv/config"
import ms from "ms"

const adapter = new PrismaBetterSqlite3({
    url: process.env.DATABASE_URL
})
const prisma = new PrismaClient({ adapter })

export class ExampleBotClient extends FlintClient {

    i18n: LanguageHandler<LanguageKeys>
    scheduleHandler: ScheduleHandler<Schedules>
    settings: Database
    ms: typeof ms

    constructor(options: FluxerClientOptions = {}) {
        super({
            owners: config.owners
        }, {
            ...options,
            intents: 0,
            presence: {
                custom_status: {
                    text: "@flint.js/core !!"
                },
                status: StatusType.ONLINE
            }
        })

        this.ms = ms

        this.logger = new Logger({
            prefix: "Bot",
            debug: true,
            timestamp: true
        })

        this.settings = new Database(
            new PrismaProvider(prisma, "settings")
        )

        this.scheduleHandler = new ScheduleHandler<Schedules>(this, {
            directory: "./src/schedules",
            tickInterval: 1000,
            provider: this.settings.provider
        })

        this.commandHandler = new CommandHandler(this, {
            directory: "./src/commands",
            prefix: config.prefix,
            mentionPrefix: true
        })

        this.listenerHandler = new ListenerHandler(this, {
            directory: "./src/listeners"
        })

        this.inhibitorHandler = new InhibitorHandler(this, {
            directory: "./src/inhibitors",
            builtins: [
                new ChannelTypeInhibitor(),
                new UserPermissionsInhibitor(),
                new BotPermissionsInhibitor()
            ]
        })

        this.monitorHandler = new MonitorHandler(this, {
            directory: "./src/monitors",
            builtins: [
                new AntilinkMonitor()
            ]
        })

        this.i18n = new LanguageHandler<LanguageKeys>(this, {
            directory: "./src/languages",
            defaultLanguage: "en-US"
        })

        this.commandHandler
            .useLogger(this.logger)
            .useInhibitorHandler(this.inhibitorHandler)
            .useListenerHandler(this.listenerHandler)

    }

    public override async login(token: string) {
        await this.i18n.loadAll()
        await this.settings.init()
        await this.inhibitorHandler.loadAll()
        await this.listenerHandler.loadAll()
        await this.commandHandler.loadAll()
        await this.scheduleHandler.loadAll()
        return super.login(token)
    }

}

const client = new ExampleBotClient()
await client.login(process.env.TOKEN as string)
