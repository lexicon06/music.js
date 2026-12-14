print(0, "music.js script");

function onPersonalMessage(userobj, message) {
    if (typeof message !== "string") return true;

    var isMercury = userobj.version && userobj.version.startsWith("Mercury");
    var song = null;

    if (message[0] === "\x07" && message.includes(" - ")) {
        song = message.slice(1);
    } else if (isMercury && message.includes(" - ")) {
        song = stripColors(message)
            .replace(" - ", "\x0343 - \x0315")
            .replace("♫", "\x0343♫\x0315");
    }

    if (song !== null) {
        print(userobj.vroom,
            "\x0343'\x0315" + userobj.name + " está escuchando " + song + " \x0343♪");
    }

    return true;
}
