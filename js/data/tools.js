// Data for two Device check tools: the "Buying used?" inspection checklist
// and the "Repair or replace?" calculator.
// Researched December 2026. Plain words, no links, on purpose.
// Sources are named in each fact and in the notes, not linked.

// ---------------------------------------------------------------------------
// A) "Buying used?" inspection checklist
// Each item: id, area, check (what to do), why (why it matters),
// redFlag (what means walk away or renegotiate), critical (true = walk away
// if it fails, false = a reason to ask for a lower price or think twice).
// ---------------------------------------------------------------------------

export const usedChecklist = {
  phone: [
    {
      id: "phone-activation-lock",
      area: "Locks & accounts",
      check: "Ask the seller to sign out of their Apple Account or Google account and erase the phone while you watch, then make sure setup starts without asking for anyone's login.",
      why: "Activation Lock on iPhone and Factory Reset Protection on Android stop anyone but the old owner from setting the phone up, so a locked phone is close to useless.",
      redFlag: "Setup shows \"iPhone Locked to Owner\" or \"Verify your Google account\", or the seller will not or cannot remove their account.",
      critical: true
    },
    {
      id: "phone-maker-lock",
      area: "Locks & accounts",
      check: "On Samsung and some other Android brands, check the maker's own finder setting (such as Find My Mobile) is turned off and no maker account is still signed in.",
      why: "Some brands add their own reactivation lock on top of Google's, so a phone can pass the Google check and still lock you out.",
      redFlag: "A maker account is still signed in or the finder setting cannot be turned off by the seller.",
      critical: true
    },
    {
      id: "phone-imei-check",
      area: "Locks & accounts",
      check: "Dial *#06# or look in Settings to find the IMEI, check it matches the box and the listing, then run it through a carrier or official IMEI check.",
      why: "A phone reported lost or stolen, or with unpaid financing, can be blocked from mobile networks even after you have paid for it.",
      redFlag: "The IMEI is reported lost, stolen or blocked, shows unpaid financing, or does not match the box or the phone.",
      critical: true
    },
    {
      id: "phone-management",
      area: "Locks & accounts",
      check: "Look for a device management profile (on iPhone under Settings, General, VPN & Device Management) and watch for a \"Remote Management\" or \"belongs to your organization\" screen during setup.",
      why: "A phone still enrolled by a school or company can be locked, wiped or tracked by that organization at any time.",
      redFlag: "Any school or company management profile or setup screen that the seller cannot get officially removed.",
      critical: true
    },
    {
      id: "phone-carrier-lock",
      area: "Locks & accounts",
      check: "Check the carrier lock status (on iPhone, Settings, General, About should say \"No SIM restrictions\") or test with your own SIM card.",
      why: "A carrier-locked phone only works with one network until that carrier unlocks it.",
      redFlag: "The phone is locked to a network you do not use and the seller cannot get it unlocked.",
      critical: false
    },
    {
      id: "phone-power-charge",
      area: "Power & battery",
      check: "Turn the phone on from off and plug it in with a cable to confirm it starts charging, and look inside the port for dirt or damage.",
      why: "A phone that will not start or charge may have a dead battery, a broken port or a board fault you cannot judge on the spot.",
      redFlag: "It will not power on, will not charge, or only charges when the cable is held at an angle.",
      critical: true
    },
    {
      id: "phone-battery-health",
      area: "Power & battery",
      check: "Open the battery health screen (on iPhone, Settings, Battery, Battery Health; many Android phones show it in Settings or the maker's diagnostics app) and note the maximum capacity and any warning.",
      why: "Batteries wear out with use, and a worn battery means short days and possible slowdowns, though a battery swap is usually a good-value repair.",
      redFlag: "Capacity below 80 percent or a service warning, unless the price already allows for a new battery.",
      critical: false
    },
    {
      id: "phone-swollen-battery",
      area: "Power & battery",
      check: "Look along the edges for a screen that is lifting, a back that bulges, or a phone that rocks when laid flat.",
      why: "A swollen battery is a fire risk and usually means the screen or back is being pushed apart.",
      redFlag: "Any gap, bulge or rocking that suggests the battery is swelling.",
      critical: true
    },
    {
      id: "phone-screen",
      area: "Screen",
      check: "Show a plain white and a plain grey image at full brightness, look for dead pixels, lines, burn-in or tint, then drag an app icon slowly across every part of the screen.",
      why: "Dead touch zones and burn-in are easy to miss in a quick look but annoying every day.",
      redFlag: "Cracks, lines, dead touch areas, or a seller who will not let you test the screen properly.",
      critical: false
    },
    {
      id: "phone-parts-history",
      area: "Screen",
      check: "On iPhone, read Parts and Service History in Settings, General, About, and on any phone ask what has been repaired and by whom.",
      why: "Undisclosed or low-quality replacement parts can affect touch, brightness, battery readings and Face ID.",
      redFlag: "A part listed as unknown or non-genuine that the seller did not mention, especially the screen or battery.",
      critical: false
    },
    {
      id: "phone-biometrics",
      area: "Buttons & sensors",
      check: "Set up Face ID or a fingerprint and unlock the phone with it a few times.",
      why: "Face and fingerprint sensors are often damaged by drops or poor repairs and can be costly or impossible to fix.",
      redFlag: "A message that Face ID or the fingerprint sensor is unavailable or cannot be set up.",
      critical: false
    },
    {
      id: "phone-buttons",
      area: "Buttons & sensors",
      check: "Press every button and switch (power, volume, mute or action button) and check each one clicks and works.",
      why: "Stuck or dead buttons are common after drops or liquid damage.",
      redFlag: "A button that does nothing, sticks, or feels mushy.",
      critical: false
    },
    {
      id: "phone-cameras",
      area: "Cameras & audio",
      check: "Take photos and a short video with every rear lens and the front camera, in bright and dim light, and check focus and the flash.",
      why: "Camera faults such as a lens that will not focus, rattles or shows spots are often hidden in listings.",
      redFlag: "Blurry or spotted images, a camera that will not open, or fog or dust under the lens glass.",
      critical: false
    },
    {
      id: "phone-audio",
      area: "Cameras & audio",
      check: "Record a voice memo and play it back, play sound through the speakers, and make a short call to hear the earpiece.",
      why: "Microphone and speaker faults make calls and video lessons hard.",
      redFlag: "Crackling, very quiet or no sound, or a muffled recording.",
      critical: false
    },
    {
      id: "phone-connectivity",
      area: "Connections",
      check: "Put in your SIM to make a call and use mobile data, then test Wi-Fi, Bluetooth and location.",
      why: "Radio faults can come from board damage and are rarely worth repairing.",
      redFlag: "No signal with a working SIM, Wi-Fi that will not turn on, or Bluetooth that will not pair.",
      critical: true
    },
    {
      id: "phone-water-damage",
      area: "Water & physical damage",
      check: "With a light, look into the SIM tray slot and charging port for a liquid indicator that has turned red or pink, green or white crust, or rust.",
      why: "Liquid damage can cause faults that appear weeks later.",
      redFlag: "A tripped liquid indicator or corrosion, especially if the seller said it was never wet.",
      critical: true
    },
    {
      id: "phone-updates",
      area: "Software & support",
      check: "Check that the model still gets security updates from its maker and install any waiting update.",
      why: "A phone without security updates is more exposed to attacks and apps may stop supporting it.",
      redFlag: "Security updates have already ended and the price does not reflect that.",
      critical: false
    },
    {
      id: "phone-paperwork",
      area: "Box & extras",
      check: "Ask for the box or receipt, check the IMEI or serial on it matches the phone, and note whether a cable or charger is included.",
      why: "Matching paperwork is a good sign the phone was not stolen and makes warranty or resale easier.",
      redFlag: "Paperwork with a different IMEI or serial, or a seller who refuses to explain where the phone came from.",
      critical: false
    }
  ],

  tablet: [
    {
      id: "tablet-activation-lock",
      area: "Locks & accounts",
      check: "Ask the seller to sign out of their Apple Account or Google account and erase the tablet while you watch, then make sure setup starts without asking for anyone's login.",
      why: "Activation Lock and Factory Reset Protection block anyone but the old owner from setting the tablet up.",
      redFlag: "Setup asks for the previous owner's login, or the seller will not or cannot remove their account.",
      critical: true
    },
    {
      id: "tablet-maker-lock",
      area: "Locks & accounts",
      check: "On Samsung and some other Android tablets, check the maker's finder setting is off and no maker account is still signed in.",
      why: "A maker's own reactivation lock can block setup even after the Google account is removed.",
      redFlag: "A maker account is still signed in or the finder setting cannot be turned off.",
      critical: true
    },
    {
      id: "tablet-school-managed",
      area: "Locks & accounts",
      check: "Watch for a \"Remote Management\" or \"managed by your organization\" screen during setup and look for a management profile in Settings.",
      why: "Tablets are often bought in bulk by schools and companies, and one still enrolled can be locked or wiped by them at any time.",
      redFlag: "Any school or company management screen or profile that the seller cannot get officially released.",
      critical: true
    },
    {
      id: "tablet-imei-check",
      area: "Locks & accounts",
      check: "If it is a cellular model, find the IMEI in Settings, check it matches the box and run it through a carrier or official IMEI check.",
      why: "A cellular tablet reported lost or stolen can be blocked from mobile networks.",
      redFlag: "The IMEI is reported lost, stolen or blocked, or does not match the box.",
      critical: true
    },
    {
      id: "tablet-power-charge",
      area: "Power & battery",
      check: "Turn the tablet on from off, plug it in with a cable and confirm it charges, and look inside the port for dirt or damage.",
      why: "A tablet that will not start or charge may have a board fault you cannot judge on the spot.",
      redFlag: "It will not power on, will not charge, or only charges at an angle.",
      critical: true
    },
    {
      id: "tablet-battery",
      area: "Power & battery",
      check: "Open the battery health or cycle count screen if the tablet has one, otherwise watch how fast the percentage drops while you test it.",
      why: "Tablet batteries are often glued in and cost more to replace than phone batteries.",
      redFlag: "Capacity below 80 percent, a service warning, or the charge dropping several percent in a few minutes.",
      critical: false
    },
    {
      id: "tablet-swelling",
      area: "Power & battery",
      check: "Lay the tablet on a flat table and look along the edges for a lifting screen, a bulging back, or rocking.",
      why: "A swollen battery is a fire risk and pushes the screen out of its frame.",
      redFlag: "Any gap, bulge or rocking that suggests the battery is swelling.",
      critical: true
    },
    {
      id: "tablet-screen",
      area: "Screen",
      check: "Show plain white and grey images at full brightness, look for dead pixels, lines, pressure marks or tint, and drag an icon across every part of the screen.",
      why: "Large screens are expensive to replace and dead touch zones make note-taking hard.",
      redFlag: "Cracks, lines, dead touch areas, or bright spots from pressure damage.",
      critical: false
    },
    {
      id: "tablet-frame",
      area: "Water & physical damage",
      check: "Check the frame is straight by looking along it and laying it flat, and look in the ports for liquid crust or rust.",
      why: "Thin tablets bend easily, and a bent frame can crack the screen later.",
      redFlag: "A visible bend, or corrosion in the ports.",
      critical: false
    },
    {
      id: "tablet-biometrics",
      area: "Buttons & sensors",
      check: "Set up Face ID or the fingerprint sensor and unlock with it a few times, and press every button.",
      why: "Sensor and button faults are hard to fix on tablets.",
      redFlag: "Face ID or the fingerprint sensor cannot be set up, or a button does nothing.",
      critical: false
    },
    {
      id: "tablet-cameras-audio",
      area: "Cameras & audio",
      check: "Take a photo with each camera, record a short video, and play it back to check the speakers and microphone.",
      why: "Students use tablet cameras and microphones for video lessons and scanning notes.",
      redFlag: "Blurry images, no sound from one speaker, or a muffled recording.",
      critical: false
    },
    {
      id: "tablet-connectivity",
      area: "Connections",
      check: "Connect to Wi-Fi, pair a Bluetooth device, and test mobile data if it is a cellular model.",
      why: "Radio faults usually mean board damage that is not worth repairing.",
      redFlag: "Wi-Fi or Bluetooth that will not turn on or keeps dropping.",
      critical: true
    },
    {
      id: "tablet-accessories",
      area: "Box & extras",
      check: "If a stylus or keyboard case is included, pair it and test it, and check whether a charger and cable come with it.",
      why: "Accessories can cost a large share of the price, and some only work with certain models.",
      redFlag: "Included accessories that do not pair or are a different model than listed.",
      critical: false
    },
    {
      id: "tablet-updates",
      area: "Software & support",
      check: "Check that the model still gets security updates and that the apps you need for school support it.",
      why: "Older tablets lose app support as well as security updates.",
      redFlag: "Updates have ended or key school apps no longer install, and the price does not reflect that.",
      critical: false
    },
    {
      id: "tablet-serial",
      area: "Box & extras",
      check: "Compare the serial number in Settings with the back of the tablet, the box and any receipt, and check the model and storage match the listing.",
      why: "Matching numbers are a good sign the tablet was not stolen and is the model you are paying for.",
      redFlag: "Serial numbers that do not match, or a model or storage size different from the listing.",
      critical: false
    }
  ],

  laptop: [
    {
      id: "laptop-account-lock",
      area: "Locks & accounts",
      check: "Ask the seller to sign out of all accounts, turn off Find My or Find my device, and erase the laptop so it starts at the first setup screen.",
      why: "On Macs, Activation Lock blocks setup for anyone but the old owner, and on any laptop an old account can lock or track it.",
      redFlag: "Setup asks for the previous owner's login, or on a Mac, System Information shows Activation Lock as enabled.",
      critical: true
    },
    {
      id: "laptop-firmware-password",
      area: "Locks & accounts",
      check: "Restart and open the startup or BIOS/UEFI setup menu (the key is shown on screen or in the maker's guide) to check it does not ask for a password.",
      why: "A BIOS or firmware password stops you changing startup settings or reinstalling the system, and is hard to remove without the original owner.",
      redFlag: "A password prompt at startup or when opening the BIOS/UEFI menu that the seller cannot remove.",
      critical: true
    },
    {
      id: "laptop-management",
      area: "Locks & accounts",
      check: "Watch for a \"Remote Management\", \"managed by your organization\" or enterprise enrollment screen during setup, and check Settings for a work or school account or management profile.",
      why: "Laptops from schools and companies can stay enrolled in remote management even after a reset, and the organization can lock or wipe them.",
      redFlag: "Any school or company management screen or profile that the seller cannot get officially released.",
      critical: true
    },
    {
      id: "laptop-encryption",
      area: "Locks & accounts",
      check: "Make sure the laptop starts straight into setup or a fresh desktop without asking for a disk encryption recovery key.",
      why: "A drive still locked with the old owner's encryption key cannot be used until it is wiped and reinstalled.",
      redFlag: "A recovery key prompt that the seller cannot clear by doing a full reset.",
      critical: false
    },
    {
      id: "laptop-serial-specs",
      area: "Box & extras",
      check: "Compare the serial number and specs in the system information screen with the sticker underneath, the box and the listing (processor, memory, storage).",
      why: "Matching numbers suggest the laptop is not stolen and is the model you are paying for.",
      redFlag: "A serial that does not match, or lower specs than the listing.",
      critical: false
    },
    {
      id: "laptop-proof",
      area: "Box & extras",
      check: "Ask for a receipt or proof of purchase and why the seller is selling it.",
      why: "Laptops have no shared lost-or-stolen register like phone IMEIs, so paperwork is your best check.",
      redFlag: "No explanation of where it came from together with a price far below similar laptops.",
      critical: false
    },
    {
      id: "laptop-battery",
      area: "Power & battery",
      check: "Check battery health (on a Mac, the cycle count and condition in System Information; on Windows, a battery report compares design capacity with current full charge).",
      why: "A worn battery means the laptop barely lasts a lesson away from a socket.",
      redFlag: "Capacity below 80 percent or a \"Service Recommended\" style warning, unless the price allows for a new battery.",
      critical: false
    },
    {
      id: "laptop-swelling",
      area: "Power & battery",
      check: "Look for a trackpad that is pushed up or will not click, a case that bulges underneath, or a laptop that rocks on a flat table.",
      why: "A swollen battery is a fire risk and can crack the case or trackpad.",
      redFlag: "Any bulge, gap or raised trackpad that suggests the battery is swelling.",
      critical: true
    },
    {
      id: "laptop-charger",
      area: "Power & battery",
      check: "Check the charger is included, is the right wattage for the laptop, and charges it while switched on.",
      why: "A missing or weak charger adds cost, and cheap copies can be unsafe.",
      redFlag: "No charger and the price not reduced, or a charger that gets very hot or does not charge.",
      critical: false
    },
    {
      id: "laptop-screen",
      area: "Screen",
      check: "Show plain white, grey and black images, look for dead pixels, lines, dark patches or light bleeding at the edges, and slowly open and close the lid while watching for flicker.",
      why: "Flicker while moving the lid often means a damaged display cable, and screens are one of the costlier laptop repairs.",
      redFlag: "Lines, flicker when the lid moves, or large dark or bright patches.",
      critical: false
    },
    {
      id: "laptop-hinges",
      area: "Water & physical damage",
      check: "Open and close the lid several times and check the hinges hold the screen at any angle without creaking, wobbling or cracking the case.",
      why: "Broken hinge mounts can crack the screen or case and are often expensive to fix properly.",
      redFlag: "A loose, grinding or cracked hinge, or a screen that falls back on its own.",
      critical: false
    },
    {
      id: "laptop-keyboard-trackpad",
      area: "Buttons & sensors",
      check: "Type every key into a text editor, test the backlight if it has one, and check the trackpad clicks and scrolls with two fingers.",
      why: "Keyboard and trackpad faults are a daily annoyance, and on many thin laptops the keyboard is part of an expensive top case.",
      redFlag: "Dead, sticky or repeating keys, or a trackpad that does not click.",
      critical: false
    },
    {
      id: "laptop-ports",
      area: "Connections",
      check: "Plug something into every port (USB, headphone, HDMI, card reader) and test Wi-Fi and Bluetooth.",
      why: "Loose or dead ports are common on laptops that have been carried around a lot.",
      redFlag: "Ports that do not work, feel loose, or only work at an angle, or Wi-Fi that will not connect.",
      critical: false
    },
    {
      id: "laptop-camera-audio",
      area: "Cameras & audio",
      check: "Open the camera app, record a short clip, and play it back to test the webcam, microphone and speakers.",
      why: "Webcam and microphone are needed for online classes and are usually built into the screen assembly.",
      redFlag: "No camera image, crackling speakers, or a muffled recording.",
      critical: false
    },
    {
      id: "laptop-diagnostics",
      area: "Performance & storage",
      check: "Run the built-in hardware diagnostics (most makers include one, such as Apple Diagnostics) and check the drive reports as healthy.",
      why: "Diagnostics can catch failing memory, storage or fans that a quick look misses.",
      redFlag: "Any diagnostic error on the storage, memory or main board.",
      critical: true
    },
    {
      id: "laptop-heat-fans",
      area: "Performance & storage",
      check: "Play a video or run something demanding for five minutes and listen to the fan and feel for hot spots.",
      why: "Grinding fans or overheating can mean dust build-up, a failing fan or a board problem.",
      redFlag: "A grinding or rattling fan, or the laptop shutting down or slowing badly when warm.",
      critical: false
    },
    {
      id: "laptop-liquid",
      area: "Water & physical damage",
      check: "Look for sticky keys, stains under the keys, and green or white crust in the ports.",
      why: "Spills often damage the main board slowly, so faults can appear weeks after you buy it.",
      redFlag: "Signs of a spill, especially if the seller said it was never wet.",
      critical: true
    },
    {
      id: "laptop-updates",
      area: "Software & support",
      check: "Check the laptop can run a supported system: a current macOS on a Mac, Windows 11 on a Windows laptop, or for a Chromebook the update end date under About ChromeOS.",
      why: "A laptop that cannot get security updates is riskier to use online and loses app support over time.",
      redFlag: "No supported system available and the price does not reflect that (though a lightweight supported operating system can sometimes extend its life).",
      critical: false
    }
  ]
};

