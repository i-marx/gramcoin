// Page content for gramcoin.io. Plain HTML strings; h = helpers from build.mjs.
export const REVIEWED = '27 November 2026';
export const CONTACT = 'hello@gramcoin.io'; // TODO: confirm this mailbox exists before launch

export const CURRENCIES = [
  { c: 'eur', name: 'euro', plural: 'euros', back: [1, 10, 50, 100, 500, 1000] },
  { c: 'usd', name: 'US dollar', plural: 'US dollars', back: [1, 10, 50, 100, 500, 1000] },
  { c: 'gbp', name: 'British pound', plural: 'British pounds', back: [1, 10, 50, 100, 500, 1000] },
  { c: 'pln', name: 'Polish zloty', plural: 'Polish zloty', back: [10, 50, 100, 500, 1000, 5000] },
  { c: 'uah', name: 'Ukrainian hryvnia', plural: 'Ukrainian hryvnias', back: [100, 500, 1000, 5000, 10000, 50000] },
  { c: 'try', name: 'Turkish lira', plural: 'Turkish lira', back: [100, 500, 1000, 5000, 10000, 50000] },
  { c: 'inr', name: 'Indian rupee', plural: 'Indian rupees', back: [100, 500, 1000, 5000, 10000, 50000] },
  { c: 'brl', name: 'Brazilian real', plural: 'Brazilian reais', back: [10, 50, 100, 500, 1000, 5000] },
  { c: 'idr', name: 'Indonesian rupiah', plural: 'Indonesian rupiah', back: [10000, 50000, 100000, 500000, 1000000, 5000000] },
  { c: 'ngn', name: 'Nigerian naira', plural: 'Nigerian naira', back: [1000, 5000, 10000, 50000, 100000, 500000] },
  { c: 'aed', name: 'UAE dirham', plural: 'UAE dirhams', back: [10, 50, 100, 500, 1000, 5000] },
  { c: 'rub', name: 'Russian rouble', plural: 'Russian roubles', back: [100, 500, 1000, 5000, 10000, 50000] },
];

export const NAV = [
  ['/what-is-gram/', 'What is Gram'],
  ['/toncoin-to-gram-rename/', 'The rename'],
  ['/real-or-fake/', 'Real or fake'],
  ['/telegram-wallet/', 'Wallet'],
  ['/convert/', 'Converter'],
];

const S = {
  announce: ['TON official channel: result of the rename vote and what changes', 'https://t.me/s/gram/2385'],
  cryptonews: ['crypto.news: What is Gram, the guide to the Toncoin rebrand', 'https://crypto.news/what-is-gram-the-complete-guide-to-the-toncoin-rebrand/'],
  block: ['The Block: TON revives the Gram token brand, 1 June 2026', 'https://www.theblock.co/post/403231/ton-revives-gram-token-brand-telegram-ceo-durov-network-returning-roots'],
  ct: ['Cointelegraph: Toncoin plans to rebrand to Gram', 'https://cointelegraph.com/news/the-open-network-ton-native-currency-plans-to-rebrand-to-gram'],
  brief: ['Crypto Briefing: Telegram rebrands TON coin to Gram', 'https://cryptobriefing.com/telegram-rebrands-ton-coin-gram/'],
  amb: ['AMBCrypto: TON officially rebrands Toncoin to Gram', 'https://ambcrypto.com/ton-officially-rebrands-toncoin-to-gram-as-telegram-deepens-role-in-network/'],
  kucoin: ['KuCoin news: TON native token to be renamed Gram on 15 June 2026', 'https://www.kucoin.com/news/flash/ton-native-token-to-be-renamed-gram-on-june-15-2026'],
  p2e: ['PlayToEarn: Toncoin becomes Gram, exchange schedules', 'https://playtoearn.com/news/toncoin-rebrands-to-gram-as-ton-token-switch-goes-live-today'],
  dev: ['DEV Community (ton-adoption): native Gram vs the Gram jetton', 'https://dev.to/ton-adoption/native-gram-vs-gram-jetton-how-to-tell-them-apart-and-avoid-losing-money-54g1'],
  hacker: ['HackerNoon: the GRAM proof-of-work token on TON', 'https://hackernoon.com/the-new-bitcoin-on-telegram-gram-surges-28000-times-in-price-in-just-3-months-after-launch'],
  bitget: ['Bitget: what the GRAM jetton is', 'https://www.bitget.com/price/gram/what-is'],
  tondocs: ['TON Docs: Telegram Money, the native Gram wallet', 'https://docs.ton.org/onboarding/wallet-apps/telegram'],
  weego: ['Weego: Telegram Money, how to use the Gram wallet', 'https://weego.tech/blog/telegram-money-gram-wallet'],
  cmc: ['CoinMarketCap Academy: Telegram\'s native Gram wallet, what we know', 'https://coinmarketcap.com/academy/article/telegram-ton-gram-wallet-what-we-know-so-far'],
  coingape: ['CoinGape: Durov announces the Gram Wallet rollout, 31 August 2026', 'https://coingape.com/gram-surges-as-telegram-ceo-pavel-durov-announces-gram-wallet-rollout/'],
  grm: ['GRM project site: launch date, rename on 4 May 2026 and jetton master address', 'https://grmcoin.org/'],
  geckogrm: ['CoinGecko: Grm (GRM), formerly listed as Gram', 'https://www.coingecko.com/en/coins/gram-2'],
  tos: ['Telegram: Gram Wallet terms of service', 'https://telegram.org/tos/gram'],
  gecko: ['CoinGecko: Gram (prev. Toncoin) price page', 'https://www.coingecko.com/en/coins/toncoin'],
};

const faqHtml = (qa) => qa.map(([q, a]) => `<h3>${q}</h3><p>${a}</p>`).join('');

