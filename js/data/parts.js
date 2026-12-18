/**
 * data/parts.js: the catalogue for the Parts shop (shop.html) and the
 * photo credits (credits.html).
 *
 * DEMO DATA. Every item, price and stock level here is made up for the
 * demo. Nothing is sold, charged or shipped. Compatibility notes are plain
 * text to help a student find the right part; they are not official parts
 * from any device maker.
 *
 * Each item:
 *   id          unique, used in the cart
 *   name        what it is
 *   category    'Phone' | 'Tablet' | 'Laptop' | 'Tools'
 *   compat      which devices it fits, in plain words
 *   description one or two sentences
 *   price       regular price in US dollars (the member price is worked
 *               out from PLUS.discount in js/plan.js, never typed in)
 *   stock       how many are left (0 means out of stock)
 *   difficulty  'Easy' | 'Moderate' | 'Hard' for the repair, or null for tools
 *   guide       a repair guide on this site, or null
 *   icon        the drawing shown when there is no photo (see js/pages/shop.js)
 *   image       null, or { src, alt, credit } where credit is an id in CREDITS
 *
 * Photos: only openly licensed photos (CC0, public domain, CC BY, CC BY-SA)
 * whose licence and author were checked on their Wikimedia Commons file
 * page. Each one needs an entry in CREDITS, which credits.html lists. To add
 * one, set image.src to
 *   https://commons.wikimedia.org/wiki/Special:FilePath/<File_name>?width=640
 * (file name URL-encoded) and add its credit below. If a photo fails to load,
 * the shop shows the drawing instead.
 */
import { PLUS } from '../plan.js';

export const CATEGORIES = ['Phone', 'Tablet', 'Laptop', 'Tools'];

/**
 * Every photo used anywhere on the site:
 * { id, title, author, licence, licenceUrl, source, src }
 * This build ships with no photos: the licences could not be checked on
 * their Commons file pages when it was made, so the shop uses its own
 * drawings instead.
 */
export const CREDITS = [];