// ---------------------------------------------------------------------------
// B) "Repair or replace?" calculator rules
// Each rule has id, condition (plain description), advice, and an extra
// field "leaning" ("repair", "replace" or "depends") that the calculator can
// use to score. Rules are heuristics, not hard limits.
// ---------------------------------------------------------------------------

export const repairRules = {
  notes: "These are rules of thumb, not hard limits. The best-known one is the 50 percent rule: Consumer Reports advises not spending more than half the cost of a new product on repairing an old one. Compare the repair quote with what a similar replacement costs today (ideally a refurbished one), not with what the device cost when new. Security support matters as much as price: recent Google Pixel and Samsung Galaxy flagships promise up to 7 years of updates while many budget Android phones get fewer; iPhones typically get major updates for about 5 to 7 years and security fixes for longer; Chromebooks get up to 10 years of automatic updates (Google, 2023); Windows 10 PCs can get free or low-cost consumer Extended Security Updates until 12 October 2027 (Microsoft), after which a laptop that cannot run Windows 11 needs another supported system. In the EU, phones and tablets sold from 20 June 2025 must get operating system updates for at least 5 years after the model stops being sold. Because most of a phone's carbon footprint comes from making it, keeping a working device longer is almost always the greener choice.",
  rules: [
    {
      id: "rule-50-percent",
      condition: "The repair quote is more than 50 percent of what a similar replacement device costs today.",
      advice: "Lean towards replacing, ideally with a refurbished device, unless the device is fairly new and still has years of updates left.",
      leaning: "replace"
    },
    {
      id: "rule-cheap-repair",
      condition: "The repair quote is under 25 percent of the replacement cost and the device still gets security updates.",
      advice: "Repair it. This is almost always the cheapest and greenest option.",
      leaning: "repair"
    },
    {
      id: "rule-middle-ground",
      condition: "The repair quote is between 25 and 50 percent of the replacement cost.",
      advice: "Repair if the device has at least two more years of security updates and no other faults; otherwise compare carefully with a refurbished replacement.",
      leaning: "depends"
    },
    {
      id: "rule-no-updates",
      condition: "The device no longer gets security updates, or support ends within about a year.",
      advice: "Avoid spending much on it. Only do a cheap repair if it will be used offline or for low-risk tasks; for a laptop, a lightweight supported operating system may give it a second life.",
      leaning: "replace"
    },
    {
      id: "rule-old-and-pricey",
      condition: "The device is past about half its expected useful life and the quote is above 50 percent of replacement cost.",
      advice: "Replace it, as other parts are likely to wear out soon and the repair may not pay off.",
      leaning: "replace"
    },
    {
      id: "rule-battery",
      condition: "The main complaint is short battery life, or battery health is below 80 percent.",
      advice: "Replace the battery. It is usually the best-value repair and can make an older device feel new again.",
      leaning: "repair"
    },
    {
      id: "rule-swollen-battery",
      condition: "The battery is swollen, lifting the screen or bulging the case.",
      advice: "Stop using and charging it now and get the battery replaced by a repairer; it is a fire risk, but usually a fixable one.",
      leaning: "repair"
    },
    {
      id: "rule-screen-port",
      condition: "The fault is a cracked screen, a loose or dead charging port, or a worn keyboard, and the rest of the device works.",
      advice: "Repair is usually worth it, especially if the device still has years of updates left. Get a second quote and ask whether the part is genuine or good-quality.",
      leaning: "repair"
    },
    {
      id: "rule-board",
      condition: "The fault is on the main board (logic board or motherboard), such as no power, no Wi-Fi or a dead chip.",
      advice: "Often poor value through official repair. A specialist board repairer may fix it for less, so get a quote before giving up; otherwise replace.",
      leaning: "depends"
    },
    {
      id: "rule-liquid",
      condition: "The device has had a liquid spill or been submerged.",
      advice: "Turn it off, do not charge it, and get it checked soon, as corrosion spreads over time. If the board is corroded and the quote is high, replacing is usually better.",
      leaning: "depends"
    },
    {
      id: "rule-multiple-faults",
      condition: "Two or more separate faults need fixing at once.",
      advice: "Add up all the repairs and compare the total with a replacement; several small repairs often pass the 50 percent line together.",
      leaning: "depends"
    },
    {
      id: "rule-slow",
      condition: "The device works but feels slow.",
      advice: "Try free fixes first: free up storage, remove unused apps, update or reinstall the system. On many laptops, adding memory or a solid-state drive is a cheap upgrade.",
      leaning: "repair"
    },
    {
      id: "rule-data",
      condition: "There is important data on the device that is not backed up.",
      advice: "Recover the data first, whichever way you decide; a repairer can often save data even when the device is not worth fixing.",
      leaning: "depends"
    },
    {
      id: "rule-replace-well",
      condition: "The recommendation is to replace.",
      advice: "Consider a refurbished device with a warranty, then back up and wipe the old one and pass it on for reuse, parts or proper recycling rather than leaving it in a drawer.",
      leaning: "replace"
    }
  ],
  goodValueRepairs: [
    "Battery replacement",
    "Cracked screen or cracked glass",
    "Charging port cleaning or replacement",
    "Laptop keyboard or keycap replacement (on models where it is a separate part)",
    "Laptop memory or storage upgrade",
    "Cleaning out dust and replacing a noisy fan",
    "Back glass or case replacement",
    "Camera lens cover replacement",
    "Reinstalling or updating the operating system"
  ],
  poorValueRepairs: [
    "Main board (logic board or motherboard) replacement through official repair",
    "Heavy liquid damage with corrosion on the board",
    "Several faults at once on an old device",
    "Any costly repair on a device that no longer gets security updates",
    "Face ID or fingerprint sensor faults on older phones (often tied to the board)",
    "Folding screen replacement on an older foldable phone",
    "Graphics chip or soldered memory faults on laptops"
  ]
};

