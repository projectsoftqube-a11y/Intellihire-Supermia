import Script from "next/script";

const BOT_CODE = "SGCUN8T";

/**
 * SuperMIA chat widget. builder.js reads the bot code from `window.botCode`
 * (set synchronously here, before the loader can run) and from its own
 * `data-bot-code` attribute. It loads with `lazyOnload`, after the page has
 * finished loading, so it never competes with the hero for bandwidth or the
 * main thread.
 */
export default function ChatWidget() {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.botCode=${JSON.stringify(BOT_CODE)};`,
        }}
      />
      <Script
        id="supermia-widget"
        src="https://alpha.supermia.ai/builder.js"
        data-bot-code={BOT_CODE}
        strategy="lazyOnload"
      />
    </>
  );
}
