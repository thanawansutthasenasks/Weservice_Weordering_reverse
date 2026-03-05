const timeout = 7200000;
var Lang = getCookielength('Lang');
$(document).ready(function () {
    translater(Lang)
});
function getCookielength(name) {
    const cookieName = `${name}=`;
    const decodedCookie = document.cookie;
    const cookieArray = decodedCookie.split(';');
    var cookieinarr = cookieArray.filter(str => str.includes(name));
    var cookiedata = '';
    if (cookieinarr.length > 0) {
        var val = cookieinarr[0].split('=');
        cookiedata = val[1];

    }
    return cookiedata;
}
function base64ToBytes(base64) {
    const binString = atob(atob(atob(atob(base64))));
    return Uint8Array.from(binString, (m) => m.codePointAt(0));
}
function bytesToBase64(bytes) {
    const binString = Array.from(bytes, (byte) =>
        String.fromCodePoint(byte),
    ).join("");
    return btoa(btoa(btoa(btoa(binString))));
}


$('#f_BTN').on("click", function () {
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    var reqid = new TextDecoder().decode(base64ToBytes(getCookielength('reqid')));
    window.location.href = `/Home/Order`
});






