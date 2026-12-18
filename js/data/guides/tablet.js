// Repair guides for tablets and common student accessories.
// Researched December 2026 against Apple, Samsung, Sony PlayStation, Nintendo,
// Microsoft (Xbox), Logitech, JBL and Anker support pages, plus iFixit.

export default [
  {
    id: "tab-wont-charge",
    device: ["tablet"],
    category: "Power & battery",
    title: "Tablet won't charge",
    summary: "Most charging problems come from the cable, the power adapter or lint in the charging port. Work through the simple checks before assuming the battery has failed.",
    difficulty: "easy",
    time: "20 min",
    tools: ["A second cable and power adapter you know work", "Flashlight or phone torch", "Soft, dry brush (a clean, unused toothbrush works)"],
    steps: [
      "Plug the charger straight into a wall socket rather than a laptop, keyboard or extension hub, because these often give too little power to charge a tablet.",
      "Try a different cable and a different power adapter, ideally the ones that came with the tablet or ones from the tablet's maker.",
      "Take the tablet out of its case or cover, because a thick case can stop the plug from going all the way in.",
      "Turn the tablet off, shine a light into the charging port and look for lint, dust or crumbs.",
      "If you see debris, gently blow into the port or sweep it out with a soft, dry brush. Do not push anything metal or sharp into the port.",
      "If a Samsung tablet shows a water drop icon, unplug it and let the port dry for a few hours before charging again.",
      "Make sure the tablet is not very hot or very cold, because tablets pause charging outside a safe temperature range. Let it reach room temperature first.",
      "Force restart the tablet. On an iPad without a Home button, press and release the volume button nearest the top button, press and release the volume button farthest from it, then hold the top button until the Apple logo appears. On an iPad with a Home button, hold the top button and the Home button together until the Apple logo appears. On a Samsung tablet, hold the side key and volume down together for more than 7 seconds.",
      "Leave it plugged in for at least 30 minutes, since a fully drained battery may take a while before the screen shows any sign of charging.",
      "Install any software update once it has some charge. On a Samsung tablet you can also run the battery and charger checks in the Samsung Members app under Get help, then Interactive checks.",
      "If a Samsung tablet charges in Safe mode but not normally, a recently installed app is likely interfering. Uninstall recent apps one at a time to find it."
    ],
    warnings: [
      "Never push pins, paper clips or other metal objects into the charging port, because you can short or bend the contacts.",
      "Do not charge a tablet with a wet port, a frayed cable or a damaged adapter.",
      "Tablet batteries are sealed inside and are not designed to be replaced by the owner."
    ],
    stopIf: "Stop and book a repair if the port looks bent or burnt, lint stays packed in after gentle cleaning, or it still will not charge with known good chargers."
  },
  {
    id: "tab-screen-unresponsive",
    device: ["tablet"],
    category: "Screen & touch",
    title: "Tablet screen not responding to touch",
    summary: "A frozen app, a dirty screen, a poor screen protector or a plugged in accessory can all stop touch from working. A restart fixes most cases.",
    difficulty: "easy",
    time: "15 min",
    tools: ["Soft, lint-free cloth such as a glasses cloth"],
    steps: [
      "Force restart the tablet. On an iPad without a Home button, press and release the volume button nearest the top button, press and release the volume button farthest from it, then hold the top button until the Apple logo appears. On an iPad with a Home button, hold the top button and the Home button together. On a Samsung tablet, hold the side key and volume down together for more than 7 seconds.",
      "Wipe the screen with a soft, dry, lint-free cloth and make sure your hands and the screen are dry, because water and grease confuse the touch sensor.",
      "Unplug anything connected to the charging port, including chargers, keyboards and adapters. If touch starts working, try a different cable, socket or charger.",
      "Take off the case and the screen protector, then test the screen again. Old, bubbled or thick protectors often cause dead spots.",
      "On a Samsung tablet that uses a screen protector, turn on Touch sensitivity in Settings, then Display.",
      "If touch fails only in one app, update or reinstall that app.",
      "On a Samsung tablet, start in Safe mode. If touch works there, remove recently installed or updated apps, then restart to leave Safe mode.",
      "Install the latest software update once the screen works well enough to do so."
    ],
    warnings: [
      "Do not spray cleaner directly onto the screen.",
      "If the glass is cracked, use the cracked screen guide instead, because broken glass can cut you."
    ],
    stopIf: "Stop and get it checked if parts of the screen never respond after a restart with no case, protector or accessories attached."
  },
  {
    id: "acc-stylus-not-working",
    device: ["tablet", "accessory"],
    category: "Accessories",
    title: "Apple Pencil or stylus won't pair or draw",
    summary: "Styluses usually stop working because they are flat, unpaired, have a worn tip, or are blocked by a case. These steps cover Apple Pencil, Samsung S Pen and other styluses.",
    difficulty: "easy",
    time: "15 min",
    tools: ["Charging cable or adapter for your stylus", "Spare stylus tip if you have one"],
    steps: [
      "Check that your stylus model works with your tablet model, since many Apple Pencil and S Pen versions only work with certain tablets.",
      "Charge the stylus. Attach an Apple Pencil Pro or second generation Pencil to the magnetic side of the iPad, plug a USB-C or first generation Pencil into its cable or adapter, and dock or charge an S Pen as your tablet's manual describes.",
      "Update the tablet to the latest software.",
      "For Apple Pencil, open Settings, then Bluetooth, and make sure Bluetooth is on. If the Pencil is listed, tap the info button, choose Forget This Device, then reconnect the Pencil and tap Pair when it appears.",
      "If Pair does not appear, charge the Pencil for one more minute, reconnect it and wait a few seconds for the Pair button.",
      "Restart the tablet with the stylus still attached or connected, then try pairing again.",
      "Remove the tablet case or cover, especially one with magnets or clasps, because it can block magnetic pairing and S Pen detection.",
      "Look at the tip. If an Apple Pencil tip feels loose, gently screw it clockwise until snug. If it is worn down to the metal, or an S Pen needs heavy pressure, fit a new tip.",
      "Take off the screen protector and test again, because a thick or textured protector can stop a stylus registering.",
      "If your finger draws but the Pencil does not, or the other way round, check the Apple Pencil page in Settings and turn off Only Draw with Apple Pencil if you want fingers to draw too.",
      "For a third party Bluetooth stylus, replace or charge its battery and pair it again from the Bluetooth settings."
    ],
    warnings: [
      "Do not use a tip with exposed metal, because it can scratch the screen.",
      "Do not try to open a stylus to reach its battery."
    ],
    stopIf: "Stop and contact the maker if the stylus is charged, compatible and has a good tip, but Pair never appears or the tablet never detects it."
  },
  {
    id: "acc-tablet-keyboard",
    device: ["tablet", "accessory"],
    category: "Accessories",
    title: "Tablet keyboard case not connecting",
    summary: "Keyboard cases connect either through metal contacts on the tablet or through Bluetooth. Dirty contacts, an extra case or an out of date system are the usual causes.",
    difficulty: "easy",
    time: "10 min",
    tools: ["Soft, dry, lint-free cloth"],
    steps: [
      "Check that the keyboard is made for your exact tablet model, since keyboard cases are not shared between most models.",
      "Update the tablet's software. Apple's newer Magic Keyboards need a recent version of iPadOS to work.",
      "Detach the tablet from the keyboard.",
      "Find the row of small metal contacts on the tablet and on the keyboard. Apple calls this the Smart Connector, Samsung calls it the POGO connector, and Surface keyboards use a magnetic strip along the bottom edge.",
      "Wipe both sets of contacts with a soft, dry, lint-free cloth.",
      "Remove any other case or skin from the tablet so it sits flat against the keyboard.",
      "Reattach the tablet firmly and wait a few seconds.",
      "Restart the tablet with the keyboard attached.",
      "For a Bluetooth keyboard, charge it or replace its batteries, forget it in the tablet's Bluetooth settings, put the keyboard into pairing mode and pair it again.",
      "Test the keys in a notes app. If only some keys fail, look for crumbs under them and tip the keyboard upside down to shake debris out."
    ],
    warnings: [
      "Do not use liquids, metal tools or erasers on the connector contacts.",
      "Do not pry keycaps off a laptop style keyboard case, because the clips break easily."
    ],
    stopIf: "Stop and contact the maker if the keyboard still does nothing after cleaning, updating and restarting, or if the contacts look bent or burnt."
  },
  {
    id: "acc-earbuds-one-side",
    device: ["accessory"],
    category: "Sound & calls",
    title: "One earbud stopped working",
    summary: "One silent earbud is usually caused by a flat battery, earwax on the speaker mesh, dirty charging contacts, a balance setting or a pairing glitch. A clean and a reset fix most cases.",
    difficulty: "easy",
    time: "20 min",
    tools: ["Soft, dry, lint-free cloth", "Soft-bristled brush such as a clean child's toothbrush", "Dry cotton swabs"],
    steps: [
      "Put both earbuds in the case and charge it for at least 15 minutes, then check each earbud's battery level on your phone.",
      "Look at the metal charging contacts on the silent earbud and in its slot in the case. Wipe them with a dry, lint-free cloth or a dry cotton swab so the earbud can charge.",
      "Check the speaker mesh for earwax. Brush it gently with a dry, soft-bristled brush, holding the earbud mesh side down so debris falls out rather than in. For AirPods Pro, follow Apple's own mesh cleaning steps, which only allow specific products.",
      "Rinse silicone ear tips only if the maker allows it, and only after removing them from the earbud. Let them dry completely before refitting.",
      "Make sure both ear tips are the same size and pushed on fully.",
      "Check the left and right balance. On an iPhone or iPad, go to Settings, then Accessibility, then Audio and Visual, and centre the Balance slider. On a Samsung device, go to Settings, then Accessibility, then Hearing enhancements, and centre Left/right sound balance. Also check that Mono audio is set how you want it.",
      "Forget the earbuds in your phone's Bluetooth settings and pair them again.",
      "Reset the earbuds. For AirPods with a setup button, open the lid and hold the button on the back of the case for about 15 seconds until the light flashes amber, then white. For AirPods 4 and AirPods Pro 3, open the lid and double-tap the front of the case three times as the light changes, until it flashes amber, then white. For Galaxy Buds3 or Buds4, hold the case's connect button for 7 seconds. For other brands, follow the reset steps in the manual.",
      "Update the earbuds' firmware. AirPods update when left charging in their case near your iPhone or iPad on Wi-Fi. Galaxy Buds update through the Galaxy Wearable app.",
      "Test with a different phone or tablet to see whether the problem follows the earbud."
    ],
    warnings: [
      "Never push pins, needles or sharp tools into the speaker mesh, because you can tear it or push wax deeper.",
      "Do not run earbuds under a tap or soak them unless the maker's instructions say that model can be rinsed.",
      "Do not use household cleaners or soap on earbuds or ear tips."
    ],
    stopIf: "Stop and contact the maker for a replacement earbud if one side still shows no battery, will not charge, or stays silent after cleaning and a reset."
  },
  {
    id: "acc-earbuds-case-not-charging",
    device: ["accessory"],
    category: "Power & battery",
    title: "Earbuds case won't charge",
    summary: "A case that will not charge usually has a weak cable or adapter, lint in its port, or is misplaced on a wireless charger.",
    difficulty: "easy",
    time: "15 min",
    tools: ["A cable and USB power adapter you know work", "Soft, dry brush", "Soft, lint-free cloth", "Isopropyl alcohol (optional, for the outside of the case only)"],
    steps: [
      "Close the lid with the earbuds inside and plug the case into a USB power adapter in a working wall socket for at least 15 minutes.",
      "Check the cable is pushed fully into both the case and the adapter, then try a different cable and adapter.",
      "On a wireless charger, place the case in the centre with the status light facing up. The light should come on for a few seconds. If it does not, move the case slightly. If it still will not charge, use a cable instead.",
      "Plug a wireless charger straight into the wall, not into a laptop.",
      "Look into the case's charging port with a light. Remove lint with a clean, dry, soft-bristled brush. Do not push anything into the port.",
      "Clean the outside of the case with a soft, dry, lint-free cloth. Apple allows the cloth to be lightly dampened with isopropyl alcohol for AirPods cases, but no liquid should get into the ports.",
      "Wipe the metal contacts inside the earbud slots with a dry cotton swab.",
      "Check the case battery level on your phone with the lid open next to it.",
      "On AirPods Pro 3, the case may stop at a set level if Optimized Charge Limit is on. You can change this in the AirPods settings on your iPhone or iPad.",
      "Reset the earbuds and case using the steps in the maker's manual."
    ],
    warnings: [
      "Never let liquid run into the charging port.",
      "Do not use a case that has become swollen, cracked or very hot.",
      "Do not insert metal objects into the port, because they can damage the contacts."
    ],
    stopIf: "Stop and contact the maker if the case shows no light and no charge with several known good chargers."
  },
  {
    id: "acc-wired-headphones-one-side",
    device: ["accessory"],
    category: "Sound & calls",
    title: "Wired headphones only work on one side",
    summary: "When only one side plays, the plug may not be fully inserted, the jack may be dirty, a setting may be off, or the cable may be broken inside.",
    difficulty: "easy",
    time: "15 min",
    tools: ["Second device to test with", "Can of compressed air or a soft, dry brush"],
    steps: [
      "Take your phone or tablet out of its case and push the plug firmly all the way in, because a thick case often stops the plug seating fully.",
      "Rotate the plug slowly in the jack while music plays. If sound comes and goes, the jack or plug is dirty or worn.",
      "Clean the headphone jack with a short burst of compressed air or a soft, dry brush. Wipe the metal plug with a dry cloth.",
      "Check the balance and mono audio settings on your device and centre the balance slider.",
      "If you use a USB-C or Lightning adapter, try a different adapter.",
      "Plug the headphones into a different device. If the same side is silent, the fault is in the headphones. If both sides work, the fault is in your first device.",
      "With music playing, gently bend the cable a little at a time near the plug and near the earpiece. If sound cuts in and out at one spot, the wire inside is broken there.",
      "If the headphones have a detachable cable, swap in a new cable, which is a cheap fix."
    ],
    warnings: [
      "Do not push paper clips, pins or toothpicks into the headphone jack.",
      "Do not wrap a broken spot in tape and keep using it if you see bare wire."
    ],
    stopIf: "Stop and take them to a repair shop if the break is inside a fixed cable, since replacing a plug needs soldering."
  },
  {
    id: "acc-controller-stick-drift",
    device: ["accessory"],
    category: "Accessories",
    title: "Game controller stick drift (PS5, Xbox)",
    summary: "Drift means your character or camera moves when you are not touching the stick. Updates, settings and a light clean can help, but worn sticks need replacing.",
    difficulty: "medium",
    time: "30 min",
    tools: ["Cotton swabs", "Isopropyl alcohol, 90 percent or higher", "Can of compressed air", "Paper clip or SIM tool (for the PS5 reset button only)"],
    steps: [
      "Check whether the drift happens in every game. If it is only in one game, look in that game's settings for a dead zone or sensitivity option and raise the dead zone a little.",
      "Update the console system software and the controller firmware. On Xbox, use the Xbox Accessories app to update the controller.",
      "For a PS5 DualSense, turn off the console, then press and hold the reset button in the small hole on the back of the controller, next to the Sony logo, for at least 5 seconds. Reconnect it with a USB cable and press the PS button.",
      "Turn the controller off or remove its batteries before cleaning.",
      "Push the stick to one side and blow short bursts of compressed air around its base, rotating the stick as you go.",
      "Dampen a cotton swab lightly with isopropyl alcohol so it is not dripping, and wipe around the base of the stick while rotating it in full circles.",
      "Let the controller dry for at least 10 minutes before turning it on again.",
      "Test the stick in the console's controller test screen or a game with a clear on-screen cursor.",
      "If drift comes back after cleaning, the stick sensor is probably worn. Check your warranty first, then contact Sony or Microsoft about repair or replacement.",
      "Replacing a stick on standard PS5 and Xbox controllers means desoldering and soldering it to the circuit board, so leave that to a repair shop unless you already solder. The DualSense Edge has stick modules you can swap without tools."
    ],
    warnings: [
      "Opening the controller may void the warranty, so check that before taking it apart.",
      "Do not pour or spray liquid into the controller.",
      "Hold a compressed air can upright, because tilting it can spray freezing liquid."
    ],
    stopIf: "Stop and get it repaired if drift continues after updating, resetting and cleaning, or if you see corrosion from a spill."
  },
  {
    id: "acc-joycon-drift",
    device: ["accessory"],
    category: "Accessories",
    title: "Nintendo Switch Joy-Con stick drift",
    summary: "Joy-Con sticks that move on their own can often be improved with updates and calibration. Nintendo offers repairs, and free Joy-Con stick repairs in some regions.",
    difficulty: "easy",
    time: "15 min",
    tools: ["Your Nintendo Switch or Switch 2 console"],
    steps: [
      "Remove any skins, grips or covers from the Joy-Con.",
      "Attach the Joy-Con to the console and confirm the Controllers screen in the HOME Menu shows them as attached.",
      "Update the console from System Settings, then System, then System Update.",
      "Update the controllers. On the original Switch, go to System Settings, then Controllers and Sensors, then Update Controllers.",
      "Calibrate the sticks. On the original Switch, go to System Settings, then Controllers and Sensors, then Calibrate Control Sticks. On Switch 2, go to System Settings, then Controllers and Accessories, then Calibrate Control Sticks.",
      "Push the stick fully in one direction and hold it for a few seconds, then follow the on-screen prompts to check it.",
      "If the new calibration does not take effect, put the console to sleep and wake it, or press the controller's SYNC button once and then any other button.",
      "If the problem happens in only one game, update that game and check that motion or tilt controls are turned off.",
      "If the sticks cannot be calibrated or still drift, contact Nintendo about a repair. In the UK, the EEA and Switzerland, Nintendo repairs drifting Joy-Con for free even after the warranty, unless the controller has been opened or damaged."
    ],
    warnings: [
      "Opening a Joy-Con yourself can make you lose a free repair from Nintendo.",
      "Send only the affected Joy-Con for repair, not the console."
    ],
    stopIf: "Stop and book a Nintendo repair if calibration fails or the drift returns soon after calibrating."
  },
  {
    id: "acc-charger-hot-frayed",
    device: ["tablet", "accessory"],
    category: "Power & battery",
    title: "Charger or cable gets hot or is frayed",
    summary: "Chargers get warm, but one that is too hot to hold, smells of burning, or has a frayed cable is a fire and shock risk. It should be replaced, not patched.",
    difficulty: "easy",
    time: "10 min",
    tools: ["A replacement cable or charger from the device maker or a certified brand"],
    steps: [
      "Unplug the charger from the wall socket first, then from your device.",
      "Look along the whole cable, especially near both ends, for fraying, kinks, exposed wire, melted plastic or brown marks.",
      "Check the power adapter for cracks, a loose plug or signs it was dropped or got wet.",
      "If you find any damage, stop using that cable or adapter and replace it with one from the device maker or a certified brand that meets safety standards.",
      "Look into your device's charging port for lint, which can cause a poor connection and extra heat. Remove it gently with a soft, dry brush.",
      "Charge in an open, well ventilated spot on a hard surface. Do not charge under a pillow, blanket or on your bed.",
      "Push the USB connector fully into the adapter before plugging the adapter into the wall.",
      "On a wireless charger, remove metal cases and keep coins, keys and cards off the pad.",
      "Take the old cable or charger to an electronics recycling point rather than the household bin."
    ],
    warnings: [
      "Never wrap a frayed cable in tape and keep using it.",
      "Do not use a charger that has been wet, dropped and cracked, or that sparks or smells of burning.",
      "Avoid very cheap unbranded chargers, because many do not meet safety standards.",
      "Do not touch a charger or cable with wet hands."
    ],
    stopIf: "Stop using the device and get it checked if it gets hot even with a new, genuine charger, or if its own charging port is scorched or melted."
  },
  {
    id: "acc-power-bank",
    device: ["accessory"],
    category: "Power & battery",
    title: "Power bank won't charge",
    summary: "A power bank that will not fill up or will not charge your phone usually has a cable or adapter problem. Some brands also have a simple reset.",
    difficulty: "easy",
    time: "15 min",
    tools: ["A cable and wall adapter you know work", "A second device to test charging"],
    steps: [
      "Check the power bank for swelling, cracks, heat or a burning smell. If you see any of these, stop and use the swollen battery guide instead.",
      "Charge the power bank from a wall adapter plugged into a working socket, not from a laptop.",
      "Try a different cable, a different adapter and a different socket.",
      "Make sure you are using the input port to charge the bank, since some ports only give power out.",
      "If the bank charges but will not charge your phone, try another cable and another device to see which one is the problem.",
      "Press the power or battery button, because many power banks need a press to start charging a device.",
      "Try the reset some brands use. For many Anker power banks, plug one cable into both the bank's input and output ports at the same time and hold for 3 to 5 seconds. Check your model's manual first.",
      "Charge the bank fully, use it until it is nearly empty, then charge it fully again to see if the readings settle."
    ],
    warnings: [
      "Never open, puncture, crush or heat a power bank.",
      "Do not leave a power bank charging on your bed or under soft furnishings.",
      "Do not throw a power bank in the household bin. Take it to a battery recycling point."
    ],
    stopIf: "Stop using it and recycle it if it swells, gets hot, smells, or still will not charge with known good cables and adapters."
  },
  {
    id: "acc-smartwatch-sync",
    device: ["accessory"],
    category: "Connectivity",
    title: "Smartwatch not syncing with phone",
    summary: "Watches lose their connection when Bluetooth is off, Airplane Mode is on, the companion app lacks permissions, or the devices are too far apart.",
    difficulty: "easy",
    time: "15 min",
    tools: ["Your phone with the watch's companion app"],
    steps: [
      "Keep the watch and phone close together, within a few metres, and away from walls and other electronics.",
      "On the phone, turn off Airplane Mode and make sure Bluetooth and Wi-Fi are on.",
      "On the watch, open its control panel and turn off Airplane Mode.",
      "On an Apple Watch, a red phone icon or red X in Control Center means it is disconnected. A green phone icon means it is connected.",
      "Update the companion app, such as Galaxy Wearable, Fitbit or Pixel Watch, and the phone's software.",
      "On an Android phone with a Galaxy Watch, go to Settings, then Apps, then Google Play services, then Permissions, and allow any blocked items such as Nearby devices.",
      "Turn off battery saving for the companion app, since it can stop syncing in the background.",
      "Restart both the watch and the phone, then open the companion app again.",
      "Check that your watch supports your phone. Recent Galaxy Watch models do not work with iPhones, and Apple Watch only works with iPhone.",
      "If it still will not connect, unpair the watch from the app and pair it again. Your data should sync back from the phone or cloud, but check your app's backup settings first."
    ],
    warnings: [
      "Unpairing can erase the watch, so make sure health and activity data is backed up before you do it.",
      "Do not unpair a watch that uses a mobile plan without checking whether you need to keep or remove the plan."
    ],
    stopIf: "Stop and contact the watch maker if it will not pair even after a reset and fresh pairing on a supported phone."
  },
  {
    id: "acc-bluetooth-speaker",
    device: ["accessory"],
    category: "Connectivity",
    title: "Bluetooth speaker won't pair",
    summary: "A speaker that will not pair is often still connected to another phone or holding an old pairing. Clearing pairings and a restart fix most cases.",
    difficulty: "easy",
    time: "10 min",
    tools: ["Charging cable for the speaker", "Speaker manual or the maker's support page"],
    steps: [
      "Charge the speaker for at least 15 minutes, because a low battery can stop pairing.",
      "Check that the speaker is not connected to someone else's phone or a laptop nearby. Turn Bluetooth off on those devices if needed.",
      "On your phone or tablet, turn Bluetooth off, wait a few seconds and turn it on again.",
      "If you paired this speaker before, forget it in your Bluetooth settings.",
      "Restart your phone or tablet.",
      "Turn the speaker off and on again.",
      "Press and hold the speaker's Bluetooth button until its light flashes to show pairing mode.",
      "Pair from your phone's Bluetooth settings while standing close to the speaker.",
      "If it still will not pair, factory reset the speaker using the button combination in its manual. This clears all old pairings.",
      "Update the speaker using the maker's app if it has one."
    ],
    warnings: [
      "Do not charge a speaker that has been in water until its port is fully dry, even if it is rated as waterproof.",
      "Do not open the speaker to reach the battery."
    ],
    stopIf: "Stop and contact the maker if the speaker will not turn on, will not enter pairing mode, or fails to pair after a factory reset."
  },
  {
    id: "acc-mouse-double-click",
    device: ["accessory"],
    category: "Accessories",
    title: "Mouse double-clicks on a single click",
    summary: "A mouse that double-clicks is sometimes caused by a computer setting, but usually it means the switch under the button is wearing out.",
    difficulty: "easy",
    time: "15 min",
    tools: ["Can of compressed air", "Fresh batteries if your mouse uses them"],
    steps: [
      "If it has double-clicked since day one, check the Windows folder setting. Search for single-click in the Start menu, open Specify single- or double-click to open, and choose Double-click to open an item.",
      "Check the double-click speed in your computer's mouse settings and set it to the middle.",
      "Plug the mouse or its receiver into a different USB port, ideally directly on the computer rather than a hub.",
      "Replace the batteries or charge the mouse, since low power can cause odd clicks.",
      "Try the mouse on another computer. If it still double-clicks, the mouse is at fault.",
      "Unplug or turn off the mouse and blow short bursts of compressed air around the edges of the button to clear dust.",
      "Update the mouse's software or firmware using the maker's app if it has one.",
      "If it is still under warranty, contact the maker, since worn switches are a common warranty claim."
    ],
    warnings: [
      "Opening a mouse usually voids the warranty.",
      "Do not spray liquid cleaner into the mouse buttons."
    ],
    stopIf: "Stop and take it to a repair shop or replace it if double-clicking continues on other computers, because replacing the switch needs soldering."
  },
  {
    id: "acc-external-drive",
    device: ["accessory"],
    category: "Performance & storage",
    title: "External drive not showing up",
    summary: "An external hard drive or USB stick that does not appear is often a cable, power or formatting problem rather than a dead drive.",
    difficulty: "medium",
    time: "20 min",
    tools: ["A different USB cable", "Another computer to test with"],
    steps: [
      "Listen to the drive. If it clicks, beeps or grinds, unplug it now and go to the stop advice, because powering it more can destroy data.",
      "Plug the drive directly into the computer rather than through a hub, and try a different USB port.",
      "Try a different cable, because drive cables fail often.",
      "If the drive has its own power adapter, make sure it is plugged in and switched on.",
      "Restart the computer with the drive plugged in.",
      "On Windows, right-click the Start button and open Disk Management. If the drive is listed without a letter, right-click it and choose Change Drive Letter and Paths to give it one.",
      "On a Mac, open Disk Utility from Applications, then Utilities. Choose View, then Show All Devices. If the drive is greyed out, select it and click Mount. If it mounts with errors, run First Aid.",
      "On an iPad or Android tablet, open the Files app and check the locations list. Some drives need more power than a tablet can give, so try a powered hub.",
      "Try the drive on another computer. A drive formatted for Mac may not show on Windows, and the other way round.",
      "Once you can see your files, copy anything important somewhere else straight away."
    ],
    warnings: [
      "Do not format or initialise the drive if you need the files on it, because formatting erases everything.",
      "Always eject the drive before unplugging it to avoid damaging files.",
      "Do not open the drive casing."
    ],
    stopIf: "Stop and contact a data recovery service if the drive clicks or grinds, or holds files you cannot lose and no computer can see it."
  },
  {
    id: "tab-slow-storage",
    device: ["tablet"],
    category: "Performance & storage",
    title: "Tablet running slow or storage full",
    summary: "Tablets slow down when storage is nearly full, when power saving is on, or when software is out of date. Freeing space is the biggest win.",
    difficulty: "easy",
    time: "30 min",
    tools: ["Wi-Fi connection", "Cloud storage or a computer for backups"],
    steps: [
      "Back up anything important before deleting files.",
      "On an iPad, go to Settings, then General, then iPad Storage. On a Samsung tablet, go to Settings, then Device care, then Storage. On other Android tablets, go to Settings, then Storage.",
      "Aim to keep at least 10 percent of storage free.",
      "Offload or delete apps you do not use. On an iPad, offloading removes the app but keeps its documents and data so you can reinstall it later.",
      "Move photos and videos to cloud storage or a computer, then delete them from the tablet and empty the Recently Deleted album.",
      "Delete downloaded films, music and podcast episodes you have already watched or listened to.",
      "Turn off Low Power Mode on an iPad in Settings, then Battery, or power saving on Android, if you need full speed.",
      "Install the latest software and app updates.",
      "Restart the tablet once a week.",
      "Do not keep force closing apps, because reopening them from scratch takes longer.",
      "Keep the tablet out of very hot or cold places, because temperature can slow it down."
    ],
    warnings: [
      "Check that a backup has finished before deleting photos.",
      "A factory reset erases everything, so only use it as a last resort after a full backup."
    ],
    stopIf: "Stop and get advice if the tablet is still very slow with plenty of free space and up to date software, or keeps restarting by itself."
  },
  {
    id: "tab-cracked-screen",
    device: ["tablet"],
    category: "Damage",
    title: "Cracked tablet screen",
    summary: "A cracked screen can cut you and can let dust and moisture in. Make it safe, back up your data and get a proper repair quote.",
    difficulty: "shop",
    time: "15 min",
    tools: ["Clear packing tape", "Soft cloth"],
    steps: [
      "Stop using the touch screen if glass is chipped or splintered, because small shards can cut your fingers.",
      "Lay a strip of clear packing tape over the cracked area to hold loose glass in place until it is repaired.",
      "Look at the edges of the screen. If the screen is lifting, bulging or separating from the body, the battery may be swelling, so follow the swollen battery guide right away.",
      "Back up your tablet to the cloud or a computer while the screen still works.",
      "Check whether you have a warranty, insurance, AppleCare or Samsung Care cover before paying for a repair.",
      "Get a quote from the maker or an authorised repair shop and compare it with an independent shop.",
      "Ask whether the repair uses a new screen and keeps features like the fingerprint reader and Apple Pencil support working.",
      "Keep the tablet away from water until it is fixed, because cracks let moisture in."
    ],
    warnings: [
      "Most tablet screens are glued in place and sit close to the battery, so do not try to pry the screen off yourself.",
      "Do not press on the cracked area to test it.",
      "Keep a cracked tablet away from young children."
    ],
    stopIf: "Stop using the tablet and book a repair if glass is coming loose, the screen is lifting, or the tablet gets hot."
  },
  {
    id: "dmg-swollen-battery",
    device: ["tablet", "accessory"],
    category: "Damage",
    title: "Battery is swelling or bulging",
    summary: "A swollen battery in a tablet, earbuds case, power bank or controller is a fire risk. Do not try to fix it yourself.",
    difficulty: "shop",
    time: "10 min",
    tools: ["A hard, non-flammable surface such as a tiled floor or metal tray"],
    steps: [
      "Look for warning signs: a screen lifting from the frame, a case that no longer closes, a back panel that bulges, a device that rocks on a table, or a sweet chemical smell.",
      "Unplug the device from the charger straight away and do not charge it again.",
      "Turn the device off if you can do so without pressing on the bulge.",
      "Move it to a cool spot on a hard, non-flammable surface, away from beds, paper and anything that can burn.",
      "Do not squeeze, press, bend or try to flatten it.",
      "Back up your data from the cloud or another device rather than by using the swollen device.",
      "Contact the maker or an authorised repair shop and tell them the battery is swollen. Many makers replace swollen batteries under warranty.",
      "If the device is beyond repair, take it to an electronics or battery recycling point and tell them it has a swollen battery."
    ],
    warnings: [
      "Never puncture, crush, heat or cut a swollen battery.",
      "Never put a device with a swollen battery in the household bin.",
      "If it starts smoking, hissing or burning, move away, keep other people away and call emergency services."
    ],
    stopIf: "Always stop and hand a swollen battery to a professional, because it cannot be safely fixed at home."
  }
];
