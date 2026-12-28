// Northstar Books: a sample shop for trying AppraiseJS on your own computer.
//
//   node northstar-books.mjs           The confirmation names the wrong book.
//   node northstar-books.mjs --fixed   The confirmation names the book you ordered.
//
// It listens on http://127.0.0.1:4173, keeps orders in memory and writes no files.

import { randomUUID } from "node:crypto";
import { createServer } from "node:http";

const port = 4173;
const fixed = process.argv.includes("--fixed");

const books = {
  "the-long-tide": {
    title: "The Long Tide",
    blurb: "A lighthouse keeper’s last winter.",
    price: "$18",
    colors: "#0f5a54, #1f8f86",
  },
  "paper-lanterns": {
    title: "Paper Lanterns",
    blurb: "Six stories from one long street.",
    price: "$16",
    colors: "#8a3b2a, #c96b4b",
  },
};

// Visitor ID to the book they last put in the cart or ordered.
const carts = new Map();
const orders = new Map();

const css = `
  * { box-sizing: border-box }
  body { margin: 0; font: 17px/1.55 Georgia, serif; background: #fbf7f0; color: #22302f }
  header { display: flex; gap: 28px; align-items: baseline; padding: 20px 48px; border-bottom: 1px solid #e3d9c8; background: #fff }
  header b { font-size: 22px }
  header a { color: #4c5f5d; font: 15px system-ui }
  main { padding: 44px 48px; max-width: 1080px }
  h1 { font-size: 44px; line-height: 1.1; margin: 0 0 24px }
  .row { display: flex; flex-wrap: wrap; gap: 44px }
  .cover { width: 220px; aspect-ratio: 2/3; border-radius: 6px; padding: 18px; color: #fff; font-size: 26px; line-height: 1.15; display: flex; align-items: end; text-decoration: none }
  button { font: 600 16px system-ui; padding: 13px 22px; margin-right: 12px; border: 0; border-radius: 8px; background: #0f5a54; color: #fff; cursor: pointer }
`;

const page = (title, body) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width">
    <title>${title} · Northstar Books</title>
    <style>${css}</style>
  </head>
  <body>
    <header><b>Northstar Books</b><a href="/">Browse</a><a href="/cart">Cart</a></header>
    <main>${body}</main>
  </body>
</html>`;

const cover = ({ title, colors }) =>
  `class="cover" style="background: linear-gradient(160deg, ${colors})">${title}`;

function home() {
  const shelf = Object.entries(books)
    .map(([id, book]) => `<a href="/books/${id}" ${cover(book)}</a>`)
    .join("");
  return page("Browse", `<h1>New arrivals</h1><div class="row">${shelf}</div>`);
}

function bookPage(id, book) {
  return page(
    book.title,
    `<div class="row">
      <div ${cover(book)}</div>
      <div>
        <h1>${book.title}</h1>
        <p>${book.blurb}</p>
        <p>Hardback, ${book.price}</p>
        <button type="button" data-send="/api/cart" data-next="/cart">Add to cart</button>
        <button type="button" data-send="/api/orders" data-next="/orders/confirmed">Buy now</button>
      </div>
    </div>
    <script>
      for (const button of document.querySelectorAll("button"))
        button.onclick = async () => {
          const response = await fetch(button.dataset.send, {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({ book: "${id}", quantity: 1 }),
          });
          if (response.ok) location.href = button.dataset.next;
        };
    </script>`,
  );
}

function confirmation(ordered) {
  if (!ordered) return page("Order", "<h1>No order found</h1>");
  // The bug: every confirmation names the same book.
  const shown = fixed ? ordered : books["the-long-tide"];
  return page("Order", `<h1>Thank you</h1><p>${shown.title} is on its way</p>`);
}

function cart(book) {
  const text = book ? `${book.title} is in your cart` : "Your cart is empty";
  return page("Cart", `<h1>Your cart</h1><p>${text}</p>`);
}

async function readBook(request) {
  let body = "";
  for await (const chunk of request) {
    body += chunk;
    if (body.length > 1000) return undefined;
  }
  try {
    return books[JSON.parse(body).book];
  } catch {
    return undefined;
  }
}

const visitorOf = (request) =>
  /visitor=([\w-]+)/.exec(request.headers.cookie ?? "")?.[1];

const server = createServer(async (request, response) => {
  const { method, url } = request;
  const saved = { "/api/cart": carts, "/api/orders": orders }[url];

  if (method === "POST" && saved) {
    const book = await readBook(request);
    if (!book) return response.writeHead(400).end();
    const visitor = visitorOf(request) ?? randomUUID();
    saved.set(visitor, book);
    return response
      .writeHead(200, {
        "content-type": "application/json",
        "set-cookie": `visitor=${visitor}; Path=/; HttpOnly; SameSite=Lax`,
      })
      .end('{"ok":true}');
  }
  if (method !== "GET") return response.writeHead(405).end();

  const id = /^\/books\/([\w-]+)$/.exec(url)?.[1];
  const html =
    url === "/"
      ? home()
      : id && books[id]
        ? bookPage(id, books[id])
        : url === "/cart"
          ? cart(carts.get(visitorOf(request)))
          : url === "/orders/confirmed"
            ? confirmation(orders.get(visitorOf(request)))
            : undefined;

  response.setHeader("cache-control", "no-store");
  if (!html) return response.writeHead(404).end("Not found");
  response
    .writeHead(200, { "content-type": "text/html; charset=utf-8" })
    .end(html);
});

server.on("error", (error) => {
  console.error(
    error.code === "EADDRINUSE"
      ? `Port ${port} is already in use. Stop the other program and try again.`
      : error.message,
  );
  process.exit(1);
});

server.listen(port, "127.0.0.1", () => {
  console.log(
    `Northstar Books is open at http://127.0.0.1:${port}${fixed ? " (bug fixed)" : ""}`,
  );
});
