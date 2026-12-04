import { karuselContact } from "@/data/salonContacts";

export function GET() {
  const chatUrl = `viber://chat/?number=${encodeURIComponent(karuselContact.tel)}`;

  return new Response(
    `<!doctype html>
<html lang="ru">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <title>Открыть Viber</title>
    <style>
      body {
        display: grid;
        place-items: center;
        min-height: 100dvh;
        margin: 0;
        background: #17191b;
        color: #eaf1f8;
        font-family: system-ui, sans-serif;
      }
      main {
        box-sizing: border-box;
        width: min(100% - 32px, 360px);
        padding: 32px 28px;
        border: 1px solid #2e3744;
        border-radius: 20px;
        background: #20262c;
        text-align: center;
      }
      .brand {
        margin: 0 0 24px;
        font-size: 20px;
        font-weight: 800;
      }
      .chat-icon {
        display: grid;
        place-items: center;
        width: 56px;
        height: 56px;
        margin: 0 auto 18px;
        border-radius: 50%;
        background: rgb(52 195 255 / 16%);
        font-size: 26px;
      }
      h1 {
        margin: 0 0 8px;
        font-size: 21px;
        font-weight: 800;
      }
      .description {
        margin: 0 0 26px;
        color: #a4afbb;
        font-size: 14px;
        line-height: 1.5;
      }
      .button {
        display: block;
        padding: 15px;
        border-radius: 13px;
        background: #f47b35;
        color: #0e1726;
        font-size: 15px;
        font-weight: 800;
        text-decoration: none;
        box-shadow: 0 0 30px rgb(244 123 53 / 15%);
      }
    </style>
  </head>
  <body>
    <main>
      <p class="brand">Стальная линия</p>
      <div class="chat-icon" aria-hidden="true">💬</div>
      <h1>Открыть чат в Viber</h1>
      <p class="description">Нажмите кнопку — откроется Viber, чтобы написать нам.</p>
      <a class="button" href="${chatUrl}">Открыть Viber</a>
    </main>
  </body>
</html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}
