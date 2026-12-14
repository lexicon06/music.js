print(0, "music.js script");

/**
 * Indica si un usuario pertenece a la sala local (no linkeada).
 * Recorre Users.local y compara por referencia; si no coincide,
 * compara por nombre + vroom.
 *
 * @param {Object} u - Objeto de usuario que disparó el evento.
 * @returns {boolean} true si el usuario está en la lista local.
 */
function isLocal(u) {
    var found = false;
    Users.local(function (i) {
        if (i === u || (i.name == u.name && i.vroom == u.vroom)) {
            found = true;
        }
    });
    return found;
}

/**
 * Indica si existe al menos un usuario local con el nombre dado.
 * Se usa para detectar al "gemelo" local de un usuario linkeado
 * (la misma persona conectada a las dos salas).
 *
 * @param {string} name - Nombre de usuario a buscar.
 * @returns {boolean} true si hay un usuario local con ese nombre.
 */
function existsLocalByName(name) {
    var found = false;
    Users.local(function (i) {
        if (i.name == name) found = true;
    });
    return found;
}

/**
 * Manejador del evento de mensaje personal. Detecta mensajes de
 * "artista - canción" y anuncia en la sala qué está escuchando el usuario.
 *
 * Formatos soportados:
 *  - Mensaje que empieza con \x07: lo que sigue es la canción.
 *  - Cliente Mercury: mensaje con " - ", se limpian los colores
 *    originales y se aplican los del script.
 *
 * Evita duplicados: si el evento viene de un usuario linkeado que tiene
 * un usuario local con el mismo nombre, se descarta.
 *
 * @param {Object} userobj - Usuario que envió el mensaje personal.
 * @param {string} message - Texto del mensaje personal.
 * @returns {boolean} Siempre true, para que el mensaje siga su curso normal.
 */
function onPersonalMessage(userobj, message) {
    if (typeof message !== "string") return true;

    if (!isLocal(userobj) && existsLocalByName(userobj.name)) return true;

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
