import { App } from '@slack/bolt';
import { config } from "dotenv";

config();
const app=new App({
    token: process.env.SLACK_BOT_TOKEN,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});
(async () => {
    
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`<@${event.user}> has joined us. Greetings! Fret not, you're in safe hands. dm @theodd1isoutman56 if you need anything. I hope you enjoy your stay here! :DD`);
        }
    });

    app.event('member_left_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`<@${event.user}> has left us... So be it. Till we meet again!`);
        }
    });

    app.command('/coinflip', async ({ command, ack, respond }) => {
        await ack();
        const coin=Math.random() <0.5 ? 'heads' : 'tails';
        await respond(`your fate is.... ${coin}!`);
    });

    app.message('bill cipher', async ({message, say}) => {

        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {

            await say(`PSST <@${message.user}>, KEEP YOUR VOICE DOWN!! You're gonna blow my cover.`);
        }
        });

    await app.start(process.env.PORT || 3000);
    app.logger.info('this slack bot is running, you better go catch it! :D');
})();