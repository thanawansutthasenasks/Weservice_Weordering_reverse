const timeout = 7200000;


$(document).ready(function () {
    //if (urlvalidate(window.location.search)) { 
        translater("TH")
        //
        const urlParams = new URLSearchParams(window.location.search);
        urlParams.size
        const code = urlParams.get('code');
    if (code) {

            $.get('/Login/LineLogin/', { code: code }, function (data) {
                console.log(data)

                //alert('ling_login' + data);

                try{


                    $.get('/Login/LineLogin2/', { code: data }, function (data) {
                        alert('LineLogin2=' + data);

                    });

                } catch (e) {
                    alert('line_login2_error' + e);
                }
              
              
                let isJson = false;
                try {
                    const linerespon = JSON.parse(data)
                    isJson = true;
                } catch (jsonError) {
                    alert('error' + jsonError);
                }


                if (isJson) {
                    const linerespon = JSON.parse(data)
                    var useridencode = bytesToBase64(new TextEncoder().encode(linerespon.userId))

                    var picencode = bytesToBase64(new TextEncoder().encode(linerespon.pictureUrl))
                    document.cookie = `username=${useridencode}; expires=${timeout};path=/`;
                    document.cookie = `pic=${picencode}; expires=${timeout};path=/`;
                    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
                    var reqid = new TextDecoder().decode(base64ToBytes(getCookielength('reqid')));

                   // alert('line_id' + useridencode);



                    if (outlet != "") {
                        if (reqid != "") {
                            window.location.href = `/Home/Landed`
                        }
                    }

                } else {
                   // alert(data)

                }
               

            });
        } else {
            var outletcode = "";
            if (urlParams.get('outletcode') == null) {
                if (urlParams.get('OutletCode') == null) {



                } else {
                   outletcode = urlParams.get('OutletCode').toLowerCase()
                }


            } else {
                outletcode = urlParams.get('outletcode').toLocaleLowerCase();
            }

      


            var reqid = urlParams.get('reqid') == null ? "" : urlParams.get('reqid');


            var outletcodeencode = bytesToBase64(new TextEncoder().encode(outletcode))
            var reqidencode = bytesToBase64(new TextEncoder().encode(reqid))

            document.cookie = `outlet=${outletcodeencode}; expires=${timeout};path=/`;
            document.cookie = `reqid=${reqidencode}; expires=${timeout};path=/`;
            var username = new TextDecoder().decode(base64ToBytes(getCookielength('username')));
            if (username != '') {
                window.location.href = `/Home/Landed`
            }
            getcolorbrand()
        }
    //}
 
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

function savecookie(key, value) {
    var days = 30;
    const d = new Date();
    d.setTime(d.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + d.toUTCString();
    document.cookie = `${key}=${encodeURIComponent(value)}; ${expires}; path=/`;
}



function continueAsGuest() {
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    var reqid = new TextDecoder().decode(base64ToBytes(getCookielength('reqid')));



   // outlet = "K007";
   // reqid = "ea8956b4-9d4f-4d1f-9c8f-9cb0fa849b3f";



 /*   try {
        savecookie("outlet", 'K007');
        savecookie("reqid", '8c3ae71f-0ea5-4c00-bfde-b0793f92fbfa');
    } catch (e) { alert(e) }

*/


    if (outlet == '' || reqid == '') {
        alert('continueAsGuest:' + outlet + ":" + reqid+'ยังไม่ได้ ระบุสาขา และ reqid');
        return;
    }



 
   


    if (outlet != "") {
        if (reqid != "") {
            document.cookie = `username=; expires=${timeout};path=/`;
            $.post("/Action/Bypass_Landed", { outletcode: outlet }, function (data) {


                const bypasslanded = data;
                if (bypasslanded == 'true') {
                    window.location.href = `/Home/Order?OutletCode=${outlet}&reqid=${reqid}`
                } else {
                    window.location.href = `/Home/Landed`
                }

                //window.location.href = `/Home/Landed`



            })
           
        }
    }
}


    









