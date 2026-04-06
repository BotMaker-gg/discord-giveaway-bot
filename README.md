# Discord Giveaway Bot — Free Open-Source Alternative to GiveawayBot

A free, open-source Discord giveaway bot with button-based entries, timed draws, multiple winners, rerolls, and customizable embeds. A self-hostable, drop-in alternative to [GiveawayBot.party](https://giveawaybot.party/) with the same command structure — zero learning curve.

Built with [BotMaker.gg](https://botmaker.gg) — the AI-powered Discord bot builder.

## Try It Live

Join the [demo server](https://discord.gg/PgSvVbgtsM) to see the giveaway bot in action before installing.

## Features

- **Button-based entries** — Users click to enter, no reactions needed
- **Flexible time formats** — `30s`, `5m`, `2h`, `1d` or any combination
- **Multiple winners** — Set any number of winners per giveaway
- **Interactive setup** — `/gcreate` walks you through giveaway creation step-by-step
- **Quick start** — `/gstart 5m 2 Steam Code` for instant giveaways
- **Reroll winners** — Pick new winners from ended giveaways
- **Customizable embeds** — Set colors and entry button emojis per server
- **Permission-based** — Only users with Manage Guild can create/manage giveaways
- **Auto-draw** — Winners are automatically selected when the timer ends
- **Active giveaway listing** — See all running giveaways at a glance
- **SQLite database** — Persistent giveaway storage, survives bot restarts
- **Self-hosted** — Your data stays on your server

## Commands

| Command | Description |
|---------|-------------|
| `/gstart <time> <winners> <prize>` | Start a timed giveaway |
| `/gcreate` | Interactive giveaway setup with guided prompts |
| `/gend <giveaway_id>` | End a giveaway early and pick winners |
| `/greroll <giveaway_id>` | Reroll a new winner from an ended giveaway |
| `/gdelete <giveaway_id>` | Delete a giveaway without picking winners |
| `/glist` | List all active giveaways on the server |
| `/gsettings show` | Show current bot settings |
| `/gsettings set color <hex>` | Set giveaway embed color |
| `/gsettings set emoji <emoji>` | Set entry button emoji |
| `/ghelp` | Show all available commands |
| `/gabout` | Show bot information and stats |
| `/ginvite` | Get the bot invite link |

### Time Format Examples

| Input | Duration |
|-------|----------|
| `30s` | 30 seconds |
| `5m` | 5 minutes |
| `2h` | 2 hours |
| `1d` | 1 day |
| `3m` | 3 minutes |

## Quick Start

### 1. Create a Discord Bot

1. Go to the [Discord Developer Portal](https://discord.com/developers/applications)
2. Click **New Application** and name it (e.g. "Giveaway Bot")
3. Go to **Bot** tab and click **Reset Token** — copy the token
4. Enable **Message Content Intent** under Privileged Gateway Intents
5. Go to **OAuth2 > URL Generator**, select `bot` + `applications.commands`
6. Select permissions: `Send Messages`, `Embed Links`, `Read Message History`, `View Channels`, `Use External Emojis`
7. Copy the invite URL and add the bot to your server

### 2. Install and Run

```bash
git clone https://github.com/BotMaker-gg/discord-giveaway-bot.git
cd discord-giveaway-bot
npm install
```

Create a `.env` file:

```env
DISCORD_TOKEN=your_bot_token_here
GUILD_ID=your_server_id_here
```

Start the bot:

```bash
node src/index.js
```

### 3. Run Your First Giveaway

```
/gstart 5m 1 Steam Gift Card
```

This starts a 5-minute giveaway for a Steam Gift Card with 1 winner. Users click the button to enter, and the bot automatically draws a winner when the timer ends.

## Project Structure

```
src/
  index.js                        # Bot startup, command/event loader
  db.js                           # SQLite database (giveaway storage)
  commands/
    gstart.js                     # Quick start giveaway
    gcreate.js                    # Interactive giveaway setup (if present)
    gend.js                       # End giveaway early
    greroll.js                    # Reroll winners
    gdelete.js                    # Delete giveaway
    glist.js                      # List active giveaways
    gsettings.js                  # Server settings (color, emoji)
    ghelp.js                      # Help command
    gabout.js                     # Bot info
    ginvite.js                    # Bot invite link
  events/
    interactionCreate.js          # Button handler (giveaway entries)
  utils/
    format.js                     # Number formatting utilities
```

## How It Works

1. Host runs `/gstart 5m 2 Steam Code` or uses `/gcreate` for guided setup
2. Bot posts an embed with an entry button and countdown timer
3. Users click the button to enter — bot tracks entries in SQLite
4. When the timer expires, bot randomly selects winners and announces them
5. Host can `/gend` early, `/greroll` for new winners, or `/gdelete` to cancel

## Customization

This bot is fully open-source. Fork it and add:

- **Role requirements** — Only users with specific roles can enter
- **Bonus entries** — Extra entries for boosters, donators, or specific roles
- **Scheduled giveaways** — Start giveaways at a future date/time
- **DM notifications** — Notify winners via DM
- **Giveaway history** — View past giveaways and winners
- **Requirement checks** — Minimum account age, server join date, etc.
- **Multi-server support** — Run the same bot across multiple servers

Or use [BotMaker.gg](https://botmaker.gg) to add these features with AI — describe what you want in plain English and deploy in seconds.

## One-Click Deploy with BotMaker.gg

Don't want to self-host? Clone this bot on [BotMaker.gg](https://botmaker.gg) and get:

- **Free hosting** with one-click deploy
- **AI-powered customization** — add features by describing them
- **Web-based code editor** — modify the source in your browser
- **24/7 uptime** — no need to keep your computer running

[Clone this bot on BotMaker.gg](https://botmaker.gg/bots)

## Alternatives Comparison

| Feature | This Bot | GiveawayBot | GiveawayBoat |
|---------|----------|-------------|--------------|
| Price | **Free** | Free / Premium | Free / Premium |
| Open Source | **Yes** | No | No |
| Self-Hosted | **Yes** | No | No |
| Custom Code | **Yes** | No | No |
| Button Entries | Yes | Yes | Yes |
| Multiple Winners | Yes | Yes | Yes |
| Reroll | Yes | Yes | Yes |
| Custom Embeds | Yes | Premium | Premium |
| Bonus Entries | Add yourself | Premium | Premium |
| No vendor lock-in | **Yes** | No | No |

## Tech Stack

- [Discord.js](https://discord.js.org/) v14 — Discord API library
- [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) — Embedded database for giveaway persistence
- Node.js 18+ with ES modules

## License

MIT License — use it however you want.

## Links

- [Demo Server](https://discord.gg/PgSvVbgtsM) — Try the bot live
- [BotMaker.gg](https://botmaker.gg) — AI-powered Discord bot builder
- [Clone this bot](https://botmaker.gg/bots) — One-click deploy, no coding required
- [Discord.js Guide](https://discordjs.guide/) — Learn Discord bot development
