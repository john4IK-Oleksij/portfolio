const allowedMessengers = ["telegram", "viber", "whatsapp", "email"];
export async function handler(event) {
  try {
    if (event.httpMethod !== "POST") {
      return {
        statusCode: 405,
        body: JSON.stringify({
          ok: false,
          message: "Method not allowed",
        }),
      };
    }
    const TOKEN = process.env.TELEGRAM_TOKEN;
    const CHAT_ID = process.env.TELEGRAM_CHAT_ID;
    if (!TOKEN || !CHAT_ID) {
      return {
        statusCode: 500,
        body: JSON.stringify({
          ok: false,
          message: "Server configuration error",
        }),
      };
    }
    const data = JSON.parse(event.body || "{}");
    const website = String(data.website || "").trim();
    const name = String(data.name || "")
      .trim()
      .slice(0, 100);
    const messenger = String(data.messenger || "")
      .trim()
      .toLowerCase();
    const contact = String(data.contact || "")
      .trim()
      .slice(0, 200);
    if (!name || !messenger || !contact) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          ok: false,
          message: "Missing required fields",
        }),
      };
    }
    if (name.length < 2) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          ok: false,
          message: "Invalid name",
        }),
      };
    }
    if (contact.length < 3) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          ok: false,
          message: "Invalid contact",
        }),
      };
    }
    if (website) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          ok: false,
          message: "Spam detected",
        }),
      };
    }
    if (!allowedMessengers.includes(messenger)) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          ok: false,
          message: "Invalid messenger",
        }),
      };
    }
    const message = `
🔥 Нова заявка
👤 Ім’я: ${name}
💬 Месенджер: ${messenger}
📞 Контакт: ${contact}
`;
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
        }),
      },
    );
    const telegramData = await telegramResponse.json();
    if (!telegramResponse.ok || !telegramData.ok) {
      console.error(telegramData);
      return {
        statusCode: 500,
        body: JSON.stringify({
          ok: false,
          message: "Telegram API error",
        }),
      };
    }
    return {
      statusCode: 200,
      body: JSON.stringify({
        ok: true,
      }),
    };
  } catch (error) {
    console.error(error);
    return {
      statusCode: 500,
      body: JSON.stringify({
        ok: false,
        message: "Internal server error",
      }),
    };
  }
}
