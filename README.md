# Sheikh Paper & Packaging — website starter

Mobile-first static catalogue and quote-request website. Built with plain HTML, CSS and JavaScript; no framework, build step, subscription or builder watermark.

## Important before publishing
1. Replace the temporary placeholder `1234567` in `config.js` with the real WhatsApp number in international format, digits only, e.g. `923001234567`. The placeholder is not a working WhatsApp number; WhatsApp quote handoff remains blocked until a valid number is configured.
2. Replace the sample catalogue in `app.js` with the actual product list, capacities, materials, minimum order quantities and verified prices.
3. Replace CSS product illustrations with original product photos supplied by the business or properly licensed/generated assets.
4. Confirm company contact details, delivery terms, return policy, and any food-contact/certification claims before publishing.
5. This starter uses a local browser quote basket and WhatsApp quote handoff. It does **not** yet store orders in a server database, provide an admin login, process payments, or send order confirmations. Those require a backend/database and payment-provider setup.

## Preview
Open `index.html` in a browser. For deployment to Cloudflare Pages, upload the folder as a static site or connect its Git repository; no build command is required and the output directory is `/`.