// ---------------------------------------------------------------------------
// Verified environmental and support facts (sources named, no links)
// ---------------------------------------------------------------------------

export const facts = [
  {
    text: "The world produced a record 62 million tonnes of electronic waste in 2022.",
    source: "UN Global E-waste Monitor 2024 (ITU and UNITAR)"
  },
  {
    text: "Only 22.3 percent of the e-waste produced in 2022 was documented as properly collected and recycled.",
    source: "UN Global E-waste Monitor 2024 (ITU and UNITAR)"
  },
  {
    text: "E-waste is expected to reach 82 million tonnes a year by 2030, while the documented recycling rate is projected to fall to 20 percent.",
    source: "UN Global E-waste Monitor 2024 (ITU and UNITAR)"
  },
  {
    text: "About 62 billion US dollars' worth of recoverable materials in 2022 e-waste were not documented as recycled.",
    source: "UN Global E-waste Monitor 2024 (ITU and UNITAR)"
  },
  {
    text: "Smartphones were estimated to cause 146 million tonnes of CO2-equivalent emissions in 2022, and 83 percent of that came from making, shipping and using new phones in their first year, mostly from manufacturing.",
    source: "Deloitte TMT Predictions 2022"
  },
  {
    text: "Keeping a phone for longer is the single biggest factor that could reduce its carbon footprint.",
    source: "Deloitte TMT Predictions 2022"
  },
  {
    text: "Since 20 June 2025, new phones sold in the EU must have key spare parts available for at least 7 years and operating system updates for at least 5 years after the model stops being sold, and batteries must keep 80 percent of their capacity after at least 800 charge cycles.",
    source: "European Commission, EU ecodesign rules for smartphones and tablets, 2025"
  },
  {
    text: "iPhone 15 and later batteries are designed to keep 80 percent of their original capacity after 1,000 full charge cycles, double the 500 cycles for iPhone 14 and earlier.",
    source: "Apple Support, iPhone battery and performance, 2024"
  }
];
