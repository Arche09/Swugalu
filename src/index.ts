import { App } from '@slack/bolt';
import { config } from 'dotenv';

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});


(async () => {
    app.event("member_joined_channel", async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`<@${event.user}> Welcome to the domain, introduce yourself youngin`);
        }
    })

    app.message('meow', async ({ message, say }) => {
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`THIS IS MY DOMAIN, I SHALL BE THE ONLY CAT <@${message.user}>`);
  }
});

    app.message('crap', async ({ message, say }) => {
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`buddy no cuss words <@${message.user}>`);
  }
});

 app.message('shit', async ({ message, say }) => {
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`buddy no cuss words <@${message.user}>`);
  }
});

 app.message('fah', async ({ message, say }) => {
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`i see what you did there not swearing, good <@${message.user}>`);
  }
});

 app.message('Hello', async ({ message, say }) => {
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`Yo wsp <@${message.user}>`);
  }
});

    await app.start(process.env.PORT || 3000);

    app.logger.info('Swugalu is running!');
})();