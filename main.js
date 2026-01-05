require("dotenv").config();
const arasBot = require("./app/arasBot.js");

const token = process.env.TELEGRAM_TOKEN;
const option = {
  polling: true,
};

// untuk memanggil fungsi yang ada di arasBot
console.log("Running ArasBot...");

const ArasBot = new arasBot(token, option);

const main = () => {
  console.log("Checking feature...");

  ArasBot.getSticker();
  ArasBot.getHalo();
  ArasBot.getFollow();
  ArasBot.getQuote();
  ArasBot.getNews();
  ArasBot.getMarket();
  ArasBot.getHelp();
  console.log("feature ready");
};

main();
console.log("Bot is ready now");
