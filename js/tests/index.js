/**
 * The list of hardware checks, in the order they appear.
 *
 * Every check is a plain object with the same shape:
 *   id, name, icon (SVG string), blurb (one line for the card)
 *   intro    – paragraphs shown before starting
 *   detects  – what it CAN find        misses – what it CAN'T
 *   symptom  – troubleshooter symptom to suggest when a problem is found
 *   support(env) → { ok, reason }      run(ui) → does the check, ends with ui.finish()
 * To add a check, make a new file with that shape and add it here.
 */
import screen from './screen.js';
import touch from './touch.js';
import speakers from './speakers.js';
import microphone from './microphone.js';
import camera from './camera.js';
import motion from './motion.js';
import keyboard from './keyboard.js';
import battery from './battery.js';
import network from './network.js';
import vibration from './vibration.js';
import loopback from './loopback.js';

export const tests = [screen, touch, speakers, microphone, loopback, camera, battery, motion, keyboard, network, vibration];
