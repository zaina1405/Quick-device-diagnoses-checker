/**
 * Troubleshooter content — a decision tree.
 *
 * symptoms: what the person picks first. `start` is the first node id.
 * nodes:    either a QUESTION   { q, help?, options: [{ label, hint?, next, devices? }] }
 *           or an OUTCOME       { kind: 'diy' | 'shop' | 'danger', title, why, steps, warn?, ifNot?, test? }
 *
 * Any text can be a plain string or a per-device object:
 *   { phone: '…', tablet: '…', laptop: '…', all: '…' }
 * The renderer picks the device's text, falls back to `all`, and skips
 * list items that have nothing for that device. `test` links to a check.
 */

export const devices = [
  { id: 'phone', label: 'Phone' },
  { id: 'tablet', label: 'Tablet' },
  { id: 'laptop', label: 'Laptop' },
];

export const symptoms = [
  { id: 'no-power', label: 'Won\'t turn on', start: 'np1' },
  { id: 'not-charging', label: 'Won\'t charge or charges slowly', start: 'nc1' },
  { id: 'battery-drain', label: 'Battery runs out fast', start: 'bd1' },
  { id: 'swollen', label: 'Battery swollen, or case or screen bulging', start: 'out-swollen' },
  { id: 'screen', label: 'Screen cracked, lines, flicker or touch problems', start: 'sc1' },
  { id: 'slow', label: 'Slow or freezing', start: 'sl1' },
  { id: 'hot', label: 'Gets too hot or the fan is loud', start: 'ht1' },
  { id: 'sound', label: 'No sound or crackly sound', start: 'so1' },
  { id: 'mic', label: 'People can\'t hear me', start: 'mi1' },
  { id: 'camera', label: 'Camera blurry, black or shaky', start: 'ca1' },
  { id: 'wifi', label: 'Wi-Fi or Bluetooth problems', start: 'wi1' },
  { id: 'keyboard', label: 'Keyboard or trackpad problems', start: 'kb1', devices: ['laptop'] },
  { id: 'water', label: 'It got wet', start: 'out-water' },
];

// Reused instructions
const FORCE_RESTART = {
  phone: 'Force restart: on iPhone 8 or newer, press and release volume up, press and release volume down, then hold the side button until the Apple logo appears. On Samsung and many other Android phones, hold the side (power) button and volume down together until the phone restarts. On a Google Pixel, hold the power button for up to 60 seconds until the G logo appears.',
  tablet: 'Force restart: on an iPad without a Home button, press and quickly release the volume button nearest the top button, then the volume button farthest from it, then hold the top button until the Apple logo appears. With a Home button, hold Home and the top button together until the Apple logo appears. On Android tablets, hold power and volume down together until it restarts.',
  laptop: 'Force restart: hold the power button for 10 to 15 seconds until everything switches off, wait a few seconds, then press it again.',
};

