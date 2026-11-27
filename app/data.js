// DealBeacon — the deals. Every price below was read by the agent on
// Friday 27 November 2026 (~14:30 WIB) from a deals source that names the
// store (see `source` on each deal): TradingView/Benzinga's Black Friday
// roundup, Tom's Guide via techresearchonline, The Verge and CNN Underscored
// via neeshu, 9to5Toys via beebulletin, Best Buy's 17 Nov release via
// applescoop, DansDeals' Walmart lists, svrdeals' verified Walmart list,
// flashdealfeed's Target list and topsave. `usual` is the price the same
// source showed as the usual/list price. `link` is the store's own search
// for the product (the store page for the exact listing moves with stock;
// the search always lands on the product at that store). Prices are USD;
// `per: "mo"` marks a monthly subscription price.

export const CHECKED_AT = '27 Nov 2026, 14:30 WIB';

// id, name, store, category, sale, usual, link, source, note, lowest?
export const DEALS = [
  { id: 'airpods-pro-3', name: 'Apple AirPods Pro 3', store: 'Amazon', category: 'Audio & Wearables', sale: 149, usual: 249.99, link: 'https://www.amazon.com/s?k=airpods+pro+3', source: "Tom's Guide / 9to5Toys", note: 'Lowest price of the season — the floor other trackers cite.', lowest: true },
  { id: 'airpods-4', name: 'Apple AirPods 4', store: 'Walmart', category: 'Audio & Wearables', sale: 89, usual: 129.99, link: 'https://www.walmart.com/search?q=airpods+4', source: 'DansDeals / Walmart ad', note: 'A third off the everyday earbuds.' },
  { id: 'bose-qc', name: 'Bose QuietComfort Headphones', store: 'Amazon', category: 'Audio & Wearables', sale: 169, usual: 359, link: 'https://www.amazon.com/s?k=bose+quietcomfort+headphones', source: "Tom's Guide via neeshu", note: 'More than half off the flagship noise-cancelling pair.' },
  { id: 'beats-studio-pro', name: 'Beats Studio Pro Headphones', store: 'Walmart', category: 'Audio & Wearables', sale: 99, usual: 299, link: 'https://www.walmart.com/search?q=beats+studio+pro', source: 'TradingView / Benzinga', note: 'The deepest headphone cut in this sale — two-thirds off.' },
  { id: 'sony-xm6', name: 'Sony WH-1000XM6 Headphones', store: 'Amazon', category: 'Audio & Wearables', sale: 348, usual: 459, link: 'https://www.amazon.com/s?k=sony+wh-1000xm6', source: "Tom's Guide via techresearchonline", note: "Sony's newest flagship, $111 under list." },
  { id: 'watch-s12', name: 'Apple Watch Series 12 (GPS, 42mm)', store: 'Amazon', category: 'Audio & Wearables', sale: 329, usual: 399, link: 'https://www.amazon.com/s?k=apple+watch+series+12', source: 'The Verge via neeshu', note: 'This year’s watch, $70 off at two stores.' },
  { id: 'watch-se3', name: 'Apple Watch SE 3 (GPS)', store: 'Target', category: 'Audio & Wearables', sale: 199.99, usual: 249.99, link: 'https://www.target.com/s?searchTerm=apple+watch+se+3', source: 'flashdealfeed / Target', note: 'The budget watch, a fifth off.' },

  { id: 'macbook-air-m5', name: 'Apple MacBook Air 13-inch (M5, 16GB/512GB)', store: 'Best Buy', category: 'Laptops & Computing', sale: 1049, usual: 1299, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=macbook+air+m5', source: 'Best Buy release, 17 Nov', note: '$250 off the new M5 Air; Amazon lists it at $989.' },
  { id: 'hp-omnibook-5', name: 'HP OmniBook 5 14-inch OLED Laptop', store: 'Best Buy', category: 'Laptops & Computing', sale: 449.99, usual: 799.99, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=hp+omnibook+5+oled', source: 'Best Buy release, 17 Nov', note: 'OLED screen under $450 — the laptop bargain of the sale.' },
  { id: 'samsung-9100-pro', name: 'Samsung 9100 Pro 2TB SSD', store: 'Amazon', category: 'Laptops & Computing', sale: 349.99, usual: 679.97, link: 'https://www.amazon.com/s?k=samsung+9100+pro+2tb', source: 'TradingView / Benzinga', note: 'Flagship storage at about half its list price.' },
  { id: 'omen-rtx5070', name: 'HyperX OMEN 15.3-inch RTX 5070 Gaming Laptop', store: 'Walmart', category: 'Laptops & Computing', sale: 1299, usual: 2389, link: 'https://www.walmart.com/search?q=omen+rtx+5070+gaming+laptop', source: 'svrdeals / Walmart', note: 'An RTX 5070 laptop, $1,090 under list.' },
  { id: 'galaxy-s26-fe', name: 'Samsung Galaxy S26 FE', store: 'Best Buy', category: 'Laptops & Computing', sale: 499.99, usual: 699.99, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=samsung+galaxy+s26+fe', source: 'Best Buy release, 17 Nov', note: '$200 off the new FE phone.' },

  { id: 'tcl-65-fire', name: 'TCL 65-inch 4K UHD HDR Smart TV with Fire TV', store: 'Best Buy', category: 'TVs', sale: 229.99, usual: 469.99, link: 'https://www.bestbuy.com/site/searchpage.jsp?st=tcl+65+inch+4k+fire+tv', source: 'Best Buy release, 17 Nov', note: 'The headline TV deal: a 65-inch 4K set for $230.' },
  { id: 'hisense-75-roku', name: 'Hisense 75-inch H5R1 4K Roku TV', store: 'Walmart', category: 'TVs', sale: 328, usual: 668, link: 'https://www.walmart.com/search?q=hisense+75+inch+h5r1+roku+tv', source: 'Walmart ad / DansDeals', note: '75 inches of 4K for less than $350.' },
  { id: 'hisense-65-roku', name: 'Hisense 65-inch H5R1 4K Roku TV', store: 'Walmart', category: 'TVs', sale: 228, usual: 398, link: 'https://www.walmart.com/search?q=hisense+65+inch+h5r1+roku+tv', source: 'TradingView / Benzinga', note: 'The cheapest big-screen 4K in the sale.' },
  { id: 'samsung-frame-55', name: 'Samsung 55-inch The Frame TV', store: 'Target', category: 'TVs', sale: 899.99, usual: 1199.99, link: 'https://www.target.com/s?searchTerm=samsung+the+frame+55', source: 'flashdealfeed / Target', note: 'The art TV, $300 off.' },
  { id: 'lg-c5-83', name: 'LG 83-inch C5 OLED TV', store: 'Walmart', category: 'TVs', sale: 2789.95, usual: 5399.99, link: 'https://www.walmart.com/search?q=lg+83+inch+c5+oled+tv', source: 'svrdeals / Walmart', note: 'The biggest dollar saving in this list: $2,610 off.' },

  { id: 'dyson-v9', name: 'Dyson V9 Motorbar Cordless Vacuum', store: 'Target', category: 'Home & Kitchen', sale: 269.99, usual: 599.99, link: 'https://www.target.com/s?searchTerm=dyson+v9+motorbar', source: 'flashdealfeed / Target', note: 'More than half off a cordless Dyson.' },
  { id: 'dyson-v12', name: 'Dyson V12 Detect Slim Cordless Vacuum', store: 'Walmart', category: 'Home & Kitchen', sale: 399.99, usual: 729.99, link: 'https://www.walmart.com/search?q=dyson+v12+detect+slim', source: 'svrdeals / Walmart', note: 'The best Dyson price on the verified Walmart list.' },
  { id: 'ninja-kitchen', name: 'Ninja Kitchen System with BlendSense', store: 'Amazon', category: 'Home & Kitchen', sale: 179, usual: 249, link: 'https://www.amazon.com/s?k=ninja+kitchen+system+blendsense', source: 'CNN Underscored via neeshu', note: '$70 off the blender-and-processor system.' },
  { id: 'kitchenaid-mixer', name: 'KitchenAid Classic 4.5-Qt Stand Mixer', store: 'Target', category: 'Home & Kitchen', sale: 279.99, usual: 399.99, link: 'https://www.target.com/s?searchTerm=kitchenaid+classic+stand+mixer', source: 'topsave / Target', note: 'The classic mixer, $120 off with strong ratings.' },
  { id: 'keurig-kexpress', name: 'Keurig K-Express Coffee Maker', store: 'Amazon', category: 'Home & Kitchen', sale: 59, usual: 89, link: 'https://www.amazon.com/s?k=keurig+k-express', source: 'CNN Underscored via neeshu', note: 'A third off the single-serve brewer.' },

  { id: 'switch2-bundle', name: 'Nintendo Switch 2 + Mario Kart World Bundle', store: 'Target', category: 'Gaming & Toys', sale: 499.99, usual: 549.99, link: 'https://www.target.com/s?searchTerm=nintendo+switch+2+mario+kart+world+bundle', source: 'topsave / Target', note: 'Only 9% off — a routine sale, not a bargain. Buy it for the console, not the discount.' },
  { id: 'gow-ragnarok', name: 'God of War Ragnarök (PS5)', store: 'Walmart', category: 'Gaming & Toys', sale: 30, usual: 69, link: 'https://www.walmart.com/search?q=god+of+war+ragnarok+ps5', source: 'svrdeals / Walmart', note: 'A flagship PS5 game for less than half price.' },
  { id: 'lego-grogu', name: 'LEGO Star Wars Grogu with Hover Pram (75403)', store: 'Walmart', category: 'Gaming & Toys', sale: 64.99, usual: 99.99, link: 'https://www.walmart.com/search?q=lego+grogu+hover+pram+75403', source: 'topsave / Walmart', note: '1,048 pieces, $35 off.' },
  { id: 'quest-3s', name: 'Meta Quest 3S 128GB Bundle', store: 'Target', category: 'Gaming & Toys', sale: 297.49, usual: 349.99, link: 'https://www.target.com/s?searchTerm=meta+quest+3s+128gb', source: 'flashdealfeed / Target', note: 'Entry VR, $52.50 off.' },
  { id: 'fc-27', name: 'EA Sports FC 27 (PS5)', store: 'Walmart', category: 'Gaming & Toys', sale: 29.97, usual: 69.99, link: 'https://www.walmart.com/search?q=ea+sports+fc+27+ps5', source: 'DansDeals / Walmart', note: "This season's football game at less than half its $69.99 list price." },

  { id: 'kindle-paperwhite', name: 'Amazon Kindle Paperwhite', store: 'Amazon', category: 'Streaming & Smart Home', sale: 129.99, usual: 199.99, link: 'https://www.amazon.com/s?k=kindle+paperwhite', source: "Tom's Guide via techresearchonline", note: '$70 off the e-reader.' },
  { id: 'fire-tv-stick', name: 'Amazon Fire TV Stick 4K Plus', store: 'Amazon', category: 'Streaming & Smart Home', sale: 29, usual: 69, link: 'https://www.amazon.com/s?k=fire+tv+stick+4k+plus', source: "Tom's Guide via techresearchonline", note: 'Streaming stick at 58% off.' },
  { id: 'echo-spot', name: 'Amazon Echo Spot', store: 'Amazon', category: 'Streaming & Smart Home', sale: 44, usual: 109, link: 'https://www.amazon.com/s?k=echo+spot', source: "Tom's Guide via techresearchonline", note: 'The smart alarm clock, 60% off.' },
  { id: 'disney-hulu', name: 'Disney+ & Hulu Bundle (ad-supported)', store: 'Disney+', category: 'Streaming & Smart Home', sale: 4.99, usual: 12.99, per: 'mo', link: 'https://www.disneyplus.com/', source: 'Medium / Disney+ offer', note: '62% off for 12 months — $96 saved over the year. Ends 30 Nov.' },
  { id: 'apple-tv-plus', name: 'Apple TV+ (6 months)', store: 'Apple TV+', category: 'Streaming & Smart Home', sale: 6.99, usual: 14.99, per: 'mo', link: 'https://tv.apple.com/', source: 'Medium / Apple offer', note: 'Over half off ad-free originals through 30 Nov.' },
];

export function discountOf(d) {
  return Math.round((1 - d.sale / d.usual) * 100);
}

export function savedOf(d) {
  return d.usual - d.sale;
}

// The verdict: a plain reading of the discount, so a small cut can never
// dress up as a bargain. `lowest` marks a price the trackers call the
// season's floor.
export function verdictOf(d) {
  const pct = discountOf(d);
  if (d.lowest) return { label: 'Real deal · lowest of the season', cls: 'real' };
  if (pct >= 50) return { label: 'Real deal', cls: 'real' };
  if (pct >= 30) return { label: 'Strong price', cls: 'strong' };
  if (pct >= 15) return { label: 'Decent deal', cls: 'decent' };
  return { label: 'Routine sale', cls: 'routine' };
}

export function money(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
}