export function pages(h) {
  const out = [];

  /* ---------- Home ---------- */
  const A = h.arrow;
  const OKX_NOTE = 'If you sign up through it, the person who runs this site may get a reward from OKX. It costs you nothing extra.';
  const PLATS = [
    { name: 'Crypto.com', where: 'Malta · MFSA', entity: 'Foris DAX MT Limited', date: '27 January 2025', label: 'Listed as <strong>Gram (GRAM)</strong> in the app and on the exchange since 26 June 2026.', short: 'Listed as <b>Gram (GRAM)</b>', url: 'https://crypto.com/price/gram', cta: 'See Gram on Crypto.com', go: 'Open Crypto.com' },
    { name: 'Kraken', where: 'Ireland · Central Bank of Ireland', entity: 'Payward Europe Solutions Limited', date: '25 June 2025', label: 'Still labelled <strong>Toncoin (TON)</strong>. It is the same coin.', short: 'Labelled <b>Toncoin (TON)</b>, the same coin', url: 'https://www.kraken.com/prices/toncoin', cta: 'See it on Kraken', go: 'Open Kraken' },
    { name: 'OKX', where: 'Malta · MFSA', entity: 'OKX Europe Limited', date: '27 January 2025', label: 'Listed as <strong>Gram (GRAM)</strong>. Its EU page offers euro deposits by SEPA.', short: 'Listed as <b>Gram (GRAM)</b>, SEPA euro deposits', url: 'https://my.okx.com/en-eu/join/X677FUZO', cta: 'Open an OKX account', go: 'Open an OKX account', ref: OKX_NOTE },
    { name: 'Revolut', where: 'Cyprus · CySEC', entity: 'Revolut Digital Assets (Europe) Ltd', date: '20 October 2025', label: 'Still labelled <strong>Toncoin (TON)</strong> in the app. It is the same coin.', short: 'Labelled <b>Toncoin (TON)</b>, the same coin', url: 'https://www.revolut.com/en-LT/crypto/price/ton/', cta: 'See it on Revolut', go: 'Open Revolut' },
  ];
  const feat = x => `<a class="plat feat" href="${x.url}" rel="sponsored nofollow noopener">
    <div>
      <span class="q">${x.where}</span>
      <h3>${x.name}</h3>
      <ul class="ticks"><li>Shows the coin as <b>Gram (GRAM)</b></li><li>Euro deposits by SEPA bank transfer</li><li>Authorised under the EU's MiCA rules since ${x.date}</li></ul>
    </div>
    <div class="side"><span class="reftag">Featured · Referral link</span><span class="btn">${x.go}${A}</span></div>
  </a>`;
  const tile = x => `<a class="plat" href="${x.url}" rel="${x.ref ? 'sponsored nofollow noopener' : 'noopener'}"><span class="q">${x.where}</span><h3>${x.name}</h3><p>${x.short}</p>${x.ref ? '<span class="reftag">Referral link</span>' : ''}<span class="go">${x.go}${A}</span></a>`;
  out.push({
    path: '/', slug: 'home', kind: 'home',
    title: 'Gram (GRAM) price today, converter and plain guide | Gram Coin',
    desc: 'Live Gram price in euro and US dollars, a converter, and plain guides to the Toncoin rename, the Telegram wallet and fake Gram tokens. An independent guide.',
    body: `
<section class="hero">
  <canvas class="gl" data-guilloche aria-hidden="true"></canvas>
  <div class="wrap main">
    <div class="enter">
      <p class="subject">${h.coin}<b>Gram</b><i>GRAM</i><em>The plain guide</em></p>
      <h1>Gram, explained <em class="gold">without the hype.</em></h1>
      <p class="lead">Gram is the coin of TON, the network behind the wallet in Telegram. Until 15 June 2026 it was called Toncoin. Here is what it is, what it is worth and how to avoid the fakes.</p>
      <div class="acts">
        <a class="btn" href="#buy">Buy Gram${A}</a>
        <a class="btn ghost" href="/what-is-gram/">Read what Gram is</a>
      </div>
    </div>
    ${h.instrument('eur', 'home')}
  </div>
  <div class="strip"><div class="wrap">
    <div><b>01</b>Called Toncoin until 15 June 2026</div>
    <div><b>02</b>No swap or migration was needed</div>
    <div><b>03</b>This site never asks for a wallet</div>
  </div></div>
</section>

<section class="sec buy" id="buy"><div class="wrap buygrid">
  <div class="bh">
    <p class="kicker">Get Gram</p>
    <h2>Buy Gram on a <em class="gold">licensed platform.</em></h2>
    <p class="sub">Type an amount, pick a platform and carry on there. Four platforms authorised under the EU's MiCA rules sell it, and you can start small.</p>
  </div>
  <div class="bf">
    <ol class="steps3 v">
      <li><b>1</b><span>Open an account on the platform you picked</span></li>
      <li><b>2</b><span>Verify your ID, as every licensed platform asks</span></li>
      <li><b>3</b><span>Add money and buy Gram, or Toncoin where the old label is used</span></li>
    </ol>
    <p class="buynote">This is where, not whether. Gram's price can fall as well as rise. <a href="/where-to-buy/">Compare all four in alphabetical order and check a licence yourself</a>.</p>
  </div>
  <div class="bd">
    <div class="dock" data-dock>
      <div class="dk-hd"><span class="coinname">${h.coin}Buy Gram<i>GRAM</i></span><span class="stampish">Via EU-licensed platforms</span></div>
      <div class="dk-amt">
        <label class="lbl" for="dk-a">You pay</label>
        <div class="dk-row">
          <input id="dk-a" class="num" type="text" inputmode="decimal" autocomplete="off" maxlength="9" value="10" data-dock-amt>
          <select data-dock-cur aria-label="Currency"><option value="eur" selected>EUR</option><option value="usd">USD</option><option value="gbp">GBP</option><option value="pln">PLN</option></select>
        </div>
        <p class="dk-out" aria-live="polite">You get about <strong class="num" data-dock-out>${h.c2g(10, 'eur').replace(/<[^>]+>/g, '')}</strong></p>
      </div>
      <div class="dk-chips" role="group" aria-label="Quick amounts">${[10, 50, 150, 500].map(v => `<button type="button" data-v="${v}" aria-pressed="${v === 10}">€${v}</button>`).join('')}</div>
      <span class="lbl">Buy on</span>
      <div class="dk-list" role="radiogroup" aria-label="Platform">
        ${[PLATS[2], PLATS[0], PLATS[1], PLATS[3]].map((x, i) => `<label class="dk-opt"><input type="radio" name="dk-p" value="${i}"${i === 0 ? ' checked' : ''} data-name="${x.name}" data-url="${x.url}"${x.ref ? ' data-ref' : ''}><span class="t"><b>${x.name}</b><small>${x.short.replace(/<\/?b>/g, '')}</small></span><span class="dot"></span></label>`).join('\n        ')}
      </div>
      <a class="btn dk-go" data-dock-go href="${PLATS[2].url}" rel="sponsored nofollow noopener"><span>Continue on <span data-dock-name>${PLATS[2].name}</span></span>${A}</a>
      <p class="dk-fine">You buy on the platform, not on this site. This site takes no payments. The amount is an estimate at the market average, so the platform's own price and fees apply.</p>
      <p class="dk-fine dk-ref" data-dock-ref><span class="reftag">Referral link</span>If you sign up to OKX through this button, the person who runs this site may get a reward from OKX. It costs you nothing extra.</p>
    </div>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <p class="kicker">The short version</p>
  <h2>Gram in sixty seconds.</h2>
  <div class="facts">
    <div class="fact"><span class="n">01</span><h3>Gram is the money of TON.</h3><p>TON, The Open Network, is a blockchain. Gram pays its transaction fees and moves between wallets, including the one built into Telegram.</p></div>
    <div class="fact"><span class="n">02</span><h3>It is Toncoin with a new name.</h3><p>The name and the ticker changed on 15 June 2026. Balances, addresses and wallets did not. Nobody had to swap anything.</p></div>
    <div class="fact"><span class="n">03</span><h3>The price moves.</h3><p>Gram is not a stablecoin. Its price can change by several percent in a day, in either direction.</p></div>
    <div class="fact"><span class="n">04</span><h3>The name attracts fakes.</h3><p>A different, far cheaper token used the name GRAM until May 2026, and scam sites copy it. In a TON wallet, real Gram is the main balance.</p></div>
  </div>
  <a class="link" href="/what-is-gram/" style="margin-top:28px"><span>Read the full explainer</span>${A}</a>
</div></section>

<section class="sec alt"><div class="wrap split">
  <div>
    <p class="kicker">Real or fake</p>
    <h2>Real Gram is the main balance.</h2>
    <p class="sub">A different, far cheaper token called itself GRAM until May 2026, and old listings still show that name. In a TON wallet, native Gram is never an entry in the token list.</p>
    <a class="link" href="/real-or-fake/"><span>Run the seven checks</span>${A}</a>
  </div>
  <div class="mock" role="img" aria-label="A wallet screen. Gram is the main balance. GRM, formerly GRAM, sits apart in the token list with its own master address.">
    <div class="hd"><span class="lbl">Wallet</span><span class="pill ok">Native coin</span></div>
    <div class="bal">
      <span class="lbl">Main balance</span>
      <span class="num">${h.coin}100 GRAM</span>
      <small>about ${h.g2c(100, 'eur')}</small>
      <svg class="seal" viewBox="0 0 120 120" fill="none" stroke="currentColor" aria-hidden="true"><defs><path id="sealp" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"/></defs><circle cx="60" cy="60" r="57" stroke-width="1.2"/><circle cx="60" cy="60" r="33" stroke-width="1"/><text font-family="DM Mono, monospace" font-size="9.4" letter-spacing="2.6" fill="currentColor" stroke="none"><textPath href="#sealp">REAL GRAM · MAIN BALANCE · REAL GRAM · MAIN BALANCE ·</textPath></text><path d="M47 61l9 9 18-20" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </div>
    <span class="lbl">Token list</span>
    <div class="tok"><span class="ic">GRM</span><div><b>GRM, formerly GRAM</b><span>EQC47093oX5X…H5ORmG_O</span></div><span class="pill bad">Different token</span></div>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <p class="kicker">The rename</p>
  <h2>Toncoin became Gram. Nothing to migrate.</h2>
  <div class="flapwrap" role="img" aria-label="The ticker TON became GRAM">
    <div class="flap old"><i>T</i><i>O</i><i>N</i></div>
    <svg class="arrow" viewBox="0 0 72 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M0 8h70M63 2l7 6-7 6"/></svg>
    <div class="flap new" data-flap="GRAM"><i>G</i><i>R</i><i>A</i><i>M</i></div>
  </div>
  <div class="cols2">
    <div class="chg-l"><h3>Changed on 15 June 2026</h3><ul><li>The name, from Toncoin to Gram</li><li>The ticker, from TON to GRAM</li><li>The logo</li></ul></div>
    <div><h3>Stayed the same</h3><ul><li>Your balance</li><li>Your wallet address</li><li>Your recovery phrase</li></ul></div>
  </div>
  <a class="link" href="/toncoin-to-gram-rename/" style="margin-top:28px"><span>See what changed and when</span>${A}</a>
</div></section>

<section class="sec alt"><div class="wrap split">
  <div>
    <p class="kicker">The wallet in Telegram</p>
    <h2>You hold the keys. Nobody can restore them for you.</h2>
    <p class="sub">The wallet built into Telegram is self-custodial. An optional cloud backup splits the key into three parts on three continents. The recovery phrase is the only guaranteed way back in.</p>
    <a class="link" href="/telegram-wallet/"><span>Read the wallet guide</span>${A}</a>
  </div>
  <div>
    <svg class="diagram" viewBox="0 0 520 290" role="img" aria-label="The wallet key is split into three parts kept in three places">
      <path id="w1" class="wire" d="M260 86C260 150 86 130 86 206"/><path id="w2" class="wire" d="M260 86V206"/><path id="w3" class="wire" d="M260 86C260 150 434 130 434 206"/>
      <circle class="pulse" r="3.2"><animateMotion dur="2.8s" repeatCount="indefinite"><mpath href="#w1"/></animateMotion></circle>
      <circle class="pulse" r="3.2"><animateMotion dur="2.8s" begin="0.9s" repeatCount="indefinite"><mpath href="#w2"/></animateMotion></circle>
      <circle class="pulse" r="3.2"><animateMotion dur="2.8s" begin="1.8s" repeatCount="indefinite"><mpath href="#w3"/></animateMotion></circle>
      <circle class="node" cx="260" cy="52" r="34"/><circle cx="260" cy="52" r="34" fill="none" stroke="currentColor" stroke-opacity=".5"/>
      <g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="252" cy="52" r="7"/><path d="M259 52h17M270 52v6M276 52v4"/></g>
      <g><rect class="node" x="26" y="206" width="120" height="50" rx="12"/><text x="86" y="236" text-anchor="middle">Part 1</text></g>
      <g><rect class="node" x="200" y="206" width="120" height="50" rx="12"/><text x="260" y="236" text-anchor="middle">Part 2</text></g>
      <g><rect class="node" x="374" y="206" width="120" height="50" rx="12"/><text x="434" y="236" text-anchor="middle">Part 3</text></g>
      <text x="260" y="284" text-anchor="middle">Three data centres, three continents</text>
    </svg>
    <div class="words" aria-hidden="true">${Array.from({ length: 12 }, (_, i) => `<span>${String(i + 1).padStart(2, '0')}</span>`).join('')}</div>
  </div>
</div></section>

<section class="sec"><div class="wrap">
  <p class="kicker">Converter</p>
  <h2>One Gram in twelve currencies.</h2>
  <div class="board">${CURRENCIES.map(x => `<a class="rate" href="/convert/gram-to-${x.c}/"><span class="c">${x.c.toUpperCase()}<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 11L11 3M5 3h6v6"/></svg></span>${h.price(x.c)}<small>${cap(x.name)}</small></a>`).join('')}</div>
  <a class="link" href="/where-to-buy/" style="margin-top:28px"><span>Where to buy Gram in the EU</span>${A}</a>
</div></section>

<section class="band"><div class="wrap">
  <p class="kicker">House rules</p>
  <h2>Three rules this site keeps.</h2>
  <div class="rules">
    <div><i>i.</i><strong>It never asks for your wallet.</strong><span>No connect button, no claim, no airdrop. If a page with this name asks for any of them, it is not this site.</span></div>
    <div><i>ii.</i><strong>It never tells you to buy.</strong><span>It explains what things are and how they work. Whether and when is your call.</span></div>
    <div><i>iii.</i><strong>It shows where facts come from.</strong><span>Every guide ends with its sources and the date it was last checked.</span></div>
  </div>
</div></section>`,
  });

  /* ---------- What is Gram ---------- */
  const whatFaq = [
    ['Is Gram the same as Toncoin?', 'Yes. It is the same coin on the same network. The name changed from Toncoin to Gram and the ticker from TON to GRAM on 15 June 2026.'],
    ['Is the network still called TON?', 'Yes. The blockchain kept the name The Open Network, or TON. Only the coin was renamed.'],
    ['Do I need to do anything with Toncoin I already had?', 'No. One Toncoin became one Gram automatically. There is no swap, bridge or claim.'],
    ['Is Gram run by Telegram?', 'In May 2026 Telegram announced it was taking over from the TON Foundation as the network\'s driving force and becoming its largest validator. The network itself is run by many validators, not by Telegram alone.'],
  ];
  out.push({
    path: '/what-is-gram/', slug: 'what-is-gram', kind: 'article',
    title: 'What is Gram (GRAM)? The coin behind the Telegram wallet',
    desc: 'Gram is the native coin of TON, the blockchain tied to Telegram. It was called Toncoin until 15 June 2026. A plain, independent explainer.',
    crumb: 'What is Gram', h1: 'What is Gram?', faq: whatFaq,
    body: `
<p class="answer">Gram (GRAM) is the native coin of The Open Network, known as TON, the blockchain Telegram uses for its wallet and payments. It is the same coin that was called <strong>Toncoin</strong> until 15 June 2026.</p>
<p>Right now 1 GRAM is about ${h.price('eur')} or ${h.price('usd')}. ${h.stampInline()}</p>

<h2>What Gram is used for</h2>
<ul>
  <li><strong>Paying network fees.</strong> Every transaction on TON costs a small fee, paid in Gram.</li>
  <li><strong>Sending value.</strong> Gram moves between TON wallets, including from one Telegram user to another.</li>
  <li><strong>Securing the network.</strong> Validators lock up Gram to take part in confirming transactions, and holders can delegate Gram to them.</li>
  <li><strong>Buying things inside Telegram.</strong> Collectible usernames and digital gifts are sold for Gram.</li>
</ul>

<h2>Where it came from</h2>
<div class="tablewrap"><table>
  <thead><tr><th>When</th><th>What happened</th></tr></thead>
  <tbody>
  <tr><td>2018</td><td>Telegram designs the Telegram Open Network with a coin named Gram and raises about 1.7 billion US dollars from investors.</td></tr>
  <tr><td>October 2019</td><td>The US Securities and Exchange Commission files an emergency action to stop the sale.</td></tr>
  <tr><td>2020</td><td>Telegram drops the project, returns more than 1.2 billion dollars to investors and pays an 18.5 million dollar penalty. The original Gram is never issued.</td></tr>
  <tr><td>After 2020</td><td>Independent developers keep the open-source network going as The Open Network. Its coin is called Toncoin.</td></tr>
  <tr><td>May 2026</td><td>Telegram announces it will replace the TON Foundation as the network's driving force and become its largest validator.</td></tr>
  <tr><td>15 June 2026</td><td>After a community vote with 81.22% in favour, Toncoin is renamed Gram.</td></tr>
  </tbody>
</table></div>

<h2>Who is behind it</h2>
<p>Gram has no issuer in the way a company share has one. TON is an open network run by validators. In May 2026 Telegram announced it would replace the TON Foundation as the network's driving force and become its largest validator, so one company now has a lot of influence over both the network and the app most people use to reach it. That is worth knowing whichever way you feel about it.</p>

<h2>What Gram is not</h2>
<ul>
  <li><strong>Not a stablecoin.</strong> Its price in euros or dollars changes all the time.</li>
  <li><strong>Not a share in Telegram.</strong> Holding Gram gives you no ownership of the company.</li>
  <li><strong>Not the only thing called Gram.</strong> A separate, much cheaper token used the name GRAM until May 2026, and old listings still show it. See <a href="/real-or-fake/">real or fake</a>.</li>
</ul>

<h2>Common questions</h2>
${faqHtml(whatFaq)}
<p style="margin-top:28px">Next: <a href="/toncoin-to-gram-rename/">what the rename changed</a> or <a href="/telegram-wallet/">how the wallet in Telegram works</a>.</p>`,
    sources: [S.cryptonews, S.announce, S.block, S.ct, S.brief, S.cmc, S.coingape],
  });

  /* ---------- The rename ---------- */
  const renFaq = [
    ['Will my old TON address still work?', 'Yes. Addresses did not change, and neither did recovery phrases.'],
    ['Did I get more or fewer coins?', 'Neither. One Toncoin became one Gram. The rename did not change how many coins anyone holds.'],
    ['Someone sent me a link to upgrade my wallet for Gram. Is it real?', 'Treat it as a scam. Update wallet apps only from the store listing you already use or from inside the app itself, and never type a recovery phrase into a website.'],
  ];
  out.push({
    path: '/toncoin-to-gram-rename/', slug: 'toncoin-to-gram-rename', kind: 'article',
    title: 'Toncoin is now Gram: do you need to migrate? No',
    desc: 'Toncoin was renamed Gram on 15 June 2026. Balances, addresses and wallets stayed the same. There is no swap, bridge or claim, and anyone asking for one is a scam.',
    crumb: 'The rename', h1: 'Toncoin became Gram. Do I need to do anything?', faq: renFaq,
    body: `
<p class="answer"><strong>No.</strong> The rename changed the coin's name, ticker and logo. For coins in your own wallet there is no swap, no bridge, no claim and no migration. Your balance, your address and your wallet are the same as before.</p>
<div class="warnbox"><strong>If someone asks you to act, it is a scam.</strong> Any site, bot or message telling you to connect a wallet or enter a recovery phrase to claim GRAM, convert TON to GRAM or migrate is after your coins. The official announcement said no action is required from users.</div>

<h2>What changed and what did not</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Changed</th><th>Did not change</th></tr></thead>
  <tbody>
  <tr><td>Coin name: Toncoin to Gram</td><td>The network's name: The Open Network, TON</td></tr>
  <tr><td>Ticker: TON to GRAM</td><td>Your balance</td></tr>
  <tr><td>Logo</td><td>Wallet addresses and recovery phrases</td></tr>
  <tr><td></td><td>Smart contracts, NFTs and other tokens on TON</td></tr>
  <tr><td></td><td>Staking and DeFi positions</td></tr>
  </tbody>
</table></div>

<h2>How it happened</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Date</th><th>Step</th></tr></thead>
  <tbody>
  <tr><td>1 June 2026</td><td>Pavel Durov announces that the coin will return to Gram, the name in the first TON white paper. Voting opens on TON Vote.</td></tr>
  <tr><td>8 June 2026</td><td>Voting closes with 81.22% in favour.</td></tr>
  <tr><td>15 June 2026</td><td>The rename takes effect.</td></tr>
  <tr><td>22 June 2026</td><td>The date by which exchanges, wallets and explorers were expected to show the new name everywhere. Some large exchanges finished later.</td></tr>
  </tbody>
</table></div>

<h2>Why you still see "TON"</h2>
<ul>
  <li><strong>The network is still TON.</strong> "Gram on TON" is correct, the way people say "ether on Ethereum".</li>
  <li><strong>Labels lag.</strong> Exchanges relabelled their customers' balances themselves, and some paused trading or deposits for a day or two to do it. Price sites still show "Gram (prev. Toncoin)", and older articles and apps use the old ticker.</li>
</ul>

<h2>Why the name Gram</h2>
<p>Gram was the coin's name in Telegram's original 2018 plan, which was abandoned in 2020 after a dispute with the US securities regulator. The 2026 rename brought that name back. The full story is on <a href="/what-is-gram/">what is Gram</a>.</p>

<h2>Common questions</h2>
${faqHtml(renFaq)}
<p style="margin-top:28px">Next: <a href="/real-or-fake/">how to tell real Gram from lookalikes</a>.</p>`,
    sources: [S.announce, S.cryptonews, S.block, S.amb, S.kucoin, S.p2e, S.dev],
  });

  /* ---------- Real or fake ---------- */
  out.push({
    path: '/real-or-fake/', slug: 'real-or-fake', kind: 'article',
    title: 'Real Gram or fake? How to tell native Gram from GRM and lookalikes',
    desc: 'In a TON wallet, real Gram is the main balance. A different, far cheaper token used the name GRAM until May 2026, and scam sites copy it. Seven checks before you buy or click.',
    crumb: 'Real or fake', h1: 'Is this Gram the real one?',
    body: `
<p class="answer">Real Gram is the native coin of TON. In a TON wallet it is the <strong>main balance</strong>, not an entry in the token list. The best-known lookalike is a separate token now called GRM, which used the name GRAM until May 2026.</p>

<h2>Two tokens have carried the name</h2>
<div class="two">
  <div class="card"><span class="q">The coin this site is about</span><h3>Native Gram</h3><p>The coin of the TON network, called Toncoin until June 2026. It is the main balance in a TON wallet and pays the network's fees.</p></div>
  <div class="card"><span class="q">A different token</span><h3>GRM, formerly GRAM</h3><p>A community token launched on TON in January 2024 and handed out through proof-of-work mining. Telegram did not issue it. It took the name GRM on 4 May 2026 after a trademark complaint, and it costs a tiny fraction of native Gram's price.</p></div>
</div>
<p>GRM is a real token with its own community, not a scam in itself. Old articles and listings still show it as GRAM. The scam is selling it, or anything else, as cheap Gram.</p>
<p>GRM's jetton master address, from its own site, is <span class="num" style="word-break:break-all">EQC47093oX5Xhb0xuk2lCr2RhS8rj-vul61u4W2UH5ORmG_O</span>. If that address is on what you are being sold, it is not native Gram.</p>

<h2>Seven checks</h2>
<ol>
  <li><strong>Look at where it sits in the wallet.</strong> Native Gram is the main balance. Anything in the token list with its own master address is a different token, whatever it is called.</li>
  <li><strong>Do not judge by an address on a price site.</strong> Price sites such as CoinGecko list contract addresses for versions of real Gram on other blockchains, so an address there proves nothing either way. Check the name, the rank and the price instead.</li>
  <li><strong>Compare the price.</strong> Native Gram is about ${h.price('usd')} right now. An offer far below the market price is a different token or a plain scam.</li>
  <li><strong>Ignore swap and migration pages.</strong> <a href="/toncoin-to-gram-rename/">The rename needed no action</a> for coins in your own wallet, so a page asking you to connect a wallet or enter a phrase to convert TON to GRAM is fake.</li>
  <li><strong>Do not buy from direct messages.</strong> Strangers offering discounted Gram in a chat are selling something else, or nothing.</li>
  <li><strong>Never type your recovery phrase into a website.</strong> No real service needs it.</li>
  <li><strong>Update wallet apps the way you always have.</strong> Use the store listing you already trust or the app's own update prompt. Cloned apps labelled as updated for Gram exist.</li>
</ol>

<h2>Scams built on the name</h2>
<ul>
  <li><strong>Cheap Gram in your messages.</strong> The seller delivers a lookalike token at many times its real price.</li>
  <li><strong>Migration sites.</strong> Pages dressed up like a wallet that ask for your recovery phrase and empty the wallet.</li>
  <li><strong>Pre-listing offers.</strong> Native Gram has traded on exchanges for years under its old name, so there is nothing to get into early.</li>
  <li><strong>Fake wallet updates.</strong> Copies of wallet apps that steal the phrase you enter.</li>
</ul>
<p class="muted small">Tokens on other blockchains use similar names too. A name or a ticker on its own tells you nothing.</p>

<h2>What this site will never do</h2>
<p>gramcoin.io has no wallet connection, no claim page and no airdrop, and it will never ask for a recovery phrase. If a page that looks like this one does any of those things, close it. This site is also not connected to GRM, whose website used to be at a similar address.</p>`,
    sources: [S.grm, S.geckogrm, S.gecko, S.announce, S.dev],
    note: 'The scam patterns come from the DEV article, a community post and not an official source. They match the official "no action required" notice.',
  });

  /* ---------- Wallet ---------- */
  const walFaq = [
    ['Is Money the same thing as Gram Wallet?', 'Yes. The app labels the wallet Money, and its terms of service call it Gram Wallet.'],
    ['Can Telegram restore my wallet if I lose access?', 'No. The wallet is self-custodial. Its terms call the recovery phrase the only guaranteed way to recover it.'],
    ['Is Money the same as Walt?', 'No. Walt is the older wallet bot, formerly called Wallet in Telegram, run by a separate company and aimed at trading.'],
  ];
  out.push({
    path: '/telegram-wallet/', slug: 'telegram-wallet', kind: 'article',
    title: 'Telegram Money (Gram Wallet): where it is, how backup and recovery work',
    desc: 'The Gram wallet built into Telegram is self-custodial. Where to find Money, how the recovery phrase and the cloud backup work, and what other people can see.',
    crumb: 'Wallet', h1: 'How the Gram wallet in Telegram works', faq: walFaq,
    body: `
<p class="answer">Telegram has a built-in wallet for Gram. The app labels it <strong>Money</strong>; its terms call it Gram Wallet. It opened to a first group of users on 31 August 2026. It is self-custodial: you hold the keys, and nobody can reverse a transfer or restore a wallet for you.</p>

<h2>Where to find it</h2>
<ul>
  <li><strong>iPhone:</strong> Settings, then Money.</li>
  <li><strong>Telegram Desktop:</strong> the main menu, then Money.</li>
  <li><strong>Android:</strong> look in Settings and in the main menu. Some builds label the entry Wallet.</li>
</ul>
<p>The entry appears only once Telegram has switched the wallet on for your account, so two people on the same app version can see different menus.</p>

<h2>Who runs it</h2>
<p>Telegram provides the apps. According to the wallet's terms, the service itself is operated by a separate company, RAZOR UNIVERSAL CORP. of Panama. Neither holds your keys or your coins.</p>

<h2>How the backup works</h2>
<ul>
  <li><strong>The recovery phrase.</strong> A list of 12 or 24 words under Keys &amp; Backup. Whoever has these words controls the wallet. The terms call it the only guaranteed way to recover the wallet.</li>
  <li><strong>Encrypted cloud backup.</strong> An optional second route. The wallet key is split into three parts kept in data centres on three continents and put back together on your devices, which is what lets the same wallet appear on a second device. It can be switched off under Keys &amp; Backup.</li>
</ul>
<div class="warnbox"><strong>Treat the phrase as the only real backup.</strong> The cloud backup is a convenience. If you lose the phrase and the backup is off or gone, nobody can restore the wallet.</div>

<h2>Do this as soon as Money appears</h2>
<ol>
  <li>Open Keys &amp; Backup and show the phrase. The button is called Show Recovery Phrase or Show Secret Phrase, depending on the app.</li>
  <li>Write down every word shown, in order.</li>
  <li>Keep the paper somewhere safe. Not in a screenshot, a notes app or a chat.</li>
  <li>Never give the words to anyone, and never type them into a website.</li>
  <li>If you ever use Update Secret Phrase, the old words stop working. Replace the paper copy.</li>
</ol>

<h2>Moving to a new device</h2>
<p>With the cloud backup on, the same wallet appears on your other devices without importing anything. Otherwise open Keys &amp; Backup on the new device and choose the option to restore or import with your phrase.</p>

<h2>Fees</h2>
<p>Telegram currently covers the network fee for the first five transfers a day. After that the normal TON network fee applies, paid in Gram.</p>

<h2>What other people can see</h2>
<p>Anyone who opens your Telegram profile may see your wallet address and its total balance, according to the wallet's terms. Your transaction history is not shown in Telegram, but it is public on the TON blockchain.</p>

<h2>Who can change the wallet</h2>
<p>All Telegram wallets share one contract. Validators can upgrade it by a vote of more than 75% of validator weight, without any action from users. Telegram cannot do that alone.</p>

<h2>Money and Walt are different wallets</h2>
<div class="tablewrap"><table>
  <thead><tr><th></th><th>Money</th><th>Walt</th></tr></thead>
  <tbody>
  <tr><td>Run by</td><td>A separate operator, inside Telegram's own apps</td><td>The Open Platform</td></tr>
  <tr><td>Who holds the keys</td><td>You</td><td>Walt by default</td></tr>
  <tr><td>Made for</td><td>Sending Gram, gifts and usernames, connecting to TON apps</td><td>Trading and investing</td></tr>
  <tr><td>Where</td><td>Settings or the main menu</td><td>Search for @walt</td></tr>
  </tbody>
</table></div>
<p>Walt is the wallet bot that used to be called Wallet in Telegram.</p>

<h2>What is still unclear</h2>
<p>No list of supported countries has been published. The terms say the wallet may be unavailable in some places.</p>

<h2>Common questions</h2>
${faqHtml(walFaq)}
<p style="margin-top:28px">Next: <a href="/real-or-fake/">check that the Gram you were sent is the real one</a>.</p>`,
    sources: [S.tos, S.tondocs, S.weego, S.coingape, S.cmc],
  });

  /* ---------- Where to buy ---------- */
  const plat = (name, where, entity, date, label, url, cta, ref) => `<div class="card"><span class="q">${where}</span><h3>${name}</h3><p>${entity}. Authorised ${date}.</p><p>${label}</p><a class="link" href="${url}" rel="${ref ? 'sponsored nofollow noopener' : 'noopener'}"><span>${cta}</span>${h.arrow}</a>${ref ? `<p class="refnote"><b>Referral link</b>${ref}</p>` : ''}</div>`;
  const buyFaq = [
    ['Why do some platforms still say Toncoin?', 'Gram and Toncoin are the same coin. It was renamed on 15 June 2026 and some platforms have not changed their label. TON on those platforms is Gram.'],
    ['Is Binance on this list?', 'No. Binance does not appear in the EU register of authorised crypto firms, so this page does not list it.'],
    ['Does this site earn from these links?', 'From one of them. The OKX link is a referral link: if you sign up through it, the person who runs this site may get a reward from OKX. It is labelled on the card. The other three are plain links, and the order stays alphabetical.'],
  ];
  out.push({
    path: '/where-to-buy/', slug: 'where-to-buy', kind: 'article',
    title: 'Where to buy Gram in the EU: licensed platforms that list it',
    desc: 'Four platforms authorised under the EU MiCA rules where Gram (GRAM, formerly Toncoin) can be bought, how each one labels it, and how to check a licence yourself.',
    crumb: 'Where to buy', h1: 'Where can I buy Gram in the EU?', faq: buyFaq,
    body: `
<p class="answer">Gram is sold by regulated exchanges and apps, under its new name or its old one, Toncoin. The four below are <strong>authorised under the EU's MiCA rules</strong>, are cleared to serve Lithuania and the rest of the EEA, and list the coin. They are in alphabetical order. One link, the OKX one, is a referral link and is labelled as such.</p>

<h2>Four licensed platforms</h2>
<div class="two">
  ${PLATS.map(x => plat(x.name, x.where, x.entity, x.date, x.label, x.url, x.cta, x.ref)).join('\n  ')}
</div>
<p>The licence details come from the EU regulator's own register, checked on 28 November 2026. What each platform offers can differ by country and can change, so the app or site will show what is available to your account.</p>

<h2>Before you buy</h2>
<ol>
  <li><strong>Make sure it is the right coin.</strong> You want Gram, or Toncoin (TON) where the old label is still used. A different, far cheaper token called GRM used the name GRAM until May 2026. <a href="/real-or-fake/">How to tell them apart</a>.</li>
  <li><strong>Compare the price.</strong> The market price is about ${h.price('eur')} right now. A platform's price will differ a little, never by much.</li>
  <li><strong>Look at the total, not the headline.</strong> Fees and the gap between buy and sell prices differ between platforms and between payment methods.</li>
  <li><strong>Expect an identity check.</strong> Every regulated platform asks for one before you can buy.</li>
</ol>

<h2>Buying inside Telegram</h2>
<p>The wallet built into Telegram holds Gram. Whether you can buy it there by card depends on outside payment providers, which decide the payment methods and regions they support. The wallet's terms name no provider and no fees, so this page cannot confirm card purchases for the EU. <a href="/telegram-wallet/">How the wallet works</a>.</p>

<h2>Platforms that are not on this list</h2>
<ul>
  <li><strong>Binance</strong> does not appear in the EU register, so it is not listed.</li>
  <li><strong>Bitpanda</strong> is licensed but does not list the coin.</li>
  <li><strong>Bitstamp, Bybit EU and Coinbase</strong> are licensed, but this page could not confirm that they sell Gram to retail customers in the EU.</li>
</ul>

<h2>How to check a licence yourself</h2>
<p>The EU markets regulator, ESMA, publishes a register of every crypto firm authorised under MiCA. Search it for the firm's legal name, which you will find in the footer of its website. The entry shows the national regulator, the date of authorisation and the countries the firm may serve.</p>

<h2>What this page is not</h2>
<p>It is not advice and not a recommendation of any platform. It lists where the coin can be bought through licensed firms. Whether and when to buy is your call, and crypto prices can fall as well as rise.</p>

<h2>Common questions</h2>
${faqHtml(buyFaq)}`,
    sources: [
      ['ESMA: MiCA interim register of crypto-asset service providers (file dated 18 November 2026)', 'https://www.esma.europa.eu/esmas-activities/digital-finance-and-innovation/markets-crypto-assets-regulation-mica'],
      ['OKX: Gram price page for the EU', 'https://www.okx.com/en-eu/price/gram-gram'],
      ['Crypto.com: EEA notice on the Toncoin to Gram rebrand', 'https://crypto.com/eea/product-news/ton-gram-token-rebranding-eea'],
      ['Kraken: supported cryptocurrencies and restrictions', 'https://support.kraken.com/articles/360001368823-supported-cryptocurrencies-and-restrictions'],
      ['Revolut: Toncoin page for Lithuania', 'https://www.revolut.com/en-LT/crypto/price/ton/'],
      S.tos,
    ],
    note: 'Checked on 28 November 2026 from public pages and data feeds. Availability was not tested from inside a Lithuanian account.',
  });

  /* ---------- Convert hub ---------- */
  out.push({
    path: '/convert/', slug: 'convert', kind: 'article',
    title: 'Gram converter: GRAM to EUR, USD and 10 more currencies',
    desc: 'Convert Gram (GRAM) to euro, US dollars, pounds, zloty, hryvnia, lira, rupees and more at the live market rate, and back again.',
    crumb: 'Convert', h1: 'Convert Gram',
    body: `
${h.instrument('eur', 'hub')}
<p style="margin-top:26px">1 GRAM is about ${h.price('eur')} or ${h.price('usd')} at the market rate. Type an amount above, or pick a currency below for its own table.</p>

<h2>1 Gram in 12 currencies</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Currency</th><th class="num">1 GRAM</th><th class="num">100 GRAM</th></tr></thead>
  <tbody>${CURRENCIES.map(x => `<tr><td><a href="/convert/gram-to-${x.c}/">${cap(x.name)} (${x.c.toUpperCase()})</a></td><td class="num">${h.price(x.c)}</td><td class="num">${h.g2c(100, x.c)}</td></tr>`).join('')}</tbody>
</table></div>
${rateNote()}
<p style="margin-top:22px"><a class="link" href="/where-to-buy/"><span>Where to buy Gram in the EU</span>${h.arrow}</a></p>`,
    sources: [S.gecko],
  });

  /* ---------- Currency pages ---------- */
  for (const x of CURRENCIES) {
    const U = x.c.toUpperCase();
    out.push({
      path: `/convert/gram-to-${x.c}/`, slug: `convert-gram-to-${x.c}`, kind: 'article',
      title: `GRAM to ${U}: Gram to ${x.name} converter and live rate`,
      desc: `Convert Gram (GRAM) to ${x.plural} at the live market rate. 1, 10, 100 and 1,000 GRAM in ${U}, and ${U} back to Gram.`,
      crumb: `GRAM to ${U}`, parent: ['/convert/', 'Convert'], h1: `Gram to ${x.name} (GRAM to ${U})`,
      body: `
${h.instrument(x.c, x.c)}
<p style="margin-top:26px">1 GRAM is about <strong>${h.price(x.c)}</strong> at the market rate. The tables below update with the live price.</p>

<h2>GRAM to ${U}</h2>
<div class="tablewrap"><table>
  <thead><tr><th>Gram</th><th class="num">${cap(x.plural)}</th></tr></thead>
  <tbody>${[1, 5, 10, 50, 100, 500, 1000, 10000].map(a => `<tr><td>${a.toLocaleString('en')} GRAM</td><td class="num">${h.g2c(a, x.c)}</td></tr>`).join('')}</tbody>
</table></div>

<h2>${U} to GRAM</h2>
<div class="tablewrap"><table>
  <thead><tr><th>${cap(x.plural)}</th><th class="num">Gram</th></tr></thead>
  <tbody>${x.back.map(a => `<tr><td>${a.toLocaleString('en')} ${U}</td><td class="num">${h.c2g(a, x.c)}</td></tr>`).join('')}</tbody>
</table></div>
${rateNote()}
<p style="margin-top:22px"><a class="link" href="/where-to-buy/"><span>Where to buy Gram in the EU</span>${h.arrow}</a></p>
<h2>Make sure it is the right Gram</h2>
<p>These rates are for native Gram, the coin that was called Toncoin until June 2026. A different token also uses the ticker GRAM and costs far less. <a href="/real-or-fake/">How to tell them apart</a>.</p>
<p class="small muted" style="margin-top:24px">Other currencies: ${CURRENCIES.filter(y => y.c !== x.c).map(y => `<a href="/convert/gram-to-${y.c}/">${y.c.toUpperCase()}</a>`).join(', ')}.</p>`,
      sources: [S.gecko],
    });
  }

  /* ---------- About ---------- */
  out.push({
    path: '/about/', slug: 'about', kind: 'article',
    title: 'About gramcoin.io: who runs it and how it earns',
    desc: 'gramcoin.io is an independent, unofficial guide to Gram. Not connected to Telegram, the TON Foundation or any exchange. How the site earns and what it does with your data.',
    crumb: 'About', h1: 'About this site',
    body: `
<p class="answer">gramcoin.io is an independent, <strong>unofficial</strong> guide to Gram. It is not run by, endorsed by or connected to Telegram, the TON Foundation or any exchange. It is also not connected to GRM, the token whose website used to be at gramcoin.org.</p>

<h2>How it earns</h2>
<p>The site has no ads. It has one referral link: the OKX link, which appears on the home page and on the <a href="/where-to-buy/">Where to buy</a> page. If you sign up through it, the person who runs this site may get a reward from OKX. It costs you nothing extra, and it is labelled where it appears. On the home page OKX is listed first and selected by default for that reason. On the Where to buy page the order is alphabetical.</p>
<p>More referral links may be added later, only to platforms that are licensed to serve customers where you live. Each one will be labelled as a referral link and listed here.</p>

<h2>Rules the site keeps</h2>
<ul>
  <li>It explains where and how. It does not say whether or when to buy, and it publishes no price predictions.</li>
  <li>It has no wallet connection, no claim page and no airdrop.</li>
  <li>It links only to platforms that hold a licence for the readers the page is written for.</li>
  <li>Every guide lists its sources and the date it was last checked.</li>
</ul>

<h2>What it is not</h2>
<p>Nothing here is financial, legal or tax advice. The site is not a wallet or an exchange, it never holds anyone's coins and it cannot recover lost funds.</p>

<h2>Your data</h2>
<p>No accounts, no cookies and no advertising or analytics scripts. One thing is stored in your browser: the last price, for one minute, so the same question is not asked twice. To show the live price your browser asks CoinGecko for it directly, so CoinGecko receives your IP address the way any website you visit does.</p>

<h2>Names and trademarks</h2>
<p>Gram, TON and Telegram are the names of their respective owners. They appear here only to describe what the site explains.</p>

<h2>Corrections and contact</h2>
<p>Found a mistake? Write to <a href="mailto:${CONTACT}">${CONTACT}</a>. Corrections are made on the page with a new check date.</p>`,
  });

  return out;
}

function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function rateNote() {
  return `<h2>How the rate is worked out</h2>
<p>The rate comes from CoinGecko, which averages prices across the exchanges that list Gram, weighted by trading volume. It is a mid-market rate. What you get on a platform will differ because of fees and the gap between buy and sell prices.</p>`;
}
