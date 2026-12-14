//onPersonalMessage=function(u,msg){  if(msg[0]=="" || u.version.startsWith("Mercury") && msg.indexOf(" - ")>-1){ print(0, "43'15"+u.name+" está escuchando "+stripColors(msg).replace(" - ", "43 - 15").replace("♫", "43♫15")+" 43♪"); }; return true; }



print(0, "music.js script");

function onPersonalMessage(userobj, message) {
    if (message[0] == "" || (userobj.version.startsWith("Mercury") && message.indexOf(" - ") > -1)) {
        var song = stripColors(message)
            .replace(" - ", "43 - 15")
            .replace("♫", "43♫15");

        print(userobj.vroom, "43'15" + userobj.name + " está escuchando " + song + " 43♪");
    }

    return true;
}
