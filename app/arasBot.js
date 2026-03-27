const TelegramBot = require("node-telegram-bot-api");
const commands = require("../libs/commands");
const { helpText, InvalidCommand } = require("../libs/constant");

class arasBot extends TelegramBot {
  constructor(token, options) {
    super(token, options);
    this.on("message", (data) => {
      console.log(
        `invalid command execute by => ${data.from.first_name} => ${data.text}`
      );

      const IsInCommand = Object.values(commands).some((keyword) =>
        keyword.test(data.text)
      );
      if (!IsInCommand) {
        this.sendMessage(data.from.id, InvalidCommand, {
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: "Panduan Pengguna",
                  callback_data: "go_to_help",
                },
              ],
            ],
          },
        });
      }
    });
    this.on("callback_query", (callback) => {
      const callbackName = callback.data;
      if (callbackName === "go_to_help") {
        this.sendMessage(callback.from.id, helpText);
        this.answerCallbackQuery(callback.id);
      }
    });
  }

  // fungsi respon stiker
  getSticker() {
    this.on("sticker", (data) => {
      console.log("Fitur Sticker digunakan oleh => " + data.from.first_name);

      this.sendMessage(data.from.id, data.sticker.emoji);
    });
  }

  // fungsi respon Halo
  getHalo() {
    this.onText(commands.halo, (data) => {
      console.log("Fitur Halo digunakan oleh => " + data.from.first_name);

      this.sendMessage(data.from.id, "Halo juga!");
    });
  }

  // Fungsi ambil kata user
  getFollow() {
    this.onText(commands.follow, (data, match) => {
      console.log("Fitur Follow digunakan oleh => " + data.from.first_name);

      this.sendMessage(data.from.id, `Kata-kata yang kamu ikuti: ${match[1]}`);
    });
  }

  // fungsi tampilkan Kutipan
  getQuote() {
    this.onText(commands.quote, async (data) => {
      console.log("Fitur Quote digunakan oleh => " + data.from.first_name);

      const quoteEndpoint = "https://api.kanye.rest/";
      try {
        const apicall = await fetch(quoteEndpoint);
        const { quote } = await apicall.json();

        this.sendMessage(data.from.id, `Quote: "${quote}"`);
      } catch (error) {
        console.error(error);
        this.sendMessage(data.from.id, "Maaf, coba lagi nanti");
      }
    });
  }

  // fungsi tampilkan Berita
  getNews() {
    this.onText(commands.news, async (data) => {
      console.log("Fitur News digunakan oleh => " + data.from.first_name);

      const newsEndpoint = "https://jakpost.vercel.app/api/category/indonesia";
      this.sendMessage(data.from.id, "Mohon tunggu sebentar...");
      try {
        const apiCall = await fetch(newsEndpoint);
        const response = await apiCall.json();
        const maxNews = 2;

        for (let i = 0; i <= maxNews; i++) {
          const news = response.posts[i];
          const { title, image, headline } = news;
          this.sendPhoto(data.from.id, image, {
            caption: `Judul: ${title}\nRingkasan: ${headline}`,
          });
        }
      } catch (error) {
        console.error(error);
        this.sendMessage(
          data.from.id,
          "Maaf, terjadi kesalahan saat mengambil berita"
        );
      }
    });
  }

  // fungsi menampilkan saham
  getMarket() {
    this.onText(commands.market, (data) => {
      console.log("Fitur Market digunakan oleh => " + data.from.first_name);
      const options = {
        reply_markup: {
          inline_keyboard: [
            [
              { text: "Apple (AAPL)", callback_data: "AAPL" },
              { text: "Tesla (TSLA)", callback_data: "TSLA" },
              { text: "Microsoft (MSFT)", callback_data: "MSFT" },
            ],
          ],
        },
      };
      this.sendMessage(
        data.from.id,
        "Pilih saham yang ingin dilihat datanya:",
        options
      );
    });

    this.on("callback_query", async (query) => {
      const symbol = query.data;
      if (["AAPL", "TSLA", "MSFT"].includes(symbol)) {
        const marketEndpoint = `https://api.stockdata.org/v1/data/quote?symbols=${symbol}&api_token=bxhrwVwAP9SXNg3Nbdc5AohyKhAzcBNF0n7QPhm6`;
        try {
          const apiCall = await fetch(marketEndpoint);
          const response = await apiCall.json();
          console.log(response);

          if (
            response.data &&
            Array.isArray(response.data) &&
            response.data.length > 0
          ) {
            const stock = response.data[0];
            const message = `${stock.name} (${stock.symbol}):\nHarga: ${stock.price} ${stock.currency}\nTerbuka: ${stock.price_open}\nTertinggi: ${stock.day_high}\nTerendah: ${stock.day_low}\nPerubahan: ${stock.day_change} (${stock.change_pct}%)\nVolume: ${stock.volume}`;
            this.sendMessage(query.from.id, message);
          } else {
            this.sendMessage(query.from.id, "Data saham tidak tersedia");
          }
        } catch (error) {
          console.error(error);
          this.sendMessage(
            query.from.id,
            "Maaf, terjadi kesalahan saat mengambil data pasar"
          );
        }
        this.answerCallbackQuery(query.id);
      }
    });
  }

  getHelp() {
    this.onText(commands.help, async (data) => {
      console.log("Fitur Help digunakan oleh => " + data.from.first_name);

      this.sendMessage(data.from.id, helpText);
    });
  }
}
module.exports = arasBot;