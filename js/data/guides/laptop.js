// Laptop repair guides for Device check.
// Covers Windows 11, macOS 15 and 26, and ChromeOS. Paths checked against
// Microsoft, Apple, Google and iFixit support pages in December 2026.

export default [
  {
    id: 'laptop-wont-boot',
    device: ['laptop'],
    category: 'Power & battery',
    title: "Laptop stuck on the logo or won't boot",
    summary: "If your laptop shows nothing, or freezes on the maker's logo, a few safe resets and the built-in recovery tools fix most cases without opening anything.",
    difficulty: 'easy',
    time: '30 min',
    tools: ['Charger', 'Another device to read these steps', 'Your BitLocker recovery key (Windows, if your drive is encrypted)'],
    steps: [
      'Plug in the original charger and leave the laptop charging for at least 30 minutes, because a fully flat battery can look like a dead laptop.',
      'Unplug everything else, including USB sticks, docks, SD cards and external screens, since a connected drive can confuse the startup process.',
      'Hold the power button for about 15 seconds to force a full shutdown, wait a moment, then press it once to start again.',
      'On a Chromebook, hold the Refresh key and tap Power to do a hardware reset, then let it start normally.',
      'On Windows 11, if startup fails two times in a row, the laptop should open the blue Windows Recovery Environment by itself. If it does not, force it off with the power button just as the logo appears, and repeat two or three times until it says it is preparing automatic repair.',
      'In the Windows Recovery Environment, choose Troubleshoot, then Advanced options, then Startup Repair, and let it scan and fix startup files. Have your BitLocker recovery key ready, because Windows may ask for it.',
      'If Startup Repair does not help and the problem began after an update, go back to Troubleshoot, then Advanced options, and choose Uninstall Updates to remove the latest quality update.',
      'Newer Windows 11 laptops may also offer Quick machine recovery in the same Advanced options menu, which looks online for a fix from Microsoft. Connect to Wi-Fi when asked so it can try.',
      'On a Mac with Apple silicon, turn it off, then press and hold the power button until you see Loading startup options. Click Options, then Continue, to open macOS Recovery.',
      'On an Intel Mac, press the power button and immediately hold Command and R until you see the Apple logo or a spinning globe to open macOS Recovery.',
      'In macOS Recovery, open Disk Utility, select your startup disk, and click First Aid to check and repair it. Then restart and try again.',
      'If the laptop now starts, back up your important files straight away before doing anything else, because a boot problem can be an early sign of a failing drive.'
    ],
    warnings: [
      'Do not choose Reset, Erase or Reinstall in a recovery menu until your files are backed up, because those options can delete your data.',
      'Never try to get around a BitLocker, firmware password or activation lock screen. If you do not know the password or key, ask the owner or the school IT team.',
      'If the laptop is managed by your school or job, talk to their IT team first, because some recovery options are locked.'
    ],
    stopIf: 'Stop and take it to a shop if the laptop shows no lights or signs of power on a known good charger, smells of burning, or Startup Repair and First Aid both report errors they cannot fix.'
  },

  {
    id: 'laptop-blue-screen',
    device: ['laptop'],
    category: 'Performance & storage',
    title: 'Windows laptop keeps crashing with a blue or black error screen',
    summary: 'A crash screen with a stop code usually points to a bad driver, a recent update, or failing memory or storage. Work through these checks from easiest to hardest.',
    difficulty: 'medium',
    time: '45 min',
    tools: ['Phone to photograph the error screen', 'Charger', 'External drive or cloud storage for a backup'],
    steps: [
      'When the error screen appears, take a photo of it so you have the stop code, such as a word in capital letters or a code starting with 0x. Newer versions of Windows 11 may show this on a black screen instead of a blue one.',
      'Back up your important files to an external drive or cloud storage as soon as the laptop is working, before you try any fixes.',
      'Think about what changed just before the crashes began, such as a new app, a driver, an update, or a new accessory, and undo that change first.',
      'Unplug all accessories and docks, then use the laptop for a while to see whether the crashes stop.',
      'Open Settings, then Windows Update, and install all available updates, including any optional driver updates listed under Advanced options.',
      "Visit your laptop maker's support site on another device and install their latest graphics, chipset and storage drivers and the latest BIOS or firmware update for your exact model, with the charger plugged in the whole time.",
      'If the crashes started after a Windows update, open Settings, then Windows Update, then Update history, then Uninstall updates, and remove the most recent one.',
      'Open Terminal as administrator and run sfc /scannow, wait for it to finish, then run DISM /Online /Cleanup-Image /RestoreHealth to repair damaged system files.',
      'Search the Start menu for Windows Memory Diagnostic, choose Restart now and check for problems, and read the result after the laptop restarts.',
      'Check drive health in Settings, then System, then Storage, then Advanced storage settings, then Disks and volumes, then Properties.',
      'If Windows crashes before you can sign in, open the Windows Recovery Environment, choose Troubleshoot, then Advanced options, then Startup Settings, then Restart, and press 4 to start in Safe Mode, where you can remove the problem driver or app.'
    ],
    warnings: [
      'Only download drivers from Microsoft or your laptop maker, never from driver updater websites, which often bundle unwanted software.',
      'Never switch off the laptop or unplug the charger during a BIOS or firmware update, because that can leave it unable to start.',
      'If your drive uses BitLocker encryption, find your recovery key before changing BIOS settings or running repairs.'
    ],
    stopIf: 'Stop and go to a shop if Windows Memory Diagnostic or the drive health page reports errors, or the crashes continue after a clean reinstall of Windows.'
  },

  {
    id: 'laptop-slow-startup',
    device: ['laptop'],
    category: 'Performance & storage',
    title: 'Laptop is slow to start up and sluggish',
    summary: 'Too many apps that launch at sign-in, a nearly full drive, and missing updates are the usual causes of a slow start. Trimming them is free and safe.',
    difficulty: 'easy',
    time: '20 min',
    tools: [],
    steps: [
      'Restart the laptop fully rather than only closing the lid, and see whether the problem is still there after a fresh start.',
      'On Windows 11, open Settings, then Apps, then Startup, and switch off apps you do not need running the moment you sign in. You can also see each app\'s startup impact in Task Manager on the Startup apps page.',
      'On a Mac, open System Settings, then General, then Login Items and Extensions, select apps you do not need under Open at Login, and click the minus button to remove them.',
      'On a Chromebook, open the extensions page in Chrome and remove extensions you do not use, and close tabs you no longer need, since every open tab uses memory.',
      'Check free space. On Windows, go to Settings, then System, then Storage. On a Mac, go to System Settings, then General, then Storage. Aim to keep at least 15 percent of the drive free.',
      'Uninstall apps you no longer use, and move large videos and photo libraries to an external drive or cloud storage.',
      'Install all system updates. On Windows use Settings, then Windows Update. On a Mac use System Settings, then General, then Software Update. On a Chromebook use Settings, then About ChromeOS.',
      'In Windows Task Manager, look at the Processes tab to find apps using a lot of CPU, memory or disk, and close or uninstall anything unexpected.',
      'If the laptop still has a spinning hard drive rather than an SSD, see the SSD upgrade guide, because that is the single biggest speed boost for an older laptop.'
    ],
    warnings: [
      'Do not disable startup items you do not recognise if they belong to your security software, touchpad, or audio driver. Look up the name first.',
      'Avoid cleaner and optimiser apps that promise to speed up your computer, as many are adware or scareware.'
    ],
    stopIf: 'Stop and get help if the laptop is still very slow after these steps and the drive health check shows warnings, because the drive may be failing.'
  },

  {
    id: 'laptop-failing-drive',
    device: ['laptop'],
    category: 'Performance & storage',
    title: 'Signs your laptop drive is failing, and how to check it',
    summary: 'Freezes, clicking noises, missing files or very slow file copies can mean the storage drive is wearing out. Back up first, then run the built-in checks.',
    difficulty: 'easy',
    time: '40 min',
    tools: ['External drive or cloud storage for a backup', 'Charger'],
    steps: [
      'Watch for warning signs, such as files that will not open, frequent freezes, very slow copying, clicking or grinding sounds from an older hard drive, or a Windows message about a critical warning for a storage device.',
      'Back up your important files right now, before running any checks, because checks put extra work on a weak drive.',
      'On Windows 11, open Settings, then System, then Storage, then Advanced storage settings, then Disks and volumes, and choose Properties for your drive. Look at estimated remaining life, available spare and temperature.',
      'Still on Windows, open File Explorer, right-click your C drive, choose Properties, then the Tools tab, and click Check to scan for file system errors.',
      'For a deeper Windows check, open Terminal as administrator and run chkdsk C: /scan. If it reports problems, you can schedule a repair with chkdsk C: /f, which runs at the next restart.',
      "Many laptop makers include a diagnostics tool, such as the one in the maker's support app or the built-in hardware test in the startup menu. Run its storage or SMART test for a second opinion.",
      'On a Mac, open Disk Utility, select your startup disk in the sidebar, and click First Aid, then Run. If it finds errors it cannot fix, run it again from macOS Recovery.',
      'On a Mac, you can also run Apple Diagnostics. On Apple silicon, hold the power button until startup options appear, then press Command and D. On an Intel Mac, hold D while it starts.',
      'On a Chromebook, open the Diagnostics app from the launcher, or from Settings, then About ChromeOS, and run the available system tests.',
      'Write down any warnings, error codes or reference codes, since a shop or the maker will ask for them.'
    ],
    warnings: [
      'If a hard drive is clicking or grinding, stop using it and back up only your most important files first, because every hour of use can make recovery harder.',
      'Do not run repeated repair scans on a drive that is clearly dying. Copy your data off first.',
      'Never open a hard drive case. The inside must stay dust free, and opening it ruins the drive.'
    ],
    stopIf: 'Stop and go to a shop or data recovery service if the drive is clicking, is not detected at all, or holds files you cannot replace and you could not back them up.'
  },

  {
    id: 'laptop-ssd-upgrade',
    device: ['laptop'],
    category: 'Upgrades',
    title: 'Upgrade your laptop to an SSD or a bigger SSD',
    summary: 'Swapping an old hard drive or small SSD for a new SSD can make an older laptop feel new. You need the right drive type, a backup, and a clone or a fresh install.',
    difficulty: 'medium',
    time: '1.5 hours',
    tools: ['Correct replacement SSD for your model', 'Small Phillips or Torx screwdriver set', 'Plastic opening tool or old card', 'Anti-static wrist strap', 'USB enclosure or adapter for cloning', 'External drive or cloud storage for a backup'],
    steps: [
      "Check that your laptop's storage can be replaced. Search your exact model number with the words service manual or look it up on iFixit. Apple silicon MacBooks and many thin laptops have storage soldered to the board and cannot be upgraded at home.",
      'Find out which drive type your laptop takes, for example a 2.5 inch SATA drive, or an M.2 drive in 2230, 2242 or 2280 length, and whether the M.2 slot supports NVMe or SATA.',
      'Make a full backup of your files to an external drive or cloud storage before you start.',
      'On Windows, if BitLocker or device encryption is on, find and write down your recovery key from your Microsoft account before you change any hardware.',
      "Choose how to move your system. Either clone the old drive to the new one using a cloning tool from the new SSD's maker, with the new SSD in a USB enclosure, or plan a fresh install of Windows or your system from a USB installer.",
      'Shut the laptop down fully, not sleep, and unplug the charger and all accessories.',
      'Work on a clear table, touch a bare metal object or wear an anti-static wrist strap, and keep screws in order on a sheet of paper.',
      'Remove the bottom cover screws, noting any different lengths, and gently release the cover with a plastic tool, never a metal one.',
      'Disconnect the battery connector from the board before touching anything else, by pulling it straight out by the plug, not the wires.',
      'Remove the screw that holds the old drive, slide it out, and fit the new drive at the same angle, then secure it with the same screw. Move any heat spreader or bracket to the new drive.',
      'Reconnect the battery, refit the cover, and start the laptop. If you cloned, it should start normally. If you are doing a fresh install, start from your USB installer.',
      'After it starts, check that the full size of the new drive shows in Settings or Disk Management, and keep the old drive safe until you are sure all your files are there.'
    ],
    warnings: [
      'Always remove power and disconnect the battery inside before touching any part.',
      'Static electricity can damage parts without any visible spark, so ground yourself first.',
      'Opening the laptop can affect the warranty on some models. Check before you start.',
      'If your laptop is managed by your school or employer, do not swap drives without their permission.'
    ],
    stopIf: 'Stop and go to a shop if the storage is soldered, a screw will not turn without stripping, the battery looks swollen, or the laptop does not see the new drive after one careful re-seat.'
  },

  {
    id: 'laptop-add-ram',
    device: ['laptop'],
    category: 'Upgrades',
    title: 'Add more RAM to your laptop',
    summary: 'More memory helps when you keep many tabs and apps open. First check whether your RAM is soldered, because many modern laptops cannot be upgraded.',
    difficulty: 'medium',
    time: '45 min',
    tools: ['Correct memory module for your model', 'Small Phillips or Torx screwdriver set', 'Plastic opening tool', 'Anti-static wrist strap'],
    steps: [
      'Check how much memory you have and whether there is a free slot. On Windows, open Task Manager, go to Performance, then Memory, and read Slots used. If it shows no slots, the memory is soldered.',
      'On a Mac with Apple silicon, the memory is part of the chip and cannot be upgraded. Most Chromebooks also have soldered memory.',
      "Look up your exact model in the maker's service manual, spec sheet or on iFixit to confirm the memory type, such as DDR4 or DDR5 SO-DIMM, the speed, and the largest amount supported.",
      'Back up your files, then shut the laptop down fully and unplug the charger and all accessories.',
      'Ground yourself by touching bare metal or wearing an anti-static wrist strap, and work on a clear, non-carpeted surface.',
      'Remove the bottom cover screws, keeping them in order, and release the cover gently with a plastic tool.',
      'Disconnect the battery connector from the board before touching the memory.',
      'If replacing a module, spread the two metal clips at the sides of the slot outward so the old stick pops up at an angle, then slide it out.',
      'Hold the new module by its edges, line up the notch with the slot, push it in firmly at about a 30 degree angle, then press it down until the clips click into place.',
      'Reconnect the battery, refit the cover, and start the laptop. The first start may take longer while it checks the new memory.',
      'Confirm the new total in Task Manager on Windows or in your system information page.'
    ],
    warnings: [
      'Never touch the gold contacts on the memory stick.',
      'Do not force a module into the slot. If it does not go in, check that the notch lines up and that you have the right type.',
      'Opening the laptop may affect the warranty on some models.'
    ],
    stopIf: 'Stop and go to a shop if the memory is soldered, the laptop will not start after a careful re-seat, or you see beeps or a blinking light pattern that the maker lists as a memory error.'
  },

  {
    id: 'laptop-loose-hinge',
    device: ['laptop'],
    category: 'Damage',
    title: 'Laptop hinge is loose, stiff or broken',
    summary: 'A floppy screen usually means loose hinge screws, which you can sometimes tighten. A cracking case near the hinge needs quick action before it gets worse.',
    difficulty: 'medium',
    time: '45 min',
    tools: ['Small Phillips or Torx screwdriver set', 'Plastic opening tool', 'Anti-static wrist strap', 'Torch or phone light'],
    steps: [
      'Look closely at both hinges with a light. Note whether the screen just wobbles, whether you hear creaking, or whether the plastic around a hinge is cracked or lifting.',
      'Until it is fixed, open and close the lid from the middle of the front edge with both hands, never from one corner.',
      'Back up your files, because a broken hinge can pinch or cut the screen cable.',
      'Shut the laptop down fully and unplug the charger and all accessories.',
      "Check the service manual or an iFixit guide for your model to see how the hinges are reached. On many laptops they are under the bottom cover, and on some they sit behind a plastic strip near the screen.",
      'Ground yourself, remove the bottom cover with a plastic tool, and disconnect the battery connector from the board.',
      'Find the hinge screws and tighten any that are loose with gentle, even pressure. Do not overtighten, because the screw posts are often thin plastic or brass inserts that can strip or snap.',
      'If a screw spins without tightening, the insert has come loose. Stop at this point, since this needs a repair kit, epoxy work or a replacement part.',
      'Reconnect the battery, refit the cover, and test the lid at different angles. It should hold its position without drooping.',
      'If one hinge is bent or snapped, order the correct replacement part for your exact model number and follow a model-specific guide, or take it to a shop.'
    ],
    warnings: [
      'Always remove power and disconnect the battery before opening the laptop.',
      'Never keep using a laptop with a hinge that is pulling the case apart, because it can break the screen cable or the display itself.',
      'Do not use superglue near the screen or the hinge mechanism, as it can seize the hinge or drip onto the display.'
    ],
    stopIf: 'Stop and go to a shop if the case is cracked around the hinge mounts, the screen flickers when you move the lid, or the hinge is built into the screen assembly as on most MacBooks.'
  },

  {
    id: 'laptop-usbc-charging',
    device: ['laptop'],
    category: 'Power & battery',
    title: 'USB-C port not charging or not working',
    summary: 'Most USB-C charging problems come from the cable, the charger, or lint in the port, not the laptop. Check those first before thinking about a repair.',
    difficulty: 'easy',
    time: '20 min',
    tools: ['Torch or phone light', 'Wooden toothpick or plastic tool', 'A second USB-C cable and charger to test with'],
    steps: [
      'Try a different wall socket, and make sure the charger is plugged in firmly at both ends.',
      'Check that the charger is powerful enough. Look for the watts on the charger, and compare it to the wattage of the original charger, since a phone charger may be too weak to charge a laptop. Windows and macOS may show a slow charger message.',
      'Try a different USB-C cable. Many cheap cables only carry data or low power and will not charge a laptop.',
      'Try every USB-C port on the laptop. Some laptops only charge from certain ports, which are often marked with a power or battery symbol.',
      'Shine a light into the port. If you see lint or dust, shut the laptop down and gently lift it out with a wooden toothpick or plastic tool, never a metal pin.',
      'On a Chromebook, hold the Refresh key and tap Power for a hardware reset, which can clear charging faults.',
      'On a Mac with Apple silicon, shut it down fully, wait 30 seconds, and start it again, which resets the power controller. On an Intel Mac, search Apple support for how to reset the SMC for your exact model.',
      "On Windows, install the latest BIOS, chipset and USB-C or Thunderbolt firmware from your laptop maker's support page, with a working charger connected.",
      'If a port works for charging but not for data or screens, check whether that port supports data and display output in your model specs, since not every USB-C port does.',
      'If the battery is very old or the laptop only works while plugged in, see the battery health guide.'
    ],
    warnings: [
      'Never use metal objects, compressed air nozzles or liquids inside the port.',
      'Stop using a charger or cable that is frayed, very hot, or smells of burning.',
      'Only use chargers from your laptop maker or well-known brands with proper safety markings.'
    ],
    stopIf: 'Stop and go to a shop if the port is loose, wobbly, bent, scorched, or the laptop will not charge with a known good charger and cable on any port.'
  },

  {
    id: 'laptop-wifi-drops',
    device: ['laptop'],
    category: 'Connectivity',
    title: 'Laptop Wi-Fi keeps dropping or will not connect',
    summary: 'Wi-Fi problems usually come from the router, a saved network that has gone stale, power saving, or an outdated driver. Test each one in turn.',
    difficulty: 'easy',
    time: '25 min',
    tools: ['Phone to test the same Wi-Fi'],
    steps: [
      'Check whether other devices on the same Wi-Fi also drop. If they do, the problem is likely the router or the internet service, not your laptop.',
      'Turn Wi-Fi off and on again, then restart the laptop and the router if you are allowed to.',
      'Move closer to the router, and if your network offers both 2.4 GHz and 5 GHz, try the other band, since 2.4 GHz reaches further and 5 GHz is faster nearby.',
      'Forget the network and join it again. On Windows, open Settings, then Network and internet, then Wi-Fi, then Manage known networks. On a Mac, open System Settings, then Wi-Fi, click the details button next to the network, then Forget This Network. On a Chromebook, open Settings, then Network, select the network, then Forget.',
      'Turn off any VPN or proxy apps for a moment to see whether they cause the drops.',
      'Install all system updates, and on Windows also check Settings, then Windows Update, then Advanced options, then Optional updates for a newer network driver.',
      "On Windows, download the latest Wi-Fi driver for your exact model from your laptop maker's support page if the problem continues.",
      'On Windows, open Device Manager, expand Network adapters, open your Wi-Fi adapter, and on the Power Management tab untick the option that lets the computer turn off the device to save power.',
      'As a last software step on Windows, use Settings, then Network and internet, then Advanced network settings, then Network reset. This removes saved networks and VPN settings, so note your Wi-Fi passwords first.',
      'On campus Wi-Fi, check your school IT page for the right security certificate and settings, since enterprise networks often need special setup.'
    ],
    warnings: [
      'Do not install Wi-Fi drivers from random download sites.',
      'Do not change router settings on a network you do not own or manage.'
    ],
    stopIf: 'Stop and go to a shop if Wi-Fi does not appear at all, the Wi-Fi adapter is missing from Device Manager, or a USB Wi-Fi adapter works but the built-in one never does.'
  },

  {
    id: 'laptop-display-flicker',
    device: ['laptop'],
    category: 'Screen & touch',
    title: 'Screen flickers or external monitor is not detected',
    summary: 'Flicker and missing external screens are often caused by refresh rate settings, graphics drivers or the cable. A flicker that changes when you move the lid points to hardware.',
    difficulty: 'easy',
    time: '25 min',
    tools: ['A second display cable or adapter to test with'],
    steps: [
      'Restart the laptop to clear any graphics glitch.',
      'Slowly open and close the lid. If the flicker changes with the lid angle, the screen cable or hinge is likely damaged, which is a hardware repair.',
      'On Windows, press the Windows key with Control, Shift and B together. The screen goes black briefly while the graphics driver restarts.',
      'On Windows, open Settings, then System, then Display, then Advanced display, and try a different refresh rate. On a Mac, open System Settings, then Displays, and check the refresh rate there.',
      'Turn off adaptive brightness or dynamic refresh rate options for a test, since they can cause visible flicker on some panels.',
      "Update your graphics driver through Windows Update or your laptop maker's support page, and install all macOS or ChromeOS updates.",
      'For an external monitor, check that the monitor is on and set to the right input, then try a different cable, adapter and port. Not every USB-C port supports video, so check your model specs.',
      'On Windows, press the Windows key and P together and choose Extend or Duplicate, then go to Settings, then System, then Display, then Multiple displays, and click Detect.',
      'On a Mac, open System Settings, then Displays. Some Macs only support a limited number of external screens, so check the specs for your model.',
      'On a Chromebook, open Settings, then Device, then Displays, and check that the external screen is listed and arranged correctly.',
      'If the external monitor works but the laptop screen still flickers, or the reverse, the problem is with that one screen or its cable.'
    ],
    warnings: [
      'Do not press hard on the screen or twist the lid to test for a loose cable.',
      'If the screen has a crack, bulge or spreading dark patch, stop using pressure on it, as it can get worse.'
    ],
    stopIf: 'Stop and go to a shop if flicker changes with the lid angle, lines or colour bands stay on screen during startup, or the built-in screen is black while an external monitor works.'
  },

  {
    id: 'laptop-trackpad-erratic',
    device: ['laptop'],
    category: 'Keyboard & trackpad',
    title: 'Trackpad is jumpy, not clicking or not working',
    summary: 'A jumpy or dead trackpad is usually a setting, a driver or dirt. A trackpad that suddenly stops clicking or lifts up can be a swollen battery underneath, which is a safety issue.',
    difficulty: 'easy',
    time: '15 min',
    tools: ['Soft lint-free cloth', 'External mouse for testing'],
    steps: [
      'Check whether the trackpad surface is raised, the case bulges, or the trackpad no longer clicks. If so, shut the laptop down, unplug it, and read the warning below before doing anything else.',
      'Clean the trackpad with a soft, dry, lint-free cloth, and dry your fingers, since moisture and grease cause jumpy movement.',
      'Check for a trackpad on or off key, often one of the function keys with a trackpad symbol, and press it once.',
      'On Windows, open Settings, then Bluetooth and devices, then Touchpad, make sure it is on, and adjust the sensitivity and tap settings.',
      'On a Mac, open System Settings, then Trackpad, and check tracking speed and click settings. Also check that Accessibility settings have not turned off the trackpad when a mouse is connected.',
      'On a Chromebook, open Settings, then Device, then Mouse and touchpad, and check the touchpad settings.',
      'Unplug any external mouse to see whether the trackpad comes back, and keep the charger plugged in for a test, since a poorly grounded charger can make some trackpads erratic.',
      "On Windows, install the latest touchpad driver from your laptop maker's support page, or in Device Manager, under Human Interface Devices or Mice, uninstall the touchpad device and restart so it reinstalls.",
      'Install all system updates and restart.'
    ],
    warnings: [
      'A swollen battery can push the trackpad up from below. Do not press on it, charge it, or try to flatten it. Keep the laptop on a hard, non-flammable surface away from anything that can burn, and take it to a shop.',
      'Never spray cleaner directly onto the trackpad.'
    ],
    stopIf: 'Stop and go to a shop if the trackpad is lifting, the case is bulging, or the trackpad does not work in any system and on any setting.'
  },

  {
    id: 'laptop-keyboard-spill',
    device: ['laptop'],
    category: 'Damage',
    title: 'You spilled a drink on your laptop keyboard',
    summary: 'Act fast: switch it off and remove power right away. Fast first aid gives the best chance, but sugary or salty drinks usually need a professional clean.',
    difficulty: 'easy',
    time: '15 min, then 48 hours of drying',
    tools: ['Dry towels or paper towels', 'Lint-free cloth'],
    steps: [
      'If you are standing in liquid or your hands are wet, move to a dry spot first so you are safe from electric shock.',
      'Unplug the charger immediately, then hold the power button until the laptop switches off. Do not wait to save your work.',
      'Unplug all accessories, such as USB drives, mice and cables.',
      'Open the lid as wide as it goes and turn the laptop upside down in a tent shape, keyboard facing down, so liquid drains out away from the inside.',
      'Gently blot, do not rub, visible liquid off the keyboard, case and screen with dry towels.',
      'If your laptop has a battery you can remove from the outside without tools, take it out now.',
      'Leave the laptop upside down and switched off in a dry, room temperature place for at least 48 hours.',
      'Write down what was spilled and roughly how much. Plain water is the best case. Coffee with sugar, tea with milk, juice, soda and beer leave sticky residue that causes corrosion later.',
      'For anything other than a small splash of plain water, book a professional clean, which opens the laptop and cleans the board, even if it seems to work. Corrosion can kill a laptop weeks later.',
      'When you do try it again, plug it in and start it once. If it works, back up your files right away.'
    ],
    warnings: [
      'Do not switch the laptop on to check whether it works. Running power through wet parts is what causes most damage.',
      'Do not use a hair dryer on hot, an oven, or a heater. Heat can damage parts and the battery.',
      'Do not put the laptop in rice. It does not remove the residue that causes corrosion and can leave dust in the ports.',
      'If the laptop gets hot, smells of burning, or the battery swells, move it away from anything that can burn and do not charge it.'
    ],
    stopIf: 'Stop and go to a shop if anything other than a small amount of plain water was spilled, liquid got inside the case, or the laptop behaves oddly after drying.'
  },

  {
    id: 'laptop-fan-noise-dust',
    device: ['laptop'],
    category: 'Performance & storage',
    title: 'Laptop fan is loud or the laptop runs hot',
    summary: 'A loud fan often means dust is blocking airflow or an app is working the processor hard. Clearing the vents usually brings temperatures and noise down.',
    difficulty: 'easy',
    time: '30 min',
    tools: ['Can of compressed air or a hand air blower', 'Soft brush', 'Small Phillips or Torx screwdriver set (optional)', 'Anti-static wrist strap (if opening)'],
    steps: [
      'Check what is making the laptop work hard. On Windows, open Task Manager and sort by CPU. On a Mac, open Activity Monitor and sort by percent CPU. On a Chromebook, press Search and Escape to open Task Manager.',
      'Close or uninstall apps or browser tabs that use a lot of CPU when they should be idle.',
      'Use the laptop on a hard, flat surface such as a desk, not a bed, pillow or lap, which can block the air intakes on the bottom.',
      'Shut the laptop down fully and unplug the charger.',
      'Clean the vents from the outside with short bursts of compressed air, holding the can upright. Blow from the exhaust side so dust comes out the way it came in.',
      'If you open the bottom cover for a deeper clean, ground yourself, disconnect the battery connector first, and follow a guide for your model.',
      'Hold the fan blades still with a finger or a plastic tool while you blow air at them, so the fan does not spin too fast and get damaged.',
      'Brush dust off the fan blades and the metal fins of the heatsink with a soft brush, then refit everything in reverse order.',
      'Install system updates and BIOS updates from your laptop maker, since they often improve fan control.',
      'If the laptop still runs very hot under light use after cleaning, see the thermal paste guide or ask a shop.'
    ],
    warnings: [
      'Never use a vacuum cleaner on the inside of a laptop, because it can create static that damages parts.',
      'Do not tip the compressed air can upside down, as it can spray cold liquid.',
      'Do not block vents with stickers or cases.',
      'Opening the laptop may affect the warranty on some models.'
    ],
    stopIf: 'Stop and go to a shop if the fan grinds, rattles or does not spin at all, or the laptop shuts down by itself from heat after cleaning.'
  },

  {
    id: 'laptop-thermal-paste',
    device: ['laptop'],
    category: 'Performance & storage',
    title: 'Replace the thermal paste on an older laptop',
    summary: 'Old, dried thermal paste can make a laptop overheat and slow down. Replacing it can help an older Windows laptop, but it is a delicate job.',
    difficulty: 'medium',
    time: '1.5 hours',
    tools: ['Thermal paste made for computers', 'Isopropyl alcohol, 90 percent or stronger', 'Lint-free cloths or coffee filters', 'Small Phillips or Torx screwdriver set', 'Plastic opening tool', 'Anti-static wrist strap', 'Small containers for screws'],
    steps: [
      'Only try this on a laptop that is out of warranty, more than a few years old, and still runs hot after you have cleaned the dust out.',
      "Find a step by step guide for your exact model from the maker's service manual or iFixit, and read it all the way through first.",
      'Back up your files.',
      'Shut the laptop down fully, unplug the charger and all accessories, and ground yourself with an anti-static wrist strap.',
      'Remove the bottom cover and disconnect the battery connector from the board before anything else.',
      'Unplug the fan cable, then undo the heatsink screws in the reverse order of the numbers printed next to them, loosening each a little at a time.',
      'Lift the heatsink straight up. If it feels stuck, twist it very gently side to side instead of prying it up.',
      'Wipe off the old paste from the chip and the heatsink with isopropyl alcohol on a lint-free cloth until both surfaces are clean and shiny, and let them dry.',
      'Put a small dot of new paste, about the size of a grain of rice or a pea depending on the chip size, in the centre of each chip.',
      'Lower the heatsink straight down, then tighten the screws in the numbered order, a little at a time, so pressure stays even. Do not overtighten.',
      'Reconnect the fan cable and the battery, refit the cover, and start the laptop. Check temperatures and make sure the fan spins.'
    ],
    warnings: [
      'Do not try this on Apple silicon MacBooks or fanless laptops. Their designs rarely benefit and are easy to damage.',
      'Some laptops use thermal pads or liquid metal instead of paste. Never spread regular paste onto pads, and never handle liquid metal, which can short out the board.',
      'Do not let paste or alcohol drip onto the board or other parts.',
      'Opening the laptop will often void any remaining warranty.'
    ],
    stopIf: 'Stop and go to a shop if a heatsink screw strips, you see liquid metal or pads instead of paste, or the laptop overheats or will not start after the job.'
  },

  {
    id: 'laptop-battery',
    device: ['laptop'],
    category: 'Power & battery',
    title: 'Check battery health, or replace a screw-in battery',
    summary: 'All batteries lose capacity with age. Check battery health first, and if it is worn and held in by screws, you can often replace it yourself in under an hour.',
    difficulty: 'medium',
    time: '15 min to check, 45 min to replace',
    tools: ['Charger', 'Correct replacement battery for your model (if replacing)', 'Small Phillips or Torx screwdriver set', 'Plastic opening tool', 'Anti-static wrist strap'],
    steps: [
      'On Windows, open Terminal and run powercfg /batteryreport. It saves a report file in your user folder. Open it and compare Design capacity with Full charge capacity. Under about 80 percent means the battery is well worn.',
      'On a Mac, open System Settings, then Battery, and look at Battery Health. Normal is fine. Service Recommended means it holds noticeably less charge. Click the info button next to it for more detail.',
      'On a Chromebook, open the Diagnostics app from the launcher or from Settings, then About ChromeOS, and look at the battery health and cycle count.',
      'You do not need to calibrate modern batteries by draining them to zero, and doing it often adds wear. If the percentage seems wrong, one full charge followed by normal use is enough.',
      "Turn on battery care features. Many Windows laptops have a charge limit setting in the maker's app, Macs have Optimised Battery Charging in Battery settings, and many Chromebooks have adaptive charging in Power settings.",
      'Keep the laptop away from heat, such as a sunny car or a soft bed, since heat wears batteries fastest.',
      'If the battery is worn and the laptop is still under warranty, contact the maker first, as a replacement may be covered.',
      "To replace it yourself, find the battery part number on the old battery label or in the maker's service manual, and buy the matching battery from the maker or a trusted parts seller.",
      'Check a guide for your exact model on iFixit or in the service manual to confirm the battery is held by screws, not glue. If it is glued, take it to a shop.',
      'Back up your files, and let the battery run down below 25 percent, because a less charged battery is safer to handle if it gets damaged.',
      'Shut the laptop down fully, unplug the charger and all accessories, and ground yourself with an anti-static wrist strap or by touching bare metal.',
      'Remove the bottom cover with the right screwdriver and a plastic tool, keeping screws in order.',
      'Disconnect the battery connector from the board first, pulling it straight out by the plug, or lifting the latch if it has one, never by the wires.',
      'Remove the battery screws and lift the battery out gently without bending it, then fit the new battery, replace the screws, and connect its plug firmly and straight.',
      'Refit the cover, connect the charger, and let the laptop charge fully before regular use.',
      'Take the old battery to a battery recycling point or e-waste drop-off. Do not put it in household rubbish or recycling bins, as it can start fires.'
    ],
    warnings: [
      'If the case, trackpad or keyboard is lifting or bulging, the battery may be swollen. Stop using and charging it, do not try to remove it yourself, and keep it on a hard, non-flammable surface away from anything that can burn.',
      'Never puncture, bend, crush, cut or heat a battery, and never use a metal tool to pry it.',
      'If a battery starts to smoke, hiss or get very hot, move away from it and call for help.',
      'Cheap unbranded batteries can be unsafe. Buy from the maker or a trusted parts seller.'
    ],
    stopIf: 'Stop and go to a shop if the battery is swollen, glued in, damaged, gets very hot, or you need to remove the motherboard to reach it.'
  },

  {
    id: 'laptop-webcam',
    device: ['laptop'],
    category: 'Camera',
    title: 'Laptop webcam not working',
    summary: 'A dead webcam is often a privacy shutter, a keyboard shortcut, a privacy setting, or another app using the camera. These are quick to check.',
    difficulty: 'easy',
    time: '15 min',
    tools: [],
    steps: [
      'Look for a physical privacy shutter or slider next to the camera and slide it open.',
      'Check for a camera on or off key, often one of the function keys with a camera symbol, and press it once.',
      'Close other apps that may be using the camera, such as video call apps, since only one app can use it at a time on some laptops.',
      'On Windows, open Settings, then Privacy and security, then Camera, and turn on Camera access and Let apps access your camera, then make sure your app is allowed in the list.',
      'On a Mac, open System Settings, then Privacy and Security, then Camera, and turn it on for the app you are using.',
      'On a Chromebook, open Settings, then Security and privacy, then Privacy controls, and check that Camera access is on.',
      'Test the camera with the built-in Camera app. If it works there, the problem is the settings inside your video call app, so check which camera it has selected.',
      'On Windows, open Device Manager, expand Cameras, right-click your camera, choose Uninstall device, then restart so it reinstalls. Also check Windows Update for camera driver updates.',
      'Install all system updates and restart.'
    ],
    warnings: [
      'Only download camera drivers from Microsoft or your laptop maker.',
      'If your camera light turns on when you are not using it, run a security scan, as described in the malware guide.'
    ],
    stopIf: 'Stop and go to a shop if the camera does not appear in Device Manager or any app after updates, or the screen was recently repaired, since the camera cable may be disconnected.'
  },

  {
    id: 'laptop-no-sound',
    device: ['laptop'],
    category: 'Sound & calls',
    title: 'No sound on your laptop after an update',
    summary: 'Sound that disappears after an update usually means the wrong output is selected or the audio driver changed. You can often roll back or reinstall the driver.',
    difficulty: 'easy',
    time: '20 min',
    tools: ['Headphones for testing'],
    steps: [
      'Check that volume is up and not muted, using the keyboard keys and the volume control in the taskbar or menu bar.',
      'Unplug headphones and disconnect Bluetooth audio devices, since sound may be going to them.',
      'On Windows, open Settings, then System, then Sound, and under Output choose your laptop speakers. On a Mac, open System Settings, then Sound, and pick the right output. On a Chromebook, click the time, then the arrow next to the volume, and choose the right output.',
      'Restart the laptop, which reloads the audio driver.',
      'On Windows, right-click the volume icon and choose Troubleshoot sound problems, or open the Get Help app and search for audio troubleshooting.',
      'On Windows, open Device Manager, expand Sound, video and game controllers, open your audio device, go to the Driver tab, and choose Roll Back Driver if it is available. Restart afterwards.',
      'If rolling back is not available, choose Uninstall device, restart, and let Windows reinstall the driver.',
      "Download the latest audio driver for your exact model from your laptop maker's support page and install it.",
      'If sound stopped right after a Windows update, you can remove that update from Settings, then Windows Update, then Update history, then Uninstall updates.',
      'Test with headphones. If headphones work but speakers do not, the speakers or their cable may be faulty.'
    ],
    warnings: [
      'Do not download audio drivers from random sites.',
      'Turn the volume down before testing headphones so a sudden loud sound does not hurt your ears.'
    ],
    stopIf: 'Stop and go to a shop if headphones work but the speakers stay silent or crackle after all driver fixes, or no audio device shows up at all.'
  },

  {
    id: 'laptop-malware-cleanup',
    device: ['laptop'],
    category: 'Security',
    title: 'Clean up malware, pop-ups and unwanted apps',
    summary: 'Pop-ups, a changed home page, or strange apps can mean adware or malware. Built-in security tools and a few careful clean-up steps handle most cases.',
    difficulty: 'medium',
    time: '1 hour',
    tools: ['A second, clean device to change passwords', 'External drive for a backup'],
    steps: [
      'Disconnect from the internet if you think something is actively stealing data or locking files.',
      'Back up your documents and photos to an external drive. Do not back up programs or installers, which could carry the malware.',
      'On Windows, open Windows Security, then Virus and threat protection, then Scan options, and run a Full scan. Remove anything it finds.',
      'On Windows, then run the deeper offline scan: in the same Scan options, choose Microsoft Defender Antivirus (offline scan) and click Scan now. The laptop restarts and scans for about 15 minutes.',
      'Uninstall programs you do not recognise or did not mean to install. On Windows, use Settings, then Apps, then Installed apps. On a Mac, drag unknown apps from Applications to the Bin.',
      'On a Mac, check System Settings, then General, then Login Items and Extensions, and remove anything unfamiliar. Also check System Settings, then General, then Device Management, and remove any profile you did not add yourself, unless it belongs to your school or job.',
      'Remove browser extensions you do not use, and reset your browser settings to default if pop-ups or a strange home page continue.',
      'On a Chromebook, remove unknown extensions and apps. If problems remain, back up and powerwash it, as in the Chromebook powerwash guide.',
      'Install all system and browser updates.',
      'From a separate, clean device, change the passwords for your email, school account, bank and social media, starting with email, and turn on two-step verification.',
      'If the problems keep coming back after cleaning, reinstall the system cleanly, as in the reinstall guide.'
    ],
    warnings: [
      'Never pay a ransom, and never call a phone number shown in a pop-up that says your computer is infected. Those are scams.',
      'Only install security software from well-known companies, and never from a pop-up.',
      'Do not remove a management profile or security app that belongs to your school or employer. Contact their IT team instead.'
    ],
    stopIf: 'Stop and get help from a shop or your school IT team if files have been encrypted, scans keep finding the same threat, or you think your bank or school account was accessed.'
  },

  {
    id: 'laptop-reinstall-os',
    device: ['laptop'],
    category: 'Performance & storage',
    title: 'Reinstall Windows, macOS or ChromeOS cleanly',
    summary: 'A clean reinstall clears deep software problems and makes an old laptop feel fresh. Always back up first, since some options erase everything.',
    difficulty: 'medium',
    time: '2 hours',
    tools: ['External drive or cloud storage for a backup', 'Charger', 'Wi-Fi connection', 'Your account passwords and BitLocker recovery key (Windows)'],
    steps: [
      'Back up everything you want to keep to an external drive or cloud storage, and check that you can open the backed-up files.',
      'Make sure you know the passwords for your Microsoft, Apple or Google account, since you will need them to set up again.',
      'Plug in the charger and keep it plugged in for the whole process.',
      'On Windows, try the gentlest fix first. Open Settings, then System, then Recovery, and under Fix problems using Windows Update choose Reinstall now. This reinstalls Windows and keeps your apps, files and settings.',
      'For a full reset on Windows, open Settings, then System, then Recovery, and choose Reset PC. Pick Keep my files or Remove everything, then choose Cloud download for a fresh copy or Local reinstall.',
      'On a Mac with macOS 15 or 26, to erase everything and start fresh, open System Settings, then General, then Transfer or Reset, then Erase All Content and Settings, and follow the steps.',
      'To reinstall macOS without erasing your files, start up in macOS Recovery and choose Reinstall macOS, then follow the prompts.',
      'On a Chromebook, a powerwash is the clean reinstall. See the Chromebook powerwash guide.',
      'After setup, install all updates, then restore your files from your backup and reinstall only the apps you need.'
    ],
    warnings: [
      'Remove everything and Erase All Content and Settings permanently delete your files. Back up first.',
      'Do not reset a laptop managed by your school or employer without asking their IT team.',
      'Never try to get around an activation lock or account lock. Sign out of your own accounts before you sell or give away a laptop.'
    ],
    stopIf: 'Stop and go to a shop if the reinstall fails partway twice, the drive shows errors, or the laptop asks for a key or password you do not have.'
  },

  {
    id: 'chromebook-powerwash',
    device: ['laptop'],
    category: 'Performance & storage',
    title: 'Powerwash (factory reset) a Chromebook',
    summary: 'A powerwash erases everything stored on the Chromebook and sets it back to new, which fixes most stubborn software problems. Your Google Drive files are not deleted.',
    difficulty: 'easy',
    time: '20 min',
    tools: ['Charger', 'Wi-Fi connection', 'Your Google Account password'],
    steps: [
      'Check whether the Chromebook belongs to your school or job. Managed Chromebooks cannot be powerwashed this way, so ask their IT team instead.',
      'Back up files in your Downloads folder and any Linux files to Google Drive or an external drive, because the powerwash erases them.',
      'Make sure Chrome sync is on so your bookmarks and settings come back after the reset.',
      'Plug in the charger.',
      'Open Settings, then System preferences, then Reset settings, and choose Reset next to Powerwash. Or sign out, then press Control, Alt, Shift and R together on the sign-in screen and choose Restart.',
      'When the Powerwash box appears, choose Powerwash, then Continue.',
      'Follow the setup steps and sign in with your Google Account. The first account you sign in with becomes the owner account.',
      'Check whether the original problem is gone before reinstalling apps and extensions one at a time.',
      'If the Chromebook says ChromeOS is missing or damaged, you will need a recovery USB made with the Chromebook Recovery Utility on another computer.'
    ],
    warnings: [
      'A powerwash deletes all files saved on the Chromebook itself, including the Downloads folder.',
      'Do not try to remove school or work management from a Chromebook. Only the organisation can release it.'
    ],
    stopIf: 'Stop and get help if the powerwash option is missing because the device is managed, or recovery from USB fails twice.'
  }
];