export const PARTS = [
  /* ---------- Phone ---------- */
  {
    id: 'ph-battery-61', category: 'Phone', icon: 'battery',
    name: 'Replacement battery for 6.1-inch phones',
    compat: 'Fits many iPhone 12 and 13 models. Check your model number first.',
    description: 'A new cell with the connector and pull tabs fitted. Brings back a full day of charge on a worn phone.',
    price: 29.99, stock: 14, difficulty: 'Moderate',
    guide: 'guides.html#phone-battery-replacement', image: null,
  },
  {
    id: 'ph-battery-67', category: 'Phone', icon: 'battery',
    name: 'Replacement battery for 6.4 to 6.7-inch phones',
    compat: 'Fits many Galaxy S21 and S22 models. Sold by model number.',
    description: 'A new cell with adhesive strips in the box. For phones that die early or shut down in the cold.',
    price: 27.99, stock: 3, difficulty: 'Moderate',
    guide: 'guides.html#phone-battery-replacement', image: null,
  },
  {
    id: 'ph-screen-61', category: 'Phone', icon: 'screen',
    name: 'Screen assembly, 6.1-inch OLED',
    compat: 'Fits many iPhone 12 and 12 Pro models.',
    description: 'Glass, touch layer and display in one piece, so you only move the small parts across.',
    price: 89.0, stock: 6, difficulty: 'Hard',
    guide: 'guides.html?q=screen', image: null,
  },
  {
    id: 'ph-screen-65', category: 'Phone', icon: 'screen',
    name: 'Screen assembly with frame, 6.5-inch LCD',
    compat: 'Fits many budget Android phones. Sold by model number.',
    description: 'Comes already fitted in a new frame, which makes it one of the easier screen swaps.',
    price: 49.0, stock: 0, difficulty: 'Moderate',
    guide: 'guides.html?q=screen', image: null,
  },
  {
    id: 'ph-usbc-port', category: 'Phone', icon: 'port',
    name: 'USB-C charging port board',
    compat: 'Fits many Android phones with a plug-in port board.',
    description: 'Fixes loose cables, slow charging and a port that only works at an angle, once cleaning has not helped.',
    price: 14.5, stock: 22, difficulty: 'Moderate',
    guide: 'guides.html#phone-slow-charging', image: null,
  },
  {
    id: 'ph-back-glass', category: 'Phone', icon: 'back',
    name: 'Back glass panel with adhesive',
    compat: 'Fits many 6.1-inch phones with a glass back. Sold by model number.',
    description: 'Replaces a cracked back so sharp edges and moisture stay out.',
    price: 19.99, stock: 9, difficulty: 'Hard',
    guide: 'guides.html#phone-cracked-back-glass', image: null,
  },
  {
    id: 'ph-lens-cover', category: 'Phone', icon: 'lens',
    name: 'Rear camera lens cover glass, pack of 3',
    compat: 'Fits most phones with round lens covers up to 12 mm.',
    description: 'A cracked lens cover makes photos hazy. These sit on top of the camera and stick in place.',
    price: 8.99, stock: 30, difficulty: 'Easy',
    guide: 'guides.html#phone-camera-blurry', image: null,
  },
  {
    id: 'ph-protector', category: 'Phone', icon: 'protector',
    name: 'Tempered glass screen protector, pack of 2',
    compat: 'Sizes for most 6.1 to 6.7-inch phones.',
    description: 'Comes with an alignment frame and dust stickers, so it goes on straight the first time.',
    price: 9.99, stock: 40, difficulty: 'Easy',
    guide: 'guides.html#phone-screen-protector', image: null,
  },

  /* ---------- Tablet ---------- */
  {
    id: 'tb-battery-10', category: 'Tablet', icon: 'battery',
    name: 'Replacement battery for 10 to 11-inch tablets',
    compat: 'Fits many iPad 9th and 10th generation models.',
    description: 'A two-cell pack with new adhesive. Tablet batteries are glued in, so set aside an afternoon.',
    price: 39.99, stock: 5, difficulty: 'Hard',
    guide: 'guides.html?q=battery', image: null,
  },
  {
    id: 'tb-digitizer-102', category: 'Tablet', icon: 'tablet',
    name: 'Touch glass (digitizer), 10.2-inch',
    compat: 'Fits many 10.2-inch tablets where the glass and display are separate.',
    description: 'Replaces cracked front glass that still shows a picture underneath. Adhesive included.',
    price: 34.99, stock: 2, difficulty: 'Hard',
    guide: 'guides.html#tab-screen-unresponsive', image: null,
  },
  {
    id: 'tb-charge-flex', category: 'Tablet', icon: 'flex',
    name: 'Charging port flex cable',
    compat: 'Fits many tablets with a separate port cable. Sold by model number.',
    description: 'For a tablet that only charges with the cable held in one position.',
    price: 16.99, stock: 11, difficulty: 'Hard',
    guide: 'guides.html#tab-wont-charge', image: null,
  },
  {
    id: 'tb-stylus-tips', category: 'Tablet', icon: 'stylus',
    name: 'Replacement stylus tips, pack of 4',
    compat: 'Fits many first and second generation tablet pencils.',
    description: 'A worn tip skips and scratches. These screw straight on, no tools needed.',
    price: 12.99, stock: 25, difficulty: 'Easy',
    guide: 'guides.html#acc-stylus-not-working', image: null,
  },

  /* ---------- Laptop ---------- */
  {
    id: 'lp-ssd-1tb', category: 'Laptop', icon: 'ssd',
    name: '1 TB NVMe SSD, M.2 2280',
    compat: 'Fits most laptops from 2016 on with an M.2 2280 slot.',
    description: 'The biggest speed-up an older laptop can get. Faster start-up and room for coursework and games.',
    price: 64.99, stock: 18, difficulty: 'Easy',
    guide: 'guides.html#laptop-ssd-upgrade', image: null,
  },
  {
    id: 'lp-ssd-2230', category: 'Laptop', icon: 'ssd',
    name: '512 GB NVMe SSD, M.2 2230',
    compat: 'Fits many thin laptops and handheld PCs with the short 2230 slot.',
    description: 'The short size used in thin and light machines. Check your slot length before you order.',
    price: 44.99, stock: 4, difficulty: 'Moderate',
    guide: 'guides.html#laptop-ssd-upgrade', image: null,
  },
  {
    id: 'lp-ram-ddr4-16', category: 'Laptop', icon: 'ram',
    name: '16 GB DDR4 SO-DIMM, 3200 MHz',
    compat: 'Fits most laptops with a DDR4 memory slot. Soldered memory cannot be upgraded.',
    description: 'Lets you keep a browser full of tabs and a video call open without slowing down.',
    price: 36.99, stock: 20, difficulty: 'Easy',
    guide: 'guides.html#laptop-add-ram', image: null,
  },
  {
    id: 'lp-ram-ddr5-16', category: 'Laptop', icon: 'ram',
    name: '16 GB DDR5 SO-DIMM, 5600 MHz',
    compat: 'Fits laptops with a DDR5 SO-DIMM slot, mostly from 2022 on.',
    description: 'For newer laptops. DDR5 will not fit a DDR4 slot: the notch is in a different place.',
    price: 49.99, stock: 1, difficulty: 'Easy',
    guide: 'guides.html#laptop-add-ram', image: null,
  },
  {
    id: 'lp-battery-50wh', category: 'Laptop', icon: 'lbattery',
    name: 'Laptop battery, 3-cell 50 Wh',
    compat: 'Fits many 14-inch business laptops. Sold by model number.',
    description: 'A screw-in internal battery. Match the part number printed on your old battery.',
    price: 59.99, stock: 7, difficulty: 'Moderate',
    guide: 'guides.html#laptop-battery', image: null,
  },
  {
    id: 'lp-keyboard-14', category: 'Laptop', icon: 'keyboard',
    name: 'Replacement keyboard, US layout',
    compat: 'Fits many 14-inch laptops with a separate keyboard. Sold by model number.',
    description: 'For sticky or dead keys after a spill. Some laptops need the top case swapped instead.',
    price: 32.99, stock: 8, difficulty: 'Hard',
    guide: 'guides.html#laptop-keyboard-spill', image: null,
  },
  {
    id: 'lp-fan-5v', category: 'Laptop', icon: 'fan',
    name: 'Cooling fan, 5 V blower',
    compat: 'Fits many 13 to 15-inch laptops. Sold by model number.',
    description: 'For a fan that rattles or grinds even after cleaning. Quieter and cooler right away.',
    price: 18.99, stock: 13, difficulty: 'Moderate',
    guide: 'guides.html#laptop-fan-noise-dust', image: null,
  },
  {
    id: 'lp-usbc-cable', category: 'Laptop', icon: 'cable',
    name: 'USB-C to USB-C cable, 100 W, 2 m',
    compat: 'Works with laptops, tablets and phones that charge over USB-C.',
    description: 'Rated for full laptop charging power. Rules out a tired cable before you replace a port.',
    price: 12.99, stock: 50, difficulty: null,
    guide: 'guides.html#laptop-usbc-charging', image: null,
  },

  /* ---------- Tools ---------- */
  {
    id: 'tl-driver-kit', category: 'Tools', icon: 'driver',
    name: 'Precision screwdriver kit, 64 bits',
    compat: 'Phillips, Torx, Pentalobe, Tri-point and hex bits for phones, tablets and laptops.',
    description: 'A magnetic driver with a spinning cap and every bit a student repair is likely to need.',
    price: 24.99, stock: 35, difficulty: null,
    guide: null, image: null,
  },
  {
    id: 'tl-opening-kit', category: 'Tools', icon: 'picks',
    name: 'Opening tool kit',
    compat: 'For glued phones and tablets.',
    description: 'Six thin plastic picks, two spudgers, a suction handle and tweezers, in a zip case.',
    price: 11.99, stock: 28, difficulty: null,
    guide: null, image: null,
  },
  {
    id: 'tl-spudger-3', category: 'Tools', icon: 'spudger',
    name: 'Nylon spudgers, pack of 3',
    compat: 'For connectors, clips and cables in any device.',
    description: 'Pops connectors off and opens clips without scratching or shorting anything.',
    price: 5.99, stock: 60, difficulty: null,
    guide: null, image: null,
  },
  {
    id: 'tl-suction-2', category: 'Tools', icon: 'suction',
    name: 'Suction handles, pack of 2',
    compat: 'For lifting phone screens and tablet glass.',
    description: 'Gives you something to pull on while you slide a pick into the gap.',
    price: 6.49, stock: 0, difficulty: null,
    guide: null, image: null,
  },
  {
    id: 'tl-esd-strap', category: 'Tools', icon: 'strap',
    name: 'Anti-static wrist strap',
    compat: 'For any repair where you touch a circuit board.',
    description: 'Clips to a grounded metal point and keeps static off memory, drives and boards.',
    price: 7.99, stock: 24, difficulty: null,
    guide: null, image: null,
  },
  {
    id: 'tl-thermal-paste', category: 'Tools', icon: 'paste',
    name: 'Thermal paste, 4 g syringe',
    compat: 'For laptop processors and graphics chips.',
    description: 'Non-conductive, so a little too much will not short anything. Enough for several repastes.',
    price: 8.49, stock: 31, difficulty: null,
    guide: 'guides.html#laptop-thermal-paste', image: null,
  },
  {
    id: 'tl-adhesive', category: 'Tools', icon: 'adhesive',
    name: 'Pre-cut adhesive strips for phones',
    compat: 'Shapes for most 6.1 to 6.7-inch phone screens and batteries.',
    description: 'Reseals a phone after a repair so it sits flat and keeps dust out.',
    price: 6.99, stock: 19, difficulty: null,
    guide: null, image: null,
  },
];

/** The member price for a regular price, rounded to cents. */
export function memberPrice(price) {
  return Math.round(price * (1 - PLUS.discount) * 100) / 100;
}

export function findPart(id) {
  return PARTS.find((p) => p.id === id) || null;
}
