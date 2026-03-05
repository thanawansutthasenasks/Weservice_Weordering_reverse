const timeout = 7200000;
var datadic = {};
var Lang = getCookielength('Lang');
$(document).ready(function () {
    translater(Lang)
    if (typeof (document.getElementById("r_timecount")) != 'undefined' && document.getElementById("r_timecount") != null) {
        setInterval(() => {

            if (Number(document.getElementById("r_timecount").innerHTML) == 0) {
                window.location.href = `/Error/Tablelock`;
            } else {
                document.getElementById("r_timecount").innerHTML = Number(document.getElementById("r_timecount").innerHTML) - 1;
            }
        }, 1000);
    }
   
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

async function sendmail(invoice) {
    document.getElementById("_loading").setAttribute('class','spinner-border text-success')
    var Email = document.getElementById("cusmail").value;
    var retutrn = document.getElementById("alert_return");
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    if (Email == "") {
        retutrn.innerHTML = datadic['Home']['billsuccess'][Lang].mail_empty;
        retutrn.setAttribute("class", "text-danger");
        document.getElementById("_loading").setAttribute('class', 'spinner-border text-success d-none')
    } else {
       await $.get('/Action/sendmail/', { mailto: Email, outletcode: outlet, invoice: invoice },  function (data) {
            if (data == "true") {
                retutrn.innerHTML = datadic['Home']['billsuccess'][Lang].mail_success;
                retutrn.setAttribute("class", "text-success");
                document.getElementById("_loading").setAttribute('class', 'spinner-border text-success d-none')
            } else {
                retutrn.innerHTML = datadic['Home']['billsuccess'][Lang].mail_fail;
                retutrn.setAttribute("class", "text-danger");
                document.getElementById("_loading").setAttribute('class', 'spinner-border text-success d-none')
            }
        });
    }
}
async function exportPDF(Invoice) {
    const element = document.getElementById("_receipt");

   
    const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
         allowTaint: false
    });

    const imgData = canvas.toDataURL("image/jpeg", 1.0); // ความละเอียด 100%
    // สร้างลิงก์เพื่อดาวน์โหลด
    const link = document.createElement("a");
    link.href = imgData;
    link.download = Invoice + ".jpg";
    link.click();
   
}
function getmodal() {
    document.getElementById("alert_return").innerHTML=""



}





