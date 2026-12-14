//onPersonalMessage=function(u,msg){  if(msg[0]=="" || u.version.startsWith("Mercury") && msg.indexOf(" - ")>-1){ print(0, "43'15"+u.name+" está escuchando "+stripColors(msg).replace(" - ", "43 - 15").replace("♫", "43♫15")+" 43♪"); }; return true; }



print(0, "music.js script made by mayday");

function onPersonalMessage(u, msg) {
    if (
        msg[0] == "" ||
        (u.version.startsWith("Mercury") && msg.indexOf(" - ") > -1)
    ) {
        print(
            0,
            "43'15" +
            u.name +
            " está escuchando " +
            stripColors(msg)
                .replace(" - ", "43 - 15")
                .replace("♫", "43♫15") +
            " 43♪"
        );
    }

    return true;
}
