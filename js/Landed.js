const timeout = 7200000;
var datadic = {};
$(document).ready(function () {

    var Lang = getCookielength('Lang');
    document.getElementById("translater").value = Lang
    document.getElementById('settingtab').setAttribute('class', 'd-none')
    document.getElementById('btncardtab').setAttribute('class', 'd-none')

    document.getElementById('btnbilltab').setAttribute('class', 'd-none')
   
    getcolorbrand()

});
window.onload = (event) => {
    var Lang = getCookielength('Lang');
    document.getElementById("translater").value = Lang
    var username = new TextDecoder().decode(base64ToBytes(getCookielength('username')));
    var pic = new TextDecoder().decode(base64ToBytes(getCookielength('pic')))
    if (pic == '' || username == '') {
        document.getElementById('pic').src = '/images/person-circle.svg'
        document.getElementById('navpic').setAttribute('class','d-none')
        document.getElementById('memberpoint').setAttribute('class', 'd-none')
        document.getElementById('h_promotion_obj').setAttribute('class', 'd-none')
    } else {
        document.getElementById('memberpoint').setAttribute('class', 'd-none')
        document.getElementById('pic').src = pic
        document.getElementById('memberpoint').innerHTML = '1,000,000 point'
    }
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    var reqid = new TextDecoder().decode(base64ToBytes(getCookielength('reqid')));



    //outlet = "K007";
   // reqid = "ea8956b4-9d4f-4d1f-9c8f-9cb0fa849b3f";


    if (reqid != "") {


        $.post("/Action/Orders", { reqid: reqid, outletcode: outlet, username: username }, function (data) {
            const objs = JSON.parse(data)

           // alert('data=' + objs);

            if (objs.length > 0) {
                for (let key in objs) {
                    if (objs.hasOwnProperty(key)) {
                        const value = objs[key];
                        var Tablestatus = value["Tablestatus"];
                        if (Tablestatus != 0) {
                            var tablecodeencode = bytesToBase64(new TextEncoder().encode(value["TableCode"]))
                            var table_tagencode = bytesToBase64(new TextEncoder().encode(value["table_tag"]))
                            document.cookie = `TableCode=${tablecodeencode}; expires=${timeout};path=/`;
                            document.cookie = `table_tag=${table_tagencode}; expires=${timeout};path=/`;
                            translater(Lang)
                            document.getElementById('tierinfo').innerHTML = value["TableCode"] + " : " + value["name"] + " |";
                            document.getElementById("time_table").innerHTML = value["time"]
                            var guid = getCookielength('guid')
                            if (guid == "") {
                                var newid = value["guid"]
                                document.cookie = `guid=${newid}; expires=${timeout};path=/`;
                            }
                        }
                    }
                }
               
            } else {
                window.location.href = `/Error/`;
            }
        });
    } else {
     
        window.location.href = `/Error/`;
    }
};
function getobjMenu() {
    var Lang = getCookielength('Lang');
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    var TableCode = new TextDecoder().decode(base64ToBytes(getCookielength('TableCode')));
    var table_tag = new TextDecoder().decode(base64ToBytes(getCookielength('table_tag')));
    var reqid = new TextDecoder().decode(base64ToBytes(getCookielength('reqid')));
    var username = new TextDecoder().decode(base64ToBytes(getCookielength('username')));
    $.get("https://emenu.sukishigroup.com/E_Guide/getjson.php?outlet=" + outlet, function (data) {
        document.getElementById("message").innerHTML = ''
        document.getElementById("_news").innerHTML=''
        const objsjson = JSON.parse(data);
        if (objsjson.length > 0) {
            var countmenu = 0;
            var countnews =0
            for (let key in objsjson) {
                if (objsjson.hasOwnProperty(key)) {
                    const value = objsjson[key];
                    if (value["objType"] == 'menu') {
                        var fixobj = '';
                        var objname = Lang == 'TH' ? value["Header_TH"] : value["Header_EN"];
                        var icon = new TextDecoder().decode(base64Topic(value["pic_n_icon"]))
                        fixobj += `
                        <div class="col text-center  p-2 mb-3">
                            <a style="cursor: pointer;" onclick="gotopage('`+ value["Ctrl"] + `','` + value["pagename"] + `','')" > 
                               `+ icon +`
                                <P>`+ objname + `</P>
                            </a>
                        </div>`;
                        document.getElementById("message").innerHTML += fixobj
                        countmenu += 1
                    } else if (value["objType"] == 'news') {
                        var icon = new TextDecoder().decode(base64Topic(value["pic_n_icon"]))
                        var urlpic = 'https://emenu.sukishigroup.com//images/menu/' + value["Ctrl"] + '/' + icon
                        var Header = '';
                        var SubHeader = ''
                        var fixobj = '';
                        if (Lang == 'TH') {
                             Header = value["Header_TH"]
                             SubHeader = value["SubHeader_TH"]
                        } else {
                            Header = value["Header_EN"]
                            SubHeader = value["SubHeader_EN"]
                        }
                        fixobj += `
                         <div class="col">
                            <img class="img-fluid" src="`+ urlpic +`" />
                            <p style="color: #434242; font-size: 13px; ">`+ Header +`</p>
                            <p style="color: #4a4a4a;font-size: 10px;line-height: 16px;">`+ SubHeader +`</p>
                         </div>`;
                        document.getElementById("_news").innerHTML += fixobj
                        countnews += 1
                    } else {
                    }
                }
            }
            if (countmenu >= 3) {
                document.getElementById("message").setAttribute('class','row row-cols-2 row-cols-sm-2 row-cols-md-4')
            }
            if (countnews >= 3) {
                document.getElementById("_news").setAttribute('class', 'row row-cols-2 row-cols-sm-2 row-cols-md-4')
            } else if (countnews == 0) {
                document.getElementById("_newsH").setAttribute('class', 'd-none')

            }
        }
        document.getElementById("_loading").setAttribute('class', 'd-none')
    });

    $.get("https://emenu.sukishigroup.com/E_Guide/getpiorder.php?outlet=" + outlet + "&reqid=ordering", function (data) {
        const objs = JSON.parse(data)
        var listpicture = objs.img.split(',')
        listpicture.forEach((obj) => {
            document.getElementById('order_pic').innerHTML += `
                <div class="carousel-item active">
                <img src="${obj}" class="d-block w-100">
            </div>`;
        })
    });
}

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

function gotopage(Ctrl, pagename, param) {


    window.location.href = `/${Ctrl}/${pagename}${param}`
}

function base64Topic(base64) {
    const binString = atob(base64);
    return Uint8Array.from(binString, (m) => m.codePointAt(0));
}






