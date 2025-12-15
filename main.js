require("dotenv").config();
const arasBot = require("./app/arasBot.js");

const token = process.env.TELEGRAM_TOKEN;
const option = {
  polling: true,
};
const ArasBot = new arasBot(token, option);
ArasBot.getSticker();
ArasBot.getHalo();
ArasBot.getFollow();
ArasBot.getQuote();
ArasBot.getNews();
ArasBot.getMarket();