export const nodes = {
  /* ---------------- Won't turn on ---------------- */
  np1: {
    q: 'Plug it into a charger you know works and leave it for 30 minutes. Is there any sign of life?',
    help: 'A charging icon, a light, a sound, a vibration or a fan spinning all count.',
    options: [
      { label: 'Yes, it shows it\'s charging', next: 'np2' },
      { label: 'Nothing at all', next: 'np3' },
    ],
  },
  np2: {
    q: 'Still plugged in, try a force restart. Did it start?',
    help: FORCE_RESTART,
    options: [
      { label: 'Yes, it started', next: 'out-np-fixed' },
      { label: 'No, the screen stays black', next: 'np4' },
    ],
  },
  np3: {
    q: 'Have you tried a different cable, a different charger and a different wall socket?',
    options: [
      { label: 'Not yet', next: 'out-np-cable' },
      { label: 'Yes, still nothing', next: 'out-np-shop' },
    ],
  },
  np4: {
    q: 'Even with a black screen, does it make sounds, vibrate, or show lights?',
    help: { all: 'Try calling the phone, plugging it in again, or pressing the volume buttons.', laptop: 'Look for keyboard lights, the power light, or the fan running.' },
    options: [
      { label: 'Yes, it seems to be on', next: 'out-dark-screen' },
      { label: 'No, nothing', next: 'out-np-shop' },
    ],
  },
  'out-np-fixed': {
    kind: 'diy',
    title: 'It was frozen or fully drained',
    why: 'A battery that drains to zero, or software that freezes, can make a device look dead. A force restart while charging usually brings it back.',
    steps: [
      'Let it charge to at least 50% before using it heavily.',
      'Install any system updates, since freezes are often fixed in updates.',
      { phone: 'Check battery health in your settings (see the FAQ). An old battery can shut down suddenly even when it shows charge left.', tablet: 'Check battery health in your settings (see the FAQ). An old battery can shut down suddenly.', laptop: 'Check battery health (see the FAQ). An old battery can shut the laptop off suddenly.' },
      'Run the battery check here to confirm the charger is detected.',
    ],
    ifNot: 'If it keeps dying with charge left, the battery is probably worn out. Battery replacement is one of the cheapest repairs.',
    test: 'battery',
  },
  'out-np-cable': {
    kind: 'diy',
    title: 'Rule out the charger first',
    why: 'Cables and chargers fail far more often than devices. It\'s free to check.',
    steps: [
      'Try a cable and charger that you know work with another device.',
      'Try a different wall socket, not a laptop USB port or a power strip.',
      'Shine a light into the charging port. Gently remove lint with a wooden toothpick (never metal) with the device switched off.',
      'Leave it on the working charger for 30 minutes, then try a force restart.',
      FORCE_RESTART,
    ],
    ifNot: 'If a known-good charger and a clean port don\'t help, come back and choose "Yes, still nothing".',
  },
  'out-np-shop': {
    kind: 'shop',
    title: 'This needs a repair shop',
    why: 'No response to a working charger usually means a dead battery, a broken charging port or a fault on the main board. All need opening the device.',
    steps: [
      'Tell the shop: no lights, sounds or charging icon with a known-good charger after 30 minutes.',
      'Ask whether they can check the battery and charging port first, since those are the cheaper fixes.',
      { phone: 'Your photos may still be safe in cloud backup (iCloud or Google). Check from another device before the repair.' },
    ],
  },
  'out-dark-screen': {
    kind: 'shop',
    title: 'The device is on, but the screen isn\'t showing anything',
    why: 'If it makes sounds or lights up but the screen stays black, the display or its connector has likely failed, not the whole device.',
    steps: [
      { laptop: 'Connect an external monitor or TV with HDMI or USB-C. If the picture appears there, the laptop\'s own screen or its cable is faulty and your data is fine.' },
      { laptop: 'Shine a torch at the screen at an angle. If you can faintly see an image, the backlight has failed, which is often cheaper to fix.' },
      { phone: 'Shine a torch at the screen at an angle. A faint image means the backlight or display has failed.', tablet: 'Shine a torch at the screen at an angle. A faint image means the backlight or display has failed.' },
      'Tell the shop it powers on (sounds, lights) but the display stays black. That points them at the screen, not the board.',
    ],
  },

  /* ---------------- Won't charge ---------------- */
  nc1: {
    q: 'Try a different cable and charger that work with another device. What happens?',
    options: [
      { label: 'It charges now', next: 'out-nc-cable' },
      { label: 'It stops at 80% or so', next: 'out-nc-limit' },
      { label: 'Still not charging, or very slow', next: 'nc2' },
    ],
  },
  nc2: {
    q: 'Shine a light into the charging port. Can you see lint, dust or anything inside?',
    options: [
      { label: 'Yes, or I\'m not sure', next: 'out-nc-clean' },
      { label: 'It\'s clean', next: 'nc3' },
    ],
  },
  nc3: {
    q: 'Does the plug feel loose, or does it only charge at a certain angle?',
    options: [
      { label: 'Yes, it\'s loose or fussy', next: 'out-nc-port' },
      { label: 'No, it fits firmly', next: 'out-nc-battery' },
    ],
  },
  'out-nc-cable': {
    kind: 'diy',
    title: 'Your cable or charger was the problem',
    why: 'Cables break inside near the plug long before they look damaged.',
    steps: [
      'Use the working cable and charger from now on.',
      'Recycle the faulty one at an e-waste drop-off, so nobody else gets stuck with it.',
      'When buying a replacement, choose a certified cable from a known brand. Very cheap chargers can be unsafe.',
    ],
    test: 'battery',
  },
  'out-nc-limit': {
    kind: 'diy',
    title: 'That\'s probably a battery-saving feature, not a fault',
    why: 'Many devices hold the battery at 80% to make it last longer.',
    steps: [
      { phone: 'iPhone 15 or later: Settings > Battery > Charging, where Charge Limit can be set from 80% to 100%. Older iPhones: Settings > Battery > Battery Health & Charging > Optimized Battery Charging, which can pause at 80%. Samsung: Settings > Battery > Battery protection. Pixel: Settings > Battery > Battery health > Charging optimization (Adaptive Charging or Limit to 80%).', tablet: 'iPad: check Settings > Battery > Battery Health for an 80% limit on newer models. Samsung tablets: Settings > Battery > Battery protection.' },
      { laptop: 'Check your laptop maker\'s app (for example Lenovo Vantage or MyASUS) or its BIOS settings for a battery charge limit. Mac: System Settings > Battery, click the info button next to Charging, and look for Charge Limit or Optimized Battery Charging.' },
      'Turn the limit off if you need a full charge today, or leave it on to keep the battery healthy longer.',
    ],
  },
  'out-nc-clean': {
    kind: 'diy',
    title: 'Clean the charging port',
    why: 'Pocket lint packs into the port and stops the plug going all the way in. This is one of the most common "broken charging" causes.',
    steps: [
      'Switch the device off completely.',
      'Use a wooden or plastic toothpick to gently scrape lint out of the port, working along the sides. Never use metal (pins, needles) or liquid.',
      'Blow gently into the port. Don\'t use compressed air on a phone (Apple advises against it on iPhone).',
      'Plug in again. The plug should click in further than before.',
      'Run the battery check here to confirm the charger is detected.',
    ],
    ifNot: 'If it\'s clean and still won\'t charge, the port may be worn. Come back and choose "It\'s clean".',
    test: 'battery',
  },
  'out-nc-port': {
    kind: 'shop',
    title: 'The charging port is likely worn or damaged',
    why: 'A loose fit means the contacts inside the port are bent or worn. Replacing a port is usually one of the cheaper repairs.',
    steps: [
      'Tell the shop it only charges at an angle or feels loose, after cleaning.',
      { laptop: 'If your laptop charges over USB-C, try a different USB-C port on the laptop first.' },
      'Until it\'s fixed, avoid wiggling the cable, which can damage the board behind the port.',
    ],
  },
  'out-nc-battery': {
    kind: 'shop',
    title: 'The battery or charging circuit needs a check',
    why: 'With a good charger and a clean, firm port, the remaining causes are a failed battery or a fault in the charging circuit.',
    steps: [
      'Check battery health in settings first (see the FAQ). Low health points to the battery, which is a common and affordable fix.',
      'Tell the shop which chargers you tried and that the port is clean and firm.',
    ],
    test: 'battery',
  },

  /* ---------------- Battery drain ---------------- */
  bd1: {
    q: 'How old is the device?',
    options: [
      { label: 'Less than 2 years', next: 'bd2' },
      { label: '2 years or more', next: 'out-bd-old' },
    ],
  },
  bd2: {
    q: 'Did it start after an update or a new app?',
    options: [
      { label: 'Yes, around then', next: 'out-bd-app' },
      { label: 'No, or not sure', next: 'out-bd-settings' },
    ],
  },
  'out-bd-old': {
    kind: 'shop',
    title: 'The battery is probably worn out',
    why: 'Lithium batteries lose capacity with every charge. After 2 to 3 years many hold noticeably less. A new battery can make an old device feel new, for much less than replacing it.',
    steps: [
      'Check battery health first (the FAQ explains where). Below about 80% means a replacement will help a lot.',
      { phone: 'Phone batteries are glued in, so a shop replacement is safer than doing it yourself.', tablet: 'Tablet batteries are glued in behind the screen, so this is a job for a shop.', laptop: 'Many laptops have batteries held in with screws. Search your exact model with "battery replacement" to see if it\'s a DIY job, or ask a shop.' },
      'Meanwhile, the settings tips in "Less than 2 years" will stretch each charge.',
    ],
    warn: ['Never use a battery that\'s swollen, punctured or very hot.'],
  },
  'out-bd-app': {
    kind: 'diy',
    title: 'An app or update is using the battery',
    why: 'After an update, phones re-index photos and files for a day or two, which drains faster. A misbehaving app can drain it constantly.',
    steps: [
      { phone: 'Open Settings > Battery and look at which apps use the most. Anything you barely use near the top is a suspect.', tablet: 'Open Settings > Battery and look at which apps use the most.', laptop: 'Windows: Settings > System > Power & battery > Battery usage. Mac: Activity Monitor > Energy tab.' },
      'Update or delete the suspect app, then restart.',
      'After a big system update, give it 48 hours before judging.',
      'Install the latest updates, since battery bugs are often fixed quickly.',
    ],
    ifNot: 'If drain continues for more than a week, check battery health.',
  },
  'out-bd-settings': {
    kind: 'diy',
    title: 'Tune the biggest battery drains',
    why: 'Screen brightness, signal and background activity use the most power.',
    steps: [
      'Turn on auto-brightness and lower the screen timeout.',
      'Turn on dark mode (helps a lot on phones with OLED screens).',
      'Check battery usage in settings for apps that run in the background, and restrict them.',
      { phone: 'Weak mobile signal drains the battery fast. On Wi-Fi at home, it can help to turn on Wi-Fi calling.' },
      { laptop: 'Close browser tabs you aren\'t using and remove extensions you don\'t need.' },
      'Check battery health (see the FAQ). A low score explains fast drain on any age of device.',
    ],
  },

  /* ---------------- Swollen battery ---------------- */
  'out-swollen': {
    kind: 'danger',
    title: 'Stop using it and get the battery replaced',
    why: 'A swollen lithium battery is filled with gas from a chemical breakdown. It can catch fire if punctured, bent or charged. Signs include a screen lifting at the edge, a back that rocks on a table, or a trackpad that\'s raised or hard to click.',
    steps: [
      'Unplug it and switch it off. Don\'t charge it again.',
      'Don\'t press on it, try to flatten it, or open it yourself.',
      'Put it on a hard, non-flammable surface (tile or concrete), away from bedding and paper.',
      'Take it to a repair shop or the manufacturer for a battery replacement soon. Many will replace just the battery.',
      'If it gets hot, hisses, smokes or smells sweet or like chemicals, move away from it and call your local emergency number.',
    ],
    warn: [
      'Never throw a swollen battery in household rubbish or recycling bins. Use a battery or e-waste drop-off.',
      'Don\'t post or fly with it.',
    ],
  },

  /* ---------------- Screen ---------------- */
  sc1: {
    q: 'What do you see?',
    options: [
      { label: 'Cracked glass, but picture and touch work', next: 'out-sc-crack' },
      { label: 'Lines, coloured patches or black ink-like spots', next: 'out-sc-display' },
      { label: 'Flickering or very dim', next: 'sc2' },
      { label: 'Parts don\'t respond to touch', next: 'sc3', devices: ['phone', 'tablet'] },
      { label: 'Black, but the device seems on', next: 'out-dark-screen' },
    ],
  },
  sc2: {
    q: 'What changes the flicker?',
    options: [
      { label: 'Moving the lid', next: 'out-sc-cable', devices: ['laptop'] },
      { label: 'Brightness, or certain apps', next: 'out-sc-flicker' },
      { label: 'Nothing, it just flickers', next: 'out-sc-display' },
    ],
  },
  sc3: {
    q: 'Take off the case and screen protector, clean the screen, and restart. Still dead spots?',
    help: 'Thick or cracked screen protectors are a common cause of touch problems.',
    options: [
      { label: 'That fixed it', next: 'out-sc-touch-ok' },
      { label: 'Still dead spots', next: 'out-sc-touch' },
    ],
  },
  'out-sc-crack': {
    kind: 'shop',
    title: 'Protect it now, replace the glass when you can',
    why: 'Cracks spread with drops and temperature changes, and let in dust and moisture. On many devices the glass and display are one part, so the whole screen is replaced.',
    steps: [
      'Put a screen protector or clear tape over the crack to stop glass splinters.',
      'Back up your data in case the display fails suddenly.',
      'Run the touch grid and screen colour checks to see if anything else is damaged. Tell the shop the results.',
      'Ask the shop about third-party versus original screens. Third-party is cheaper but can be dimmer or less accurate.',
    ],
    test: 'touch',
  },
  'out-sc-display': {
    kind: 'shop',
    title: 'The display panel is damaged',
    why: 'Lines, patches and ink-like blotches come from damage inside the display itself, often from a drop or pressure. They usually spread over time and can\'t be fixed with settings.',
    steps: [
      'Run the screen colour check to see the damage clearly, and take a photo of it for the shop.',
      'Back up your data now, while you can still see the screen.',
      { laptop: 'Connect an external monitor in the meantime so you can keep working.' },
    ],
    test: 'screen',
  },
  'out-sc-cable': {
    kind: 'shop',
    title: 'The screen cable in the hinge is probably worn',
    why: 'The display cable runs through the hinge and bends every time you open the lid. Flicker that changes with the lid angle is a classic sign.',
    steps: [
      'Connect an external monitor to keep working in the meantime.',
      'Tell the shop it changes with the lid angle. A cable is usually much cheaper than a whole screen.',
      'Open and close the lid gently from the middle, not a corner, until it\'s fixed.',
    ],
  },
  'out-sc-flicker': {
    kind: 'diy',
    title: 'Likely a software or settings cause',
    why: 'Flicker that changes with brightness or apps is usually drivers, refresh rate or brightness settings rather than broken hardware.',
    steps: [
      'Install system updates and restart.',
      'Turn auto-brightness off and set brightness to a fixed level to see if the flicker stops.',
      { phone: 'If your phone has a high refresh rate option (Smooth display or ProMotion settings), try switching it to standard.', tablet: 'Try switching off any high refresh rate setting.' },
      { laptop: 'Windows: update the graphics driver from your laptop maker\'s support page, and check Settings > System > Display > Advanced display for the refresh rate.' },
      'If it only happens in one app, update or reinstall that app.',
    ],
    ifNot: 'If flicker stays after updates and at fixed brightness, the display may be failing.',
    test: 'screen',
  },
  'out-sc-touch-ok': {
    kind: 'diy',
    title: 'The screen protector or a glitch was to blame',
    why: 'Protectors with air bubbles, cracks or thick edges block touches. A restart clears touch glitches.',
    steps: [
      'Fit a new, thin screen protector without bubbles if you want one.',
      'Run the touch grid check to confirm every area responds.',
    ],
    test: 'touch',
  },
  'out-sc-touch': {
    kind: 'shop',
    title: 'The touch layer (digitiser) is damaged',
    why: 'Dead spots that remain without a case or protector mean the touch layer of the screen is damaged. On most phones it\'s fused to the display, so the screen is replaced.',
    steps: [
      'Run the touch grid check and screenshot the result to show the shop where the dead area is.',
      'In the meantime, accessibility features like AssistiveTouch (iPhone) or the Accessibility Menu (Android) can put buttons where touch still works.',
    ],
    test: 'touch',
  },

  /* ---------------- Slow ---------------- */
  sl1: {
    q: 'How full is the storage?',
    help: { phone: 'iPhone: Settings > General > iPhone Storage. Android: Settings > Storage.', tablet: 'iPad: Settings > General > iPad Storage. Android: Settings > Storage.', laptop: 'Windows: Settings > System > Storage. Mac: System Settings > General > Storage.' },
    options: [
      { label: 'Almost full (under 10% free)', next: 'out-sl-storage' },
      { label: 'Plenty of space', next: 'sl2' },
    ],
  },
  sl2: {
    q: 'When did it start?',
    options: [
      { label: 'After an update or new app', next: 'out-bd-app' },
      { label: 'Gradually, over months', next: 'out-sl-general' },
      { label: 'Only when it\'s hot', next: 'out-hot-throttle' },
    ],
  },
  'out-sl-storage': {
    kind: 'diy',
    title: 'Free up storage',
    why: 'Devices slow down badly when storage is nearly full, because the system has no room to work.',
    steps: [
      'Aim for at least 10 to 15% free space.',
      'Back up photos and videos to cloud storage or a computer, then delete them from the device.',
      'Delete apps or programs you haven\'t used in months.',
      { phone: 'Clear old message attachments (videos in chat apps take a lot of space).', tablet: 'Clear downloaded videos and old message attachments.' },
      { laptop: 'Empty the Downloads folder and the bin. On Windows, use Settings > System > Storage > Cleanup recommendations, or turn on Storage Sense.' },
      'Restart after clearing space.',
    ],
  },
  'out-sl-general': {
    kind: 'diy',
    title: 'Give it a tune-up',
    why: 'Over time, apps that start automatically, old updates and background processes pile up.',
    steps: [
      'Restart it. Devices that run for weeks without restarting get slower.',
      'Install system and app updates.',
      { laptop: 'Turn off startup apps: Windows Task Manager > Startup apps; Mac System Settings > General > Login Items & Extensions.' },
      { laptop: 'Remove browser extensions you don\'t use and run a malware scan (Windows Security is built in).' },
      { phone: 'Delete or offload apps you don\'t use, and turn off widgets and live wallpapers.', tablet: 'Delete apps you don\'t use and turn off widgets.' },
      'As a last resort, back up and do a factory reset. It often makes an old device feel new.',
    ],
    ifNot: { laptop: 'Still slow? An older laptop with a hard drive (HDD) gets a big speed boost from an SSD upgrade, and many can take more RAM. It\'s one of the best ways to give a laptop a second life.', all: 'Still slow after a reset? The device may simply be too old for current apps. A lighter browser and fewer apps help.' },
  },

  /* ---------------- Hot ---------------- */
  ht1: {
    q: 'When does it get hot?',
    options: [
      { label: 'While charging', next: 'out-hot-charging' },
      { label: 'Gaming, video calls or heavy work', next: 'out-hot-normal' },
      { label: 'Even when doing nothing', next: 'ht2' },
      { label: 'Too hot to hold, or smells like burning', next: 'out-hot-danger' },
    ],
  },
  ht2: {
    q: { laptop: 'Is the fan loud or not spinning, or is the case bulging anywhere?', all: 'Is the back or screen bulging at all?' },
    options: [
      { label: 'The fan is loud or not spinning', next: 'out-hot-fan', devices: ['laptop'] },
      { label: 'Yes, it\'s bulging', next: 'out-swollen' },
      { label: 'No, none of those', next: 'out-hot-idle' },
    ],
  },
  'out-hot-charging': {
    kind: 'diy',
    title: 'Some warmth when charging is normal',
    why: 'Fast charging makes heat. It becomes a problem when it\'s too hot to touch comfortably.',
    steps: [
      'Take off thick cases while charging.',
      'Charge on a hard surface, never under a pillow or on a bed.',
      'Use the original charger or a certified one.',
      'Don\'t game or stream while fast charging.',
    ],
    warn: ['If it\'s too hot to hold, smells, or the battery bulges, unplug it and see "Battery swollen".'],
  },
  'out-hot-normal': {
    kind: 'diy',
    title: 'Heavy use makes heat, but you can reduce it',
    why: 'Games and video calls push the processor hard. Devices slow themselves down to cool off.',
    steps: [
      'Take off the case during long sessions.',
      'Lower graphics settings or frame rate in games.',
      'Keep it out of direct sun and off soft surfaces.',
      { laptop: 'Use it on a desk, not your lap, so the vents can breathe. A laptop stand helps.' },
    ],
    test: null,
  },
  'out-hot-throttle': {
    kind: 'diy',
    title: 'It\'s slowing down to cool off',
    why: 'When a device gets hot, it deliberately slows down (called thermal throttling) to protect itself.',
    steps: [
      'Follow the cooling tips: no thick case, hard surfaces, out of the sun.',
      { laptop: 'Clean dust out of the vents with short bursts of compressed air, holding the fan still with a toothpick so it doesn\'t over-spin.' },
      'Check battery and app usage for something running in the background.',
    ],
    ifNot: { laptop: 'Old laptops often need fresh thermal paste on the processor. That\'s a quick, cheap job for a shop, or a careful DIY job.', all: 'If it\'s hot and slow even when idle, have it checked.' },
  },
  'out-hot-fan': {
    kind: 'diy',
    title: 'Clean the fan and vents',
    why: 'Dust blocks the vents and coats the fan, so the laptop can\'t push heat out. It\'s the most common cause of a hot, loud laptop.',
    steps: [
      'Shut it down and unplug it.',
      'Blow short bursts of compressed air into the vents. Hold the fan still through the vent with a toothpick so it doesn\'t spin too fast.',
      'Use it on a hard desk so the vents underneath aren\'t blocked.',
      'Check Task Manager (Windows) or Activity Monitor (Mac) for something using lots of processor power.',
    ],
    warn: ['If the fan makes grinding sounds or never spins, it needs replacing. Running without a fan can damage the laptop.'],
    ifNot: 'Still hot? A shop can replace dried-out thermal paste and the fan. Both are cheap compared with a new laptop.',
  },
  'out-hot-idle': {
    kind: 'diy',
    title: 'Find what\'s running in the background',
    why: 'A device that\'s hot while idle is usually busy with something: a stuck app, a sync, or malware.',
    steps: [
      { all: 'Open battery settings and look for an app using a lot while you weren\'t using it.', laptop: 'Open Task Manager (Windows) or Activity Monitor (Mac) and sort by CPU.' },
      'Update or delete that app, then restart.',
      'Check for system updates.',
    ],
    ifNot: 'If it stays hot with nothing running, have the battery checked. A failing battery can heat up.',
    warn: ['If you see any bulging, stop and see "Battery swollen".'],
  },
  'out-hot-danger': {
    kind: 'danger',
    title: 'Unplug it and move it somewhere safe',
    why: 'Too hot to hold, or a burning smell, can mean a battery or electrical fault.',
    steps: [
      'Unplug the charger and switch the device off if you can do it safely.',
      'Put it on a hard, non-flammable surface away from anything that can burn.',
      'Don\'t charge it again until a shop has checked it.',
      'If it smokes, hisses or catches fire, get away from it and call your local emergency number.',
    ],
    warn: ['Only if it\'s safe: unplug it first. Small flames on a phone-sized device can be put out with plenty of water. Otherwise get away from it and call your local emergency number. Call even if the flames stop, because the battery can reignite.'],
  },

  /* ---------------- Sound ---------------- */
  so1: {
    q: 'What\'s the sound like?',
    options: [
      { label: 'Silent everywhere', next: 'so2' },
      { label: 'Silent in some apps or calls only', next: 'out-so-software' },
      { label: 'Crackly, buzzing or very quiet', next: 'out-so-speaker' },
    ],
  },
  so2: {
    q: 'Do headphones or a Bluetooth speaker work?',
    options: [
      { label: 'Yes, they work', next: 'out-so-speaker' },
      { label: 'No, nothing works', next: 'out-so-software' },
    ],
  },
  'out-so-software': {
    kind: 'diy',
    title: 'Check the sound settings',
    why: 'Silent devices are very often muted, stuck on a Bluetooth device, or stuck thinking headphones are plugged in.',
    steps: [
      { phone: 'Check the silent switch or Action button and the volume buttons. Turn off Do Not Disturb and Focus modes.', tablet: 'Check the volume and turn off Do Not Disturb or Focus.', laptop: 'Click the speaker icon and check the right output device is selected and not muted.' },
      'Turn Bluetooth off, in case sound is going to earbuds in a bag.',
      'Restart the device.',
      'In the app with no sound, check its own volume and permission settings.',
      { laptop: 'Windows: open the Get Help app and run the audio troubleshooter, or go to Settings > System > Troubleshoot > Other troubleshooters > Audio. Update the audio driver if needed.' },
    ],
    ifNot: 'Run the speaker check. If it\'s silent there with everything set correctly, the speaker or audio hardware may be faulty.',
    test: 'speakers',
  },
  'out-so-speaker': {
    kind: 'diy',
    title: 'The speaker may be blocked or damaged',
    why: 'Dust and lint in the speaker grille muffle sound. Water or a hard drop can damage the speaker itself.',
    steps: [
      'Take off the case and check it isn\'t covering the speaker.',
      'Gently brush the speaker holes with a soft, dry toothbrush. Don\'t push anything into the holes.',
      'Run the speaker check here and listen to the sweep for rattles.',
    ],
    ifNot: 'If it\'s still crackly or silent while headphones work, the speaker needs replacing. It\'s usually a small part and an affordable repair.',
    test: 'speakers',
  },

  /* ---------------- Microphone ---------------- */
  mi1: {
    q: 'Do people hear you when you use speakerphone or a headset microphone?',
    options: [
      { label: 'Yes, those work', next: 'out-mi-blocked' },
      { label: 'No, nothing works', next: 'out-mi-settings' },
    ],
  },
  'out-mi-blocked': {
    kind: 'diy',
    title: 'The main microphone is probably blocked',
    why: 'Each device has several microphones. If some work and others don\'t, the faulty one is often just blocked by a case or lint.',
    steps: [
      'Take off the case and screen protector.',
      'Find the small mic holes (often next to the charging port) and gently clean them with a soft, dry brush.',
      'Run the microphone check and record yourself.',
    ],
    ifNot: 'If it\'s still muffled, the microphone may be water damaged. A shop can usually replace it with the charging port part.',
    test: 'microphone',
  },
  'out-mi-settings': {
    kind: 'diy',
    title: 'Check microphone permissions and settings',
    why: 'Apps need permission to use the microphone, and a privacy setting or mute can block all of them.',
    steps: [
      { phone: 'iPhone: Settings > Privacy & Security > Microphone. Android: Settings > Apps > the app > Permissions.', tablet: 'iPad: Settings > Privacy & Security > Microphone. Android: Settings > Apps > the app > Permissions.', laptop: 'Windows: Settings > Privacy & security > Microphone. Mac: System Settings > Privacy & Security > Microphone.' },
      { laptop: 'Check for a mute key on the keyboard or a mute light.' },
      'Turn Bluetooth off, in case the call is using a headset you\'re not wearing.',
      'Restart, then run the microphone check.',
    ],
    ifNot: 'If the microphone check picks up nothing with permissions allowed, the microphone hardware likely needs repair.',
    test: 'microphone',
  },

  /* ---------------- Camera ---------------- */
  ca1: {
    q: 'What\'s wrong with the camera?',
    options: [
      { label: 'Blurry or hazy photos', next: 'out-ca-blurry' },
      { label: 'Black screen or won\'t open', next: 'out-ca-black' },
      { label: 'Shaking, buzzing or clicking', next: 'out-ca-ois', devices: ['phone'] },
    ],
  },
  'out-ca-blurry': {
    kind: 'diy',
    title: 'Clean the lens and check what covers it',
    why: 'Most blurry photos come from a smudged lens or a case or protector edge in the way.',
    steps: [
      'Wipe the lens with a soft microfibre cloth (a glasses cloth is ideal).',
      'Take off the case and any camera lens protector and try again.',
      'Tap the screen on your subject to focus.',
      'Run the camera check here to try each camera.',
    ],
    ifNot: 'If the lens cover glass is cracked, that\'s often a cheap repair. If it\'s blurry with clean glass, the camera\'s focus module may be damaged and need replacing.',
    test: 'camera',
  },
  'out-ca-black': {
    kind: 'diy',
    title: 'Check privacy switches and apps first',
    why: 'Black cameras are often blocked by a privacy shutter, a permission, or another app using the camera.',
    steps: [
      { laptop: 'Look for a sliding privacy shutter above the screen or a camera key with a slash icon (often F8 or F10).' },
      'Close every other app that might use the camera (video calls, camera apps), then restart.',
      { all: 'Check camera permissions for the app in privacy settings.', laptop: 'Windows: Settings > Privacy & security > Camera. Mac: System Settings > Privacy & Security > Camera.' },
      'Run the camera check to see if any camera starts.',
    ],
    ifNot: 'If no app can open the camera after a restart, the camera or its cable needs a repair.',
    test: 'camera',
  },
  'out-ca-ois': {
    kind: 'shop',
    title: 'The camera\'s stabiliser is likely damaged',
    why: 'Phone cameras have tiny motors that steady the image. Drops or strong vibration (like phone mounts on motorbikes) can damage them, making the picture shake or buzz.',
    steps: [
      'Check whether it happens on every rear camera or just one, using the camera check.',
      'Tell the shop which camera shakes. The fix is usually replacing that camera module.',
      'Avoid mounting the phone on motorbikes or scooters with strong vibration.',
    ],
    test: 'camera',
  },

  /* ---------------- Wi-Fi ---------------- */
  wi1: {
    q: 'Do other devices work on the same Wi-Fi?',
    options: [
      { label: 'Yes, only this one has problems', next: 'out-wi-device' },
      { label: 'No, others struggle too', next: 'out-wi-router' },
    ],
  },
  'out-wi-router': {
    kind: 'diy',
    title: 'The problem is the network, not your device',
    why: 'If every device struggles, the router or internet connection is the cause.',
    steps: [
      'Unplug the router for 30 seconds, then plug it back in and wait a few minutes.',
      'Move closer to the router, away from walls and microwaves.',
      'At school or in shared housing, tell whoever manages the network.',
    ],
    test: 'network',
  },
  'out-wi-device': {
    kind: 'diy',
    title: 'Reset this device\'s connection',
    why: 'Saved network settings can go stale, especially after updates or router changes.',
    steps: [
      'Turn airplane mode on for 10 seconds, then off.',
      'Forget the Wi-Fi network in settings and join it again.',
      'Restart the device and install updates.',
      { phone: 'Reset network settings (this removes saved Wi-Fi passwords and Bluetooth pairings). iPhone: Settings > General > Transfer or Reset > Reset > Reset Network Settings.', laptop: 'Windows: Settings > Network & internet > Advanced network settings > Network reset. Also update the Wi-Fi driver.' },
      'For Bluetooth: remove the device from the paired list on both sides and pair again.',
    ],
    ifNot: 'If the Wi-Fi switch is greyed out or won\'t turn on, the Wi-Fi chip or antenna has likely failed and needs a repair.',
    test: 'network',
  },

  /* ---------------- Keyboard / trackpad ---------------- */
  kb1: {
    q: 'What\'s happening?',
    options: [
      { label: 'Some keys don\'t work', next: 'kb2' },
      { label: 'Keys type the wrong characters or repeat', next: 'out-kb-settings' },
      { label: 'Trackpad doesn\'t respond', next: 'out-tp' },
      { label: 'Trackpad feels raised or hard to click', next: 'out-swollen' },
    ],
  },
  kb2: {
    q: 'Run the keyboard check. Are the dead keys next to each other?',
    options: [
      { label: 'Yes, a group or a row', next: 'out-kb-group' },
      { label: 'Just one or two keys', next: 'out-kb-clean' },
    ],
  },
  'out-kb-settings': {
    kind: 'diy',
    title: 'Check keyboard language and accessibility settings',
    why: 'Wrong characters usually mean the wrong keyboard layout. Repeating or delayed keys are often accessibility features.',
    steps: [
      'Check the input language and layout (for example US vs UK) in your language or keyboard settings.',
      'Windows: turn off Filter Keys and Sticky Keys under Settings > Accessibility > Keyboard.',
      'Mac: check System Settings > Keyboard for key repeat and Slow Keys under Accessibility.',
    ],
    test: 'keyboard',
  },
  'out-kb-clean': {
    kind: 'diy',
    title: 'Clean under the keys',
    why: 'Crumbs and dust under a key stop it registering.',
    steps: [
      'Shut down the laptop.',
      'Tilt it to about 75 degrees and blow short bursts of compressed air under the key, moving from side to side.',
      'Run the keyboard check again.',
    ],
    ifNot: 'If a key is still dead, replacement keycaps or a keyboard replacement fix it. Search your laptop model to see if the keyboard can be replaced on its own.',
    test: 'keyboard',
  },
  'out-kb-group': {
    kind: 'shop',
    title: 'The keyboard likely has internal damage',
    why: 'Groups of dead keys usually mean a spill or a failed keyboard connector.',
    steps: [
      'Plug in a USB or Bluetooth keyboard to keep working.',
      'Tell the shop which keys fail (screenshot the keyboard check). On some laptops the keyboard is attached to the top case, which costs more.',
    ],
    warn: ['If you spilled a drink, see "It got wet" now, because sticky liquids corrode the board.'],
    test: 'keyboard',
  },
  'out-tp': {
    kind: 'diy',
    title: 'Check that the trackpad is switched on',
    why: 'Trackpads are easy to turn off by accident with a function key.',
    steps: [
      'Look for a function key with a trackpad icon (often F5, F6 or F9) and press it, possibly with Fn.',
      'Windows: Settings > Bluetooth & devices > Touchpad, and make sure it\'s on.',
      'Restart and update the touchpad driver from your laptop maker\'s support site.',
    ],
    warn: ['If the trackpad is raised, uneven, or the bottom case bulges, stop and see "Battery swollen". Swollen batteries often push the trackpad up.'],
    ifNot: 'If none of this works, the trackpad or its cable needs a repair. Use a mouse until then.',
  },

  /* ---------------- Water ---------------- */
  'out-water': {
    kind: 'danger',
    title: 'Act fast: power off and dry it',
    why: 'Water and especially sugary or salty drinks cause short circuits and corrosion. What you do in the first hour matters most.',
    steps: [
      'Switch it off straight away. Don\'t charge it or press buttons to test it.',
      { all: 'Remove the case, and take out the SIM tray and memory card.', laptop: 'Unplug it, remove the battery if it comes out, and turn it upside down in a tent shape so liquid drains out of the keyboard.' },
      'Wipe the outside dry and gently shake liquid out of the ports.',
      'Leave it somewhere dry with airflow (like in front of a fan) for at least 24 to 48 hours.',
      'Don\'t put it in rice. Apple advises against it, because small particles of rice can get in and damage the phone.',
      'Don\'t use a hair dryer or oven. Heat can damage the battery and screen.',
      'If it was a sugary drink or sea water, take it to a shop soon for a professional clean, even if it seems to work. Corrosion can kill it weeks later.',
    ],
    warn: ['If it gets hot, bulges or smells after getting wet, keep it unplugged and see "Battery swollen".'],
  },
};
