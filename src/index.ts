import { App } from '@slack/bolt';
import { config } from 'dotenv';

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`<@${event.user}> welcome to our channel, how you doing?`);
        }
    });

    //feature 1:
    app.message('Advent', async ({ message, say }) => {
        if (message.subtype || message.channel !== process.env.CHANNEL_ID) {
            return;
        };
        await say(`Did someone say Advent? The best YSWS?`);
    });

    //feature 2:
    app.command('/info', async ({ ack, respond, command }) => {
        await ack();

        await respond({
            response_type: 'ephemeral',
            text: `Hey <@${command.user_id}>!
            
About Me,
I'm your friendly Slack Welcome Bot, designed to make this channel a little more welcoming and fun!

What can I do?
- Welcome new members to the community.
- Respond to a hidden secret codeword!!!
- Provide information through the \`/info\` command. 

It was made for the Advent YSWS,
so checkout <#${process.env.ADVENT_CHANNEL_ID}>`
        })
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('bot running');
})();