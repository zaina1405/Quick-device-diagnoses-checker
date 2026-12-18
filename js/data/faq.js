/**
 * FAQ content. Each answer is an array of blocks:
 *   'plain paragraph'   or   { list: ['item', …] }
 * Kept as data so it's easy to edit or translate without touching code.
 */
export const faq = [
  {
    q: 'Is this a real hardware diagnostic?',
    a: [
      'Partly. A website can only use the parts of your device the browser allows: the screen, touch, speakers, microphone, cameras, motion sensors, keyboard, and on some browsers the battery level and vibration.',
      'It can\'t read battery health, storage health, temperatures or the inside of the device. For those, use the built-in tools listed below. The checks here are still enough to answer most "is it broken or is it me?" questions.',
    ],
  },
  {
    q: 'Does anything get uploaded or saved?',
    a: [
      'No. Every check runs in your browser. The camera preview and microphone meter never leave your device, and a microphone recording is only kept until you close the check.',
      'Your check results are saved in this browser only, so they\'re still there next time. Use "Clear results" to remove them.',
    ],
  },
  {
    q: 'Why do some checks say "not supported"?',
    a: [
      'Browsers differ in what they allow websites to use:',
      { list: [
        'iPhone and iPad: no battery information and no vibration, in any browser, because Apple only allows its own engine.',
        'Firefox and Safari on computers: no battery information.',
        'Laptops and desktops: usually no motion sensors, touchscreen or vibration motor, so those checks don\'t apply.',
      ] },
      '"Not supported" means the browser can\'t test it. It doesn\'t mean that part of your device is broken.',
    ],
  },
  {
    q: 'A check says "blocked". What do I do?',
    a: [
      'Blocked means the browser refused access, usually because a permission was denied.',
      { list: [
        'Chrome or Edge: tap the icon left of the address, open site settings, and allow the camera, microphone or motion sensors.',
        'Safari on iPhone or iPad: tap the page menu button in the address bar (tap More if you see it), choose Website Settings, and set Camera and Microphone to Ask or Allow. You can also go to Settings > Apps > Safari > Camera (or Microphone).',
        'If the app is shown inside another page (like a preview), open it from its own address instead. Embedded pages often can\'t use the camera, microphone or sensors.',
      ] },
    ],
  },
  {
    q: 'How do I check battery health properly?',
    a: [
      'Battery health (how much charge the battery can still hold compared with new) needs your system\'s own tools:',
      { list: [
        'iPhone: Settings > Battery > Battery Health (on iPhone 14 or older it\'s called Battery Health & Charging). Below about 80% maximum capacity means the battery is worn.',
        'Mac: System Settings > Battery, then click the info button next to Charging (or Battery Health). For the cycle count, hold Option, open the Apple menu > System Information, and click Power.',
        'Windows laptop: open Terminal or Command Prompt and run "powercfg /batteryreport". Open the report it saves (battery-report.html in your user folder) and compare Design capacity with Full charge capacity.',
        'Android: varies by brand. Pixel 8a and newer: Settings > Battery > Battery health. Samsung: Settings > Battery (or Device care > Battery), and Settings > Device care > Diagnostics includes a Battery status test.',
        'iPad: Settings > Battery > Battery Health on iPad Pro (M4 or later), iPad Air (M2 or later), iPad mini (A17 Pro or later) and iPad (A16). On older iPads, an Apple Store or repair shop can check.',
      ] },
    ],
  },
  {
    q: 'What built-in diagnostics does my device have?',
    a: [
      'Most devices have deeper tests built in that a website can\'t run:',
      { list: [
        'Mac with Apple silicon: shut down, then press and hold the power button until startup options appear. Let go, then press and hold Command-D to run Apple Diagnostics. Intel Mac: hold D as it starts up (or Option-D if that doesn\'t work).',
        'Windows: search for "Windows Memory Diagnostic" to test RAM. To check the drive, right-click it in File Explorer, choose Properties > Tools > Check, or run "chkdsk C: /scan" in Terminal (Admin).',
        'Dell, HP and Lenovo laptops: Dell: press F12 at the Dell logo and choose Diagnostics. HP: press Esc at startup, then F2. Lenovo: open Lenovo Vantage and run Hardware scan, or on many ThinkPads press F10 at startup for the UEFI diagnostics.',
        'Samsung phones and tablets: Settings > Device care > Diagnostics > Phone diagnostics > Test all, or the Samsung Members app > Support > View tests. It checks almost every part.',
        'Many Android phones: dialling *#*#4636#*#* opens a hidden testing screen with phone and network info (and on some phones, battery info). It varies by brand and doesn\'t work on every phone.',
      ] },
    ],
  },
  {
    q: 'Should I repair it myself?',
    a: [
      'Cleaning ports and vents, changing settings, and replacing a laptop\'s RAM, SSD or screw-in battery are good DIY jobs. Step-by-step guides with photos for most devices are on iFixit (ifixit.com).',
      'Leave it to a shop when it means opening a phone or tablet (glued glass and batteries), anything involving a swollen or damaged battery, or soldering. Opening a device can also end its warranty, so check that first.',
    ],
  },
  {
    q: 'Is it worth repairing an older device?',
    a: [
      'Usually, yes. A new battery, charging port or screen costs much less than a new device, and most of a phone\'s lifetime carbon footprint comes from making it, not using it (roughly 75 to 85%, according to Apple\'s and Google\'s own environmental reports).',
      'It\'s less worth it when the repair costs more than half the price of a similar used device, or when the device no longer gets security updates.',
    ],
  },
  {
    q: 'How do I back up before a repair?',
    a: [
      { list: [
        'iPhone and iPad: Settings > your name > iCloud > iCloud Backup > Back Up Now, or connect to a computer and back up with Finder (Mac) or the Apple Devices app (Windows).',
        'Android: Settings > Google > All services > Backup, then tap Back up now (menu names vary by brand). Also make sure Google Photos is backing up your photos.',
        'Laptop: copy your documents and photos to an external drive or cloud storage like OneDrive, iCloud Drive or Google Drive.',
      ] },
      'You don\'t need to give a shop your passcode for most repairs. Ask if they actually need it.',
    ],
  },
  {
    q: 'What do I do with a device that can\'t be saved?',
    a: [
      { list: [
        'Back up anything you need, sign out of your accounts, then factory reset it to erase your data.',
        'Remove the SIM and memory card.',
        'Sell it for parts or trade it in. Even broken devices are worth something to repair shops.',
        'Otherwise, take it to an e-waste or electronics recycling drop-off. Many phone shops and electronics stores accept old devices for free.',
        'Never put devices or batteries in household rubbish. Lithium batteries cause fires in bin lorries and recycling centres.',
      ] },
    ],
  },
  {
    q: 'Does the app work offline?',
    a: ['Yes, after your first visit. Pages you have opened load without a connection. The network check and Photo diagnosis still need one.'],
  },
  {
    q: 'Can anyone see or hear me during the camera and mic checks?',
    a: [
      'No. The camera and microphone only turn on when you start the Cameras, Microphone or Speaker + mic loopback check, and your browser asks you first. The picture and sound stay on your device: the page only shows the picture on your screen or measures how loud the sound is. Nothing is sent to a server, saved or uploaded, so nobody can watch or listen.',
      'The optional 3-second recording in the Microphone check is kept only in your browser\'s memory and is thrown away when the check ends.',
      'When a check ends, whether you finish it, close it or leave the page, the page switches the camera and microphone off and the camera light goes off. You can take back permission any time in your browser\'s site settings. The Privacy page has the details.',
    ],
  },
];
