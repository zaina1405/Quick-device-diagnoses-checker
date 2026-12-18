// Phone repair guides for Device check.
// Researched December 2026 against manufacturer support pages (Apple, Google), iFixit and reputable tech sites.
// Settings paths reflect iOS 26 and Android 16. Android menus vary by maker, so steps say "on most Android phones" where needed.

export default [
  {
    id: "phone-sim-not-detected",
    device: ["phone"],
    category: "Connectivity",
    title: "SIM not detected or no service",
    summary: "Your phone says No SIM, Invalid SIM or shows no bars. Most of the time this is a plan, settings or seating problem you can fix yourself.",
    difficulty: "easy",
    time: "10 min",
    tools: ["SIM tool or paperclip", "Soft dry cloth"],
    steps: [
      "Check that your phone plan is active and paid up by logging in to your carrier's app or website from another device or over Wi-Fi.",
      "Turn Airplane Mode on, wait ten seconds, then turn it off again.",
      "Restart the phone.",
      "On an iPhone, open Settings, then General, then About, and wait a few seconds. If a carrier settings update appears, tap Update.",
      "On an iPhone, check Settings, then General, then About, and look at Carrier Lock. If it does not say No SIM restrictions, the phone only works with the carrier that locked it.",
      "On most Android phones, check that mobile data and the right SIM are turned on under Settings, then Network and internet (or Connections), then SIMs.",
      "If you use a physical SIM, turn the phone off, push the SIM tool or a straightened paperclip into the small hole on the tray, and pull the tray out.",
      "Look at the SIM for scratches or dirt, wipe the gold contacts gently with a soft dry cloth, put it back in the tray the right way round, and push the tray in until it sits flush.",
      "If you can, try a friend's SIM in your phone, or your SIM in another phone, to find out whether the problem follows the SIM or stays with the phone.",
      "If you use an eSIM, check it is listed and turned on in your mobile or cellular settings, and contact your carrier if it is missing.",
      "If nothing else works, reset network settings. On an iPhone this is Settings, then General, then Transfer or Reset iPhone, then Reset, then Reset Network Settings. On most Android phones it is Settings, then System, then Reset options, then Reset Wi-Fi, mobile and Bluetooth. This forgets saved Wi-Fi passwords."
    ],
    warnings: [
      "Only use the SIM tool in the small tray hole. Do not push anything into the microphone or speaker holes next to it.",
      "Use the tray that came with your phone. Trays from other models may not fit and can stop the SIM from making contact.",
      "Before deleting an eSIM, ask your carrier how to get it back, because you usually cannot reinstall it on your own."
    ],
    stopIf: "If a known good SIM still shows No SIM in your phone, the SIM reader is likely faulty, so visit your carrier or a repair shop."
  },
  {
    id: "phone-face-fingerprint-unlock",
    device: ["phone"],
    category: "Buttons & sensors",
    title: "Face ID or fingerprint unlock not working",
    summary: "Your phone keeps asking for the passcode instead of recognising your face or finger. Cleaning the sensor and setting it up again fixes most cases.",
    difficulty: "easy",
    time: "15 min",
    tools: ["Microfiber cloth"],
    steps: [
      "Update your phone to the latest software, since unlock problems are sometimes fixed by updates.",
      "Wipe the top of the screen (for Face ID) or the fingerprint area with a clean microfiber cloth.",
      "Check that your case or screen protector is not covering the front camera area or the fingerprint sensor.",
      "For Face ID, hold the phone about an arm's length away, look straight at it, and make sure your eyes, nose and mouth are visible. Some sunglasses block the infrared light Face ID uses.",
      "For a fingerprint sensor, dry your finger and press firmly and flat. Very dry, wet or cut fingers often fail.",
      "Restart the phone and enter your passcode once, then try unlocking again.",
      "On an iPhone, open Settings, then Face ID and Passcode, and check that iPhone Unlock is turned on. If your look has changed, tap Set Up an Alternate Appearance.",
      "On an iPhone, if it still fails, tap Reset Face ID in the same menu, then set it up again.",
      "On most Android phones, open Settings, then Security and privacy, then Device unlock, and delete and add your fingerprints or face again. Adding the same finger twice can improve accuracy.",
      "If you recently fitted a new screen protector, check whether your phone maker says it is compatible with the under-screen fingerprint sensor."
    ],
    warnings: [
      "Never try to get around the passcode. If you forget it, see the forgotten passcode guide for the official reset options.",
      "An iPhone screen or Face ID part replaced by an unofficial shop can stop Face ID working for good."
    ],
    stopIf: "If your iPhone says there is a problem with Face ID, or setup never finishes, the camera module needs official service."
  },
  {
    id: "phone-buttons-stuck",
    device: ["phone"],
    category: "Buttons & sensors",
    title: "Buttons stuck, sticky or unresponsive",
    summary: "A power or volume button feels mushy, sticks down or does nothing. Dirt and tight cases are common causes, and you can work around a broken button until it is fixed.",
    difficulty: "easy",
    time: "15 min",
    tools: ["Soft clean toothbrush", "Isopropyl alcohol (90 percent or higher)", "Cotton swab"],
    steps: [
      "Take the phone out of its case and test the button. Tight or worn cases often press or block buttons.",
      "Turn the phone off before cleaning.",
      "Brush around the edge of the button with a soft dry toothbrush to loosen dirt and lint.",
      "If the button is sticky, dampen a cotton swab lightly with isopropyl alcohol, squeeze out the extra, wipe around the button edge, and press the button several times to work it loose.",
      "Let the phone dry for at least ten minutes before turning it on.",
      "Install any software update, then restart and test again, because a frozen phone can feel like a dead button.",
      "If a button stays broken, use an on-screen alternative. On an iPhone, turn on AssistiveTouch under Settings, then Accessibility, then Touch, then AssistiveTouch, which gives you a floating button for lock, volume and restart.",
      "On most Android phones, turn on Accessibility Menu under Settings, then Accessibility, which gives you on-screen power, volume and lock controls.",
      "To turn the phone off without the power button, open Settings and look for Shut Down (iPhone, under General) or use the power option in the Accessibility Menu or quick settings (Android)."
    ],
    warnings: [
      "Use only a little alcohol. Never pour liquid onto the phone or use water.",
      "Do not pry a button with metal tools. You can bend the button or crack the frame."
    ],
    stopIf: "If a button is cracked, falls out, or stays pressed in after cleaning, take the phone to a repair shop, because the button parts sit inside the phone."
  },
  {
    id: "phone-storage-full",
    device: ["phone"],
    category: "Performance & storage",
    title: "Storage full",
    summary: "Your phone says storage is almost full, apps will not update, or photos will not save. Clearing a few big items usually frees plenty of space.",
    difficulty: "easy",
    time: "20 min",
    tools: [],
    steps: [
      "See what is using space. On an iPhone, open Settings, then General, then iPhone Storage. On most Android phones, open Settings, then Storage.",
      "Back up photos and videos to a cloud service or a computer before deleting anything.",
      "Delete videos you no longer need, then empty Recently Deleted in your photo app, because deleted items still take space for about 30 days.",
      "On an iPhone, turn on Optimize iPhone Storage under Settings, then Apps, then Photos, if you use iCloud Photos. Full-size copies stay in iCloud.",
      "On an iPhone, turn on Offload Unused Apps in iPhone Storage. Apps you rarely use are removed but your data is kept.",
      "On most Android phones, open the Files app and use its clean or cleanup suggestions to remove junk files, duplicate files and old downloads.",
      "Delete big message attachments. On an iPhone, look in iPhone Storage, then Messages, and review large attachments. In chat apps such as WhatsApp, use the app's own storage settings.",
      "Clear app caches on Android for apps that grow large, such as streaming and social apps, under Settings, then Apps, then the app, then Storage and cache, then Clear cache.",
      "Delete downloaded music, podcasts and offline videos you have already watched.",
      "Restart the phone after freeing space so the storage numbers refresh."
    ],
    warnings: [
      "On Android, Clear storage (or Clear data) deletes the app's saved data and logins. Clear cache is the safe one.",
      "Check your backup finished before deleting photos. Deleted photos cannot be recovered after the Recently Deleted period."
    ],
    stopIf: "If storage stays full after deleting files, or the phone says storage is full when the numbers show free space, back up and ask a shop to check it, as a factory reset may be needed."
  },
  {
    id: "phone-apps-crashing",
    device: ["phone"],
    category: "Performance & storage",
    title: "Apps crashing or freezing",
    summary: "An app closes by itself, freezes or will not open. Updating, restarting and reinstalling fix most crashes.",
    difficulty: "easy",
    time: "15 min",
    tools: [],
    steps: [
      "Close the app fully. Swipe up from the bottom of the screen and pause to see open apps, then swipe the app away.",
      "Restart the phone.",
      "Update the app from the App Store or Google Play, and update the phone's software in Settings.",
      "Check you have at least a few gigabytes of free storage, because apps crash when storage is nearly full.",
      "On most Android phones, clear the app's cache under Settings, then Apps, then the app, then Storage and cache, then Clear cache.",
      "On an iPhone, offload the app under Settings, then General, then iPhone Storage, then the app, then Offload App. Then tap Reinstall App. Your data is kept.",
      "If that does not work, delete the app and install it again. Make sure your data is backed up or synced to an account first.",
      "If many apps crash on Android, start in safe mode, which only runs built-in apps. On Pixel 6 and newer, press Power and Volume Up together, then touch and hold Restart until safe mode is offered. On other phones, touch and hold Power off in the power menu.",
      "If the crashes stop in safe mode, a downloaded app is the cause. Restart normally and remove recently installed apps one at a time until the problem stops."
    ],
    warnings: [
      "Deleting an app can delete data that is not synced to an account, such as game progress or notes.",
      "Safe mode may remove some home screen widgets and turn on Airplane Mode. Take a screenshot of your home screen first."
    ],
    stopIf: "If every app crashes even after updates and safe mode, back up your phone and get help, as a full reset or hardware check may be needed."
  },
  {
    id: "phone-boot-loop",
    device: ["phone"],
    category: "Performance & storage",
    title: "Stuck on the logo or restarting over and over",
    summary: "Your phone shows the maker's logo and never reaches the home screen, or keeps restarting. A forced restart or a repair install can often fix it without losing data.",
    difficulty: "medium",
    time: "1 hour",
    tools: ["Charging cable", "Computer (for iPhone recovery)"],
    steps: [
      "Plug the phone into a charger and leave it for 30 minutes. A nearly empty battery can cause a restart loop.",
      "If the phone is updating, watch the progress bar. Apple says to wait at least one hour without the bar moving before going further.",
      "Force restart the phone. On iPhone 8 and newer, press and release Volume Up, press and release Volume Down, then press and hold the side button until the Apple logo appears.",
      "On most Android phones, press and hold the Power button and Volume Down together for about 20 to 30 seconds until the phone restarts. On a Pixel, hold the Power button alone for up to 60 seconds until it restarts.",
      "If the phone starts even briefly, back up your photos and data straight away.",
      "On an iPhone that still will not start, connect it to a computer. Use Finder on a Mac, or the Apple Devices app or iTunes on Windows.",
      "With the cable connected, press and release Volume Up, press and release Volume Down, then hold the side button until you see the recovery mode screen with a computer and cable.",
      "On the computer, choose Update, not Restore. Update reinstalls iOS and keeps your data. Restore erases the phone.",
      "On Android, try starting in safe mode. If the phone starts in safe mode, a recently installed app is likely the cause, so remove it.",
      "Some Android phones have a recovery menu you reach by holding Power and Volume Up (or Volume Down) while the phone is off. The menu options vary by maker. Only choose factory reset as a last resort, because it erases everything."
    ],
    warnings: [
      "Restore on an iPhone and factory reset on Android erase all data that is not backed up.",
      "After an erase you will need your Apple Account or Google Account password to use the phone again. Find them before you start.",
      "Never install software from unofficial websites to fix a boot loop."
    ],
    stopIf: "If Update in recovery mode fails, the phone gets hot while looping, or it loops even after a reset, take it to the maker or a repair shop, as it may be a hardware fault."
  },
  {
    id: "phone-overheating",
    device: ["phone"],
    category: "Power & battery",
    title: "Phone overheating",
    summary: "Your phone feels hot, shows a temperature warning, dims the screen or stops charging. Cooling it down the right way and finding the cause stops most heat problems.",
    difficulty: "easy",
    time: "20 min",
    tools: [],
    steps: [
      "If you see a temperature warning, turn the phone off, unplug it, and move it to a cooler place out of direct sunlight.",
      "Take the phone out of its case while it cools.",
      "Let it cool on its own at room temperature. Do not put it in a fridge, freezer or cold water.",
      "Avoid leaving the phone in a parked car or in direct sun. Apple says iPhones work best in places between 0 and 35 degrees Celsius (32 to 95 degrees Fahrenheit).",
      "Avoid heavy tasks in hot weather, such as navigation with the screen on, gaming or long video recording, especially while charging.",
      "Check which apps use the most battery. On an iPhone, open Settings, then Battery. On most Android phones, open Settings, then Battery, then Battery usage. An app using a lot in the background may be causing heat.",
      "Update the phone and its apps, since bugs can keep the processor busy.",
      "Charge with a certified charger and cable, and do not charge under a pillow or blanket."
    ],
    warnings: [
      "Never cool a phone in a fridge or freezer. Moisture can form inside it.",
      "A phone that gets hot while doing nothing may have a failing battery. Watch for a screen or back that is lifting.",
      "Never heat, press on or puncture a phone battery."
    ],
    stopIf: "If the phone gets hot while idle, smells of burning, or the screen or back is bulging, stop charging and using it and take it to a repair shop."
  },
  {
    id: "phone-gps-inaccurate",
    device: ["phone"],
    category: "Connectivity",
    title: "GPS or location is inaccurate",
    summary: "Maps show you in the wrong place, the blue dot jumps around, or the direction arrow points the wrong way. Settings and a quick calibration usually help.",
    difficulty: "easy",
    time: "10 min",
    tools: [],
    steps: [
      "Go outside or near a window. GPS works poorly indoors, in tunnels and between tall buildings.",
      "Turn on Wi-Fi even if you are not connected to a network. Phones use nearby Wi-Fi to improve location accuracy.",
      "On an iPhone, open Settings, then Privacy and Security, then Location Services, and check it is on. Tap the maps app and make sure Precise Location is on.",
      "On most Android phones, open Settings, then Location, and check Use location is on. Under Location services, turn on Google Location Accuracy (or the maker's equivalent).",
      "Turn Airplane Mode on and off, or restart the phone, to reset the location connection.",
      "If the direction arrow is wrong, calibrate the compass by moving the phone in a figure-eight shape a few times while the map is open.",
      "Remove magnetic cases, car mounts with magnets, or wallets with magnetic clasps, since magnets confuse the compass.",
      "Update your maps app and the phone's software.",
      "Check that the date, time and time zone are set to automatic in Settings."
    ],
    warnings: [
      "Precise location lets apps know exactly where you are. Only give it to apps that need it, such as maps."
    ],
    stopIf: "If location is still miles off outdoors in open sky after these steps, the GPS antenna may be damaged, so ask a repair shop to check it."
  },
  {
    id: "phone-bluetooth-wont-pair",
    device: ["phone"],
    category: "Connectivity",
    title: "Bluetooth will not pair or keeps disconnecting",
    summary: "Your headphones, speaker or car will not connect, or keep dropping out. Forgetting the device and pairing again fixes most cases.",
    difficulty: "easy",
    time: "15 min",
    tools: [],
    steps: [
      "Charge the accessory you are trying to connect, since low battery often blocks pairing.",
      "Put the accessory in pairing mode. This is usually done by holding its power or pairing button until a light flashes. Check its manual if you are unsure.",
      "Keep the phone and accessory close together, within about one metre, away from microwaves and other wireless gadgets.",
      "Turn Bluetooth off and on again from the phone's Settings, not just from the quick controls.",
      "Forget the device and pair again. On an iPhone, open Settings, then Bluetooth, tap the info button next to the device, then Forget This Device. On most Android phones, open Settings, then Connected devices, tap the gear next to the device, then Forget or Unpair.",
      "Make sure the accessory is not already connected to another phone, tablet or laptop. Turn Bluetooth off on other devices nearby.",
      "Restart the phone and the accessory.",
      "Update the phone's software. Some accessories also have their own app for updates.",
      "As a last step, reset network settings. On an iPhone, open Settings, then General, then Transfer or Reset iPhone, then Reset, then Reset Network Settings. On most Android phones, open Settings, then System, then Reset options, then Reset Wi-Fi, mobile and Bluetooth."
    ],
    warnings: [
      "Resetting network settings removes all saved Wi-Fi passwords and paired Bluetooth devices."
    ],
    stopIf: "If no Bluetooth device will pair with your phone, but the same devices pair with other phones, the phone's Bluetooth hardware may be faulty and needs a shop."
  },
  {
    id: "phone-cant-hear-calls",
    device: ["phone"],
    category: "Sound & calls",
    title: "Cannot hear callers through the earpiece",
    summary: "Callers sound quiet, muffled or silent when you hold the phone to your ear. A blocked speaker grille or a hidden Bluetooth connection is often to blame.",
    difficulty: "easy",
    time: "10 min",
    tools: ["Soft clean toothbrush or soft brush", "Microfiber cloth"],
    steps: [
      "During a call, press the volume up button. Call volume is separate from media volume.",
      "Check that Bluetooth headphones, a watch or a car are not taking the call audio. Turn Bluetooth off and try again.",
      "Remove the case and screen protector and check that they are not covering the earpiece slot at the top of the screen.",
      "Gently brush the earpiece grille with a soft, dry brush, moving across it, to remove lint and earwax. Wipe with a microfiber cloth.",
      "Make a test call on speaker. If speaker works but the earpiece does not, the problem is the earpiece itself.",
      "Try a different contact or call method, such as a voice call in another app, to rule out a poor connection.",
      "On an iPhone, check Settings, then Accessibility, then Audio and Visual, and make sure Mono Audio and the Balance slider are set normally. On most Android phones, check Settings, then Accessibility, then Audio adjustment.",
      "Restart the phone and update its software."
    ],
    warnings: [
      "Do not push pins, needles or toothpicks into the earpiece grille. You can tear the mesh.",
      "Do not use liquid cleaners on the grille."
    ],
    stopIf: "If speakerphone works but the earpiece stays silent or crackly after cleaning, the earpiece part needs replacing at a repair shop."
  },
  {
    id: "phone-notifications-not-arriving",
    device: ["phone"],
    category: "Sound & calls",
    title: "Notifications not arriving or arriving late",
    summary: "Messages and app alerts show up late, silently or not at all. Focus modes, notification settings and battery savers are the usual causes.",
    difficulty: "easy",
    time: "15 min",
    tools: [],
    steps: [
      "Check that you are connected to Wi-Fi or mobile data, since most notifications come over the internet.",
      "Make sure Do Not Disturb or a Focus mode is off. On an iPhone, open Control Center and check the Focus button. On most Android phones, check quick settings for Do Not Disturb or Modes.",
      "On an iPhone, open Settings, then Notifications, tap the app, and check Allow Notifications is on and the alert styles you want are selected.",
      "On an iPhone, check whether the app is in Scheduled Summary under Settings, then Notifications, because summarised notifications only arrive at set times.",
      "On most Android phones, open Settings, then Notifications, then App notifications, and turn the app on. Tap the app to check each notification category.",
      "Check the app's own settings, since many apps have separate notification switches inside the app.",
      "On most Android phones, stop battery saving from blocking the app. Open Settings, then Apps, then the app, then App battery usage, and choose Unrestricted.",
      "On an iPhone, turn off Low Power Mode and check that Background App Refresh is on for the app under Settings, then General, then Background App Refresh.",
      "Sign out of the app and back in, or reinstall it, then restart the phone."
    ],
    warnings: [
      "Setting many apps to unrestricted battery use can shorten battery life. Only change the apps that matter."
    ],
    stopIf: "If no app at all sends notifications after these steps, back up your phone and ask for help, as a settings reset may be needed."
  },
  {
    id: "phone-ghost-touches",
    device: ["phone"],
    category: "Screen & touch",
    title: "Ghost touches or screen tapping by itself",
    summary: "The screen opens apps, types or scrolls when you are not touching it. Dirt, chargers, protectors and screen damage are the usual causes.",
    difficulty: "medium",
    time: "20 min",
    tools: ["Microfiber cloth"],
    steps: [
      "Unplug the phone from its charger. Cheap or damaged chargers can cause false touches.",
      "Turn the screen off, then wipe it clean and completely dry with a microfiber cloth.",
      "Remove the case, since a tight case can press on the screen edges.",
      "Remove the screen protector if it has bubbles, cracks or lifting edges, then test the screen without it.",
      "Dry your hands. Water or sweat on the screen often causes phantom taps.",
      "Restart the phone and install any software update.",
      "On Android, start in safe mode to check whether a downloaded app is causing it. If the problem stops in safe mode, remove recent apps one at a time.",
      "Check the screen closely for hairline cracks, especially at corners, and for any lifting along the edges."
    ],
    warnings: [
      "If the screen is lifting away from the frame, the battery may be swelling. Stop charging the phone.",
      "Ghost touches can open apps or send messages by themselves. Lock the phone when you are not using it until it is fixed."
    ],
    stopIf: "If ghost touches continue with no case, no protector, no charger and a clean screen, or the glass is cracked or lifting, the screen needs replacing at a shop."
  },
  {
    id: "phone-cracked-back-glass",
    device: ["phone"],
    category: "Damage",
    title: "Cracked back glass",
    summary: "The glass on the back of your phone is cracked or shattered. You can make it safe yourself, but replacing it is usually a shop job.",
    difficulty: "shop",
    time: "15 min",
    tools: ["Clear packing tape", "Phone case", "Gloves (optional)"],
    steps: [
      "Check whether the glass is bulging or the phone looks swollen. If so, stop charging it and go straight to the warning advice below.",
      "Wipe away loose glass dust carefully with a dry cloth, wearing gloves if you have them.",
      "Cover the cracked area with a layer of clear packing tape to hold loose pieces in place and protect your hands.",
      "Put the phone in a full case to stop the glass breaking further.",
      "Check the rear cameras still focus and the lens covers are not cracked.",
      "Test wireless charging if your phone has it. A cracked back can stop it working.",
      "Keep the phone away from water. Cracks break the water seal.",
      "Get a repair quote. On many newer phones, including recent iPhones, the back glass can be replaced on its own, which costs less than replacing the whole housing."
    ],
    warnings: [
      "Do not try to remove back glass yourself with heat. Heating near the battery can cause a fire, and back glass is often glued very firmly.",
      "Do not use a cracked phone near water, even if it was water resistant before."
    ],
    stopIf: "If glass pieces are falling out, the cameras are damaged, or the back is bulging, take the phone to a repair shop now."
  },
  {
    id: "phone-screen-protector",
    device: ["phone"],
    category: "Screen & touch",
    title: "Replacing a screen protector properly",
    summary: "Swap a scratched or cracked screen protector for a new one without bubbles or dust under it.",
    difficulty: "easy",
    time: "15 min",
    tools: ["New screen protector kit", "Microfiber cloth", "Dust removal stickers or tape", "Plastic card", "Alignment frame (if included)"],
    steps: [
      "Buy a protector made for your exact phone model, with cutouts for the camera and sensors.",
      "Work in a clean, dust-free room. A bathroom after a hot shower has less dust in the air.",
      "Turn the phone off so the screen does not react while you work.",
      "Lift the old protector from one corner with a fingernail or plastic card and peel it off slowly. If it is cracked glass, go slowly and wear gloves.",
      "Clean the screen with the alcohol wipe from the kit, then dry it fully with the microfiber cloth.",
      "Use the dust stickers or a piece of tape to lift off any remaining specks of dust.",
      "If the kit has an alignment frame, fit it on the phone. Otherwise, hold the new protector over the screen to line up the speaker and camera cutouts before peeling.",
      "Peel the backing off the new protector, touching only its edges, and lay it down in one smooth movement.",
      "Press in the middle and let the adhesive spread outwards. Push any bubbles to the edges with the plastic card wrapped in the cloth.",
      "Turn the phone on and test the touch screen, Face ID or fingerprint unlock."
    ],
    warnings: [
      "Broken glass protectors have sharp edges. Wrap the old one in tape before throwing it away.",
      "Some under-screen fingerprint sensors only work with protectors the maker approves."
    ],
    stopIf: "If touch stops working properly after the new protector is fitted, remove it, and if touch is still wrong without it, have the screen checked at a shop."
  },
  {
    id: "phone-battery-replacement",
    device: ["phone"],
    category: "Power & battery",
    title: "Battery replacement: DIY or shop?",
    summary: "Your battery drains fast or the phone shuts down early. Check battery health first, then decide whether a repair kit or a shop is right for you.",
    difficulty: "shop",
    time: "20 min to check",
    tools: [],
    steps: [
      "Check battery health. On an iPhone, open Settings, then Battery, then Battery Health. Apple suggests service when it says so there, usually when maximum capacity is low.",
      "On Pixel 6 and newer with Android 16, open Settings, then Battery, then Battery health. On Samsung phones, the Samsung Members app has a battery diagnostic. Other makers vary.",
      "Before blaming the battery, check which apps use the most power under Settings, then Battery, and update your software.",
      "Consider whether you are comfortable with DIY. Phone batteries are glued in, and most phones must be opened from the screen or back glass, which can crack.",
      "If you want to do it yourself, use an official repair kit or a repair guide for your exact model. Apple, Google and Samsung offer genuine parts through official self repair programs in some countries.",
      "If you are not confident, get a quote from the maker and from an independent repair shop. A battery swap is one of the cheapest phone repairs.",
      "Back up your phone before any repair.",
      "Take old batteries to an e-waste or battery recycling drop-off, never the household bin."
    ],
    warnings: [
      "Never puncture, bend, heat or crush a phone battery. A damaged lithium battery can catch fire.",
      "If the battery is swollen, do not open the phone yourself. Stop charging it and take it to a shop.",
      "A non-genuine battery may show a warning message and may not report health correctly."
    ],
    stopIf: "If the battery is swollen, the phone gets hot, or you have never opened a phone before, have a shop replace the battery."
  },
  {
    id: "phone-water-exposure",
    device: ["phone"],
    category: "Damage",
    title: "Phone got wet: water first aid",
    summary: "Your phone was dropped in water or splashed. Acting quickly and drying it the right way gives it the best chance. Do not use rice.",
    difficulty: "easy",
    time: "24 hours to dry",
    tools: ["Lint-free cloth", "Fan (optional)"],
    steps: [
      "Take the phone out of the liquid right away and unplug any cables or accessories.",
      "If it was salt water, a sugary drink or something sticky, rinse the affected area briefly with clean tap water, as Apple advises, then dry it.",
      "Take off the case and wipe the outside with a soft, lint-free cloth.",
      "Hold the phone with the charging port facing down and tap it gently against your hand to shake out water.",
      "Leave it in a dry place with good airflow. A fan blowing cool air towards the port can help.",
      "Do not charge it until it is completely dry. If your phone shows a liquid detected or moisture detected warning, wait. Apple says this can take up to 24 hours.",
      "If you have a physical SIM, you can remove the SIM tray to let air in, then put it back when dry.",
      "When it is dry, check the speakers, microphone, cameras and charging. Water in the speaker can make sound muffled for a while."
    ],
    warnings: [
      "Do not put the phone in rice. Apple says small grains can get into the phone and damage it.",
      "Do not use a hair dryer, oven, radiator or any heat source to dry it.",
      "Do not push cotton swabs or paper towels into the ports.",
      "Water resistance ratings wear down over time and do not cover drops in the sea, pools or hot water.",
      "Do not ignore a liquid warning to force charging unless it is a real emergency."
    ],
    stopIf: "If the phone will not turn on, shows fog under the screen or camera, or keeps showing a liquid warning after 24 hours, take it to a repair shop."
  },
  {
    id: "phone-forgot-passcode",
    device: ["phone"],
    category: "Security",
    title: "Forgot your passcode or PIN",
    summary: "You cannot remember the code to unlock your own phone. The only official fix is to erase it and set it up again, so your backup decides what you get back.",
    difficulty: "medium",
    time: "1 hour",
    tools: ["Your Apple Account or Google Account password", "Computer (sometimes)"],
    steps: [
      "Try any old codes you might have used, but go slowly. Each wrong try adds a longer wait.",
      "Find your Apple Account or Google Account password before you start. You will need it to use the phone again after it is erased.",
      "On an iPhone with iOS 17 or later, keep entering codes until the iPhone Unavailable screen appears, then tap Forgot Passcode in the bottom corner. This needs Wi-Fi or mobile data and Find My to be turned on.",
      "Tap Start iPhone Reset, enter your Apple Account password, and follow the steps to erase the iPhone.",
      "If the Forgot Passcode option does not appear, use a computer. Put the iPhone in recovery mode, then choose Restore in Finder, the Apple Devices app or iTunes.",
      "On an Android phone, sign in to Find Hub from another phone or a computer with the same Google Account, choose your phone, and choose Factory reset. This needs the phone to be on and connected to the internet.",
      "If Find Hub cannot reach the phone, most Android phones can be reset from their recovery menu. The steps vary by maker, so check your maker's support site.",
      "After the reset, sign in with the same Apple Account or Google Account, restore your backup, and set a new passcode you will remember.",
      "If you have forgotten the account password too, use the official account recovery page from Apple or Google."
    ],
    warnings: [
      "Every official method erases the phone. Only data in a backup or cloud account can be restored.",
      "Never use unlock or bypass tools, apps or services. They can steal your data, and getting around activation lock on a phone that is not yours is illegal in many places.",
      "If you bought the phone second-hand and it asks for someone else's account, contact the seller so they can remove it."
    ],
    stopIf: "If the phone asks for an account you do not own or cannot recover, stop and contact the seller, Apple or the phone maker with your proof of purchase."
  },
  {
    id: "phone-slow-charging",
    device: ["phone"],
    category: "Power & battery",
    title: "Slow charging or not charging",
    summary: "Your phone charges very slowly, stops at 80 percent, or only charges at certain angles. The cable, charger, port or a battery setting is usually the cause.",
    difficulty: "easy",
    time: "15 min",
    tools: ["Torch or phone flashlight", "Wooden or plastic toothpick", "Soft dry brush"],
    steps: [
      "Try a different cable and charger that you know work. Frayed or cheap cables are the most common cause.",
      "Plug straight into a wall charger, not a laptop, car or extension hub, which give less power.",
      "Check the charging port with a light. Pocket lint often packs into the bottom of the port.",
      "Turn the phone off and gently scrape out lint with a wooden or plastic toothpick, then brush the port clean. Do not use metal.",
      "Check for battery settings that pause charging on purpose. On an iPhone, open Settings, then Battery, then Charging, and see if a charge limit such as 80 percent is set. On most Android phones, look for Adaptive charging or Battery protection under Settings, then Battery.",
      "Let a hot phone cool down. Phones slow or pause charging when warm, and the battery icon may show charging is on hold.",
      "Close heavy apps, games and navigation while charging.",
      "Remove a thick case when using a wireless charger, and line the phone up with the charging spot. Wireless is usually slower than a cable.",
      "Restart the phone and update the software."
    ],
    warnings: [
      "Do not use metal pins or needles in the charging port. They can short the pins.",
      "Never charge a phone that has a liquid or moisture warning.",
      "Avoid uncertified chargers. They can overheat."
    ],
    stopIf: "If the phone does not charge with several known good chargers after cleaning the port, or the port is loose or burnt, take it to a shop."
  },
  {
    id: "phone-factory-reset",
    device: ["phone"],
    category: "Security",
    title: "Factory reset safely",
    summary: "Erase your phone before selling, giving away or as a last-resort fix. Backing up and signing out first protects your data and the next owner.",
    difficulty: "medium",
    time: "45 min",
    tools: ["Charger", "Wi-Fi connection"],
    steps: [
      "Back up your phone. On an iPhone, use iCloud Backup under Settings, then your name, then iCloud, then iCloud Backup, or back up to a computer. On most Android phones, use Settings, then System, then Backup, or the maker's backup app.",
      "Check the backup finished and that your photos are uploaded or copied to a computer.",
      "Make sure you know your Apple Account or Google Account password.",
      "Move two-factor sign-in apps, banking apps and messaging apps to your new phone first if you are switching, since some need the old phone to move.",
      "Plug the phone into a charger.",
      "On an iPhone, open Settings, then General, then Transfer or Reset iPhone, then Erase All Content and Settings. Enter your passcode and Apple Account password. This also turns off Find My and Activation Lock.",
      "On a Pixel, open Settings, then System, then Reset options, then Erase all data (factory reset). On Samsung phones, open Settings, then General management, then Reset, then Factory data reset. Other Android phones have a similar option in Settings.",
      "If you are giving the phone away, remove your Google Account under Settings, then Passwords and accounts (or Accounts) before resetting, so the next owner is not locked out.",
      "Remove your SIM card and any memory card, and remove the phone from your account's device list on the Apple or Google website.",
      "If the phone is staying with you, sign in again after the reset and restore your backup."
    ],
    warnings: [
      "A factory reset permanently deletes everything on the phone that is not backed up.",
      "A memory card in an Android phone may not be erased. Take it out.",
      "Never sell or give away a phone that is still linked to your account. The new owner will not be able to use it."
    ],
    stopIf: "If the reset fails part way or the phone will not start afterwards, stop and contact the maker or a repair shop."
  },
  {
    id: "phone-camera-blurry",
    device: ["phone"],
    category: "Camera",
    title: "Camera blurry, black or shaking",
    summary: "Photos come out blurry, the camera shows a black screen, or the picture shakes or buzzes. Cleaning and restarting fix many cases, but some are hardware.",
    difficulty: "easy",
    time: "10 min",
    tools: ["Microfiber cloth"],
    steps: [
      "Wipe each camera lens with a clean microfiber cloth. Fingerprints and pocket grease are the most common cause of blur.",
      "Take off the case and check it is not blocking a lens or the flash.",
      "Tap the screen on your subject to focus, and hold the phone a little further away if you are very close.",
      "Close the camera app fully, then open it again. Close other apps that use the camera, such as video call apps.",
      "Switch between the front and rear cameras and the different zoom levels to find out which lens has the problem.",
      "Restart the phone and update its software.",
      "Check the lens covers for cracks or fog. A crack in the lens cover glass blurs every photo from that lens.",
      "If you ride a motorbike or scooter with the phone mounted, stop. Apple warns that strong vibrations can damage the camera's stabilisation and focus systems."
    ],
    warnings: [
      "Do not press hard on the lens or use liquid cleaners on it.",
      "A camera that buzzes, rattles or shakes the picture may have damaged stabilisation, and using it on a mount can make it worse."
    ],
    stopIf: "If the camera stays black, shakes or buzzes after a restart, or the lens cover is cracked, take the phone to a repair shop."
  }
];
