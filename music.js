print(0, "music.js script");

var showMusic = true; // true = announce songs, false = silent
var lastSong = {};    // { name: { text: "...", time: ms } }

/**
 * Help event handler. Shows the music command to admins (level 3).
 */
function onHelp(userobj) {
    if (userobj.level == 3) {
        print(userobj, "music on/off - enable or disable song announcements");
    }
}

/**
 * Admin commands (level 3 only):
 *   music on  -> enables song announcements
 *   music off -> disables song announcements
 */
function onCommand(userobj, command, tUser, arguments) {
    if (userobj.level == 3 && command.startsWith("music ")) {
        if (command.endsWith("on") && command.length == 8) {
            showMusic = true;
            print(userobj, "Music announcements: ON");
        } else if (command.endsWith("off") && command.length == 9) {
            showMusic = false;
            print(userobj, "Music announcements: OFF");
        } else {
            print(userobj, "Usage: music on/off");
        }
    }
}

/**
 * Sends a text to every local user (this room only, linked users excluded).
 * Uses print(user, text), which sends the message to a single user.
 *
 * @param {string} text - Already formatted text to send.
 * @returns {void}
 */
function printToLocals(text) {
    Users.local(function (i) {
        print(i, text);
    });
}

/**
 * Tells whether the same user already announced the same song less than
 * 3 seconds ago. Covers the case of a person connected to both rooms,
 * whose message reaches this script twice (once as local, once as linked).
 * If it is not a duplicate, stores the song as the user's latest one.
 *
 * @param {string} name - User name.
 * @param {string} song - Already processed song text.
 * @returns {boolean} true if it is a duplicate and must be ignored.
 */
function isDuplicate(name, song) {
    var now = Date.now();
    var prev = lastSong[name];

    // 3000 ms: window in which two identical messages count as a duplicate
    if (prev && prev.text === song && (now - prev.time) < 3000) {
        return true;
    }
    lastSong[name] = { text: song, time: now };
    return false;
}

/**
 * Personal message event handler. Detects "artist - song" messages and
 * announces what the user is listening to, to every local user of this room,
 * only while showMusic is enabled.
 *
 * It processes both local and linked users: the announcement is sent only
 * to local users, so each room (running its own copy of the script) talks
 * only to its own people and nothing is repeated across rooms.
 *
 * Supported formats:
 *  - Message starting with \x07: what follows is the song.
 *  - Mercury client: message containing " - "; the original colors are
 *    stripped and the script's colors are applied.
 *
 * @param {Object} userobj - User who sent the personal message.
 * @param {string} message - Personal message text.
 * @returns {boolean} Always true, so the message continues its normal flow.
 */
function onPersonalMessage(userobj, message) {
    if (typeof message !== "string") return true;
    if (!showMusic) return true; // announcements turned off by an admin

    var isMercury = userobj.version && userobj.version.startsWith("Mercury");
    var song = null;

    if (message[0] === "\x07" && message.includes(" - ")) {
        song = message.slice(1);
    } else if (isMercury && message.includes(" - ")) {
        song = stripColors(message)
            .replace(" - ", "\x0343 - \x0315")
            .replace("♫", "\x0343♫\x0315");
    }

    if (song === null || isDuplicate(userobj.name, song)) return true;

    printToLocals("\x0343'\x0315" + userobj.name + " está escuchando " + song + " \x0343♪");

    return true;
}
