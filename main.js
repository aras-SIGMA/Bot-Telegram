require("dotenv").config();
const arasBot = require("./app/arasBot.js");

const token = process.env.TELEGRAM_TOKEN;
const option = {
  polling: true,
};

// untuk memanggil fungsi yang ada di arasBot
const ArasBot = new arasBot(token, option);
ArasBot.getSticker(); 
ArasBot.getHalo();
ArasBot.getFollow();
ArasBot.getQuote();
ArasBot.getNews();
ArasBot.getMarket();
