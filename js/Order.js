const timeout = 7200000;

var datadic = {};
//var datadicdecode = new TextDecoder().decode(base64ToBytes(getCookielength('datadic')))
//datadic = JSON.parse(datadicdecode)
document.addEventListener("DOMContentLoaded", function () {
    const lazyImages = document.querySelectorAll("img.lazy");

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove("lazy");
                observer.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => observer.observe(img));
});
$(document).ready(function () {
    var username = new TextDecoder().decode(base64ToBytes(getCookielength('username')));
    var pic = new TextDecoder().decode(base64ToBytes(getCookielength('pic')))
    if (pic == '' || username == '') {
        document.getElementById('pic').src = '/images/person-circle.svg'
        document.getElementById('navpic').setAttribute('class', 'd-none')

    } else {
        document.getElementById('pic').src = pic
        document.getElementById('navpic').setAttribute('class', 'd-none')


    }
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    var TableCode = new TextDecoder().decode(base64ToBytes(getCookielength('TableCode')));
    let html = document.querySelector("html");
    let cleanHTML = html.innerHTML.replace(/[\u200B-\u200D\uFEFF]/gim, '');
    html.innerHTML = cleanHTML;
    document.getElementById('settingtab').setAttribute('class', 'd-none')
    var Lang = getCookielength('Lang');
    getcolorbrand()
    document.getElementById("translater").value = Lang
});
window.onload = (event) => {
    var Lang = getCookielength('Lang');
    document.getElementById("translater").value = Lang
    var param = window.location.search.substring(1);

    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))

    if (param == "") {
        var TableCode = new TextDecoder().decode(base64ToBytes(getCookielength('TableCode')));
        var table_tag = new TextDecoder().decode(base64ToBytes(getCookielength('table_tag')));
        var reqid = new TextDecoder().decode(base64ToBytes(getCookielength('reqid')));
        var username = new TextDecoder().decode(base64ToBytes(getCookielength('username')));
        if (TableCode != "") {
            if (table_tag != "") {
                if (reqid != "") {
                    $.post("/Action/Orders", { reqid: reqid, outletcode: outlet, username: username }, function (data) {
                        const objs = JSON.parse(data)
                        if (objs.length > 0) {
                            for (let key in objs) {
                                if (objs.hasOwnProperty(key)) {
                                    const value = objs[key];
                                    var Tablestatus = value["Tablestatus"];
                                    if (Tablestatus != 0) {
                                        document.getElementById("nav_table").innerHTML = value["TableCode"] + " : " + value["name"] + " |";
                                        document.getElementById("objtable").innerHTML = value["TableCode"] + " | " + value["name"];
                                        document.getElementById("Maxorder").innerHTML = value["Maxorder"]
                                        document.getElementById("Maxroworder").innerHTML = value["Maxroworder"]
                                        document.getElementById("time_table").innerHTML = value["time"]
                                        document.getElementById("table_time").innerHTML = value["time"]
                                        document.getElementById("_price").innerHTML = '฿' + value["AmountNet"]
                                        document.getElementById("table_price").innerHTML = '฿' + value["AmountNet"]
                                        var guid = getCookielength('guid')
                                        if (guid == "") {
                                            var newid = value["guid"]
                                            document.cookie = `guid=${newid}; expires=${timeout};path=/`;
                                        }
                                        if (Lang == '') {
                                            $("#translater").change()
                                        } else {

                                            $("#translater").change()
                                        }

                                    } else {
                                        window.location.href = `/Error/`;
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
            } else {
                window.location.href = `/Error/`;
            }
        } else {
            window.location.href = `/Error/`;
        }


    } else {
        var suburl = param.split("&");
        var subdata = suburl[0].split("=");
        var subdata2 = suburl[1].split("=");
        var username = new TextDecoder().decode(base64ToBytes(getCookielength('username')));

        if (subdata[0].toLowerCase() == "outletcode") {
            if (subdata[1] != "") {
                if (subdata2[0] == "reqid") {
                    if (subdata2[1] != "") {
                        $.post("/Action/Orders", { OutletCode: subdata[1], reqid: subdata2[1], username: username }, function (data) {
                            const objs = JSON.parse(data)
                            if (objs.length > 0) {
                                for (let key in objs) {
                                    if (objs.hasOwnProperty(key)) {
                                        const value = objs[key];
                                        var Tablestatus = value["Tablestatus"];
                                        if (Tablestatus != 0) {
                                            
                                            document.getElementById("nav_table").innerHTML = value["TableCode"] + " : " + value["name"]+" |";
                                            document.getElementById("objtable").innerHTML = value["TableCode"] + " : " + value["name"];
                                            document.getElementById("Maxorder").innerHTML = value["Maxorder"]
                                            document.getElementById("Maxroworder").innerHTML = value["Maxroworder"]
                                            var outletcodeencode = bytesToBase64(new TextEncoder().encode(subdata[1].toLowerCase()))
                                            var tablecodeencode = bytesToBase64(new TextEncoder().encode(value["TableCode"]))
                                            var table_tagencode = bytesToBase64(new TextEncoder().encode(value["table_tag"]))
                                            var reqidencode = bytesToBase64(new TextEncoder().encode(value["reqid"]))
                                            document.cookie = `outlet=${outletcodeencode}; expires=${timeout};path=/`;
                                            document.cookie = `TableCode=${tablecodeencode}; expires=${timeout};path=/`;
                                            document.cookie = `table_tag=${table_tagencode}; expires=${timeout};path=/`;
                                            document.cookie = `reqid=${reqidencode}; expires=${timeout};path=/`;
                                            document.getElementById("time_table").innerHTML = value["time"]
                                            document.getElementById("table_time").innerHTML = value["time"]
                                            document.getElementById("_price").innerHTML = '฿' + value["AmountNet"]//
                                            document.getElementById("table_price").innerHTML = '฿' + value["AmountNet"]
                                            
                                            var guid = getCookielength('guid')
                                            if (guid == "") {
                                                var newid = value["guid"]
                                                document.cookie = `guid=${newid}; expires=${timeout};path=/`;
                                            }
                                            if (Lang == '') {
                                                $("#translater").change()

                                            } else {

                                                $("#translater").change()

                                            }

                                        } else {
                                            window.location.href = `/Error/`;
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
                } else {
                    window.location.href = `/Error/`;
                }
            } else {
                window.location.href = `/Error/`;
            }
        } else {
            window.location.href = `/Error/`;
        }

    }

};


function sha256Uppercase(input) {
    const encoder = new TextEncoder();
    const data = encoder.encode(input);

    return crypto.subtle.digest('SHA-256', data).then(hashBuffer => {
        const hashArray = Array.from(new Uint8Array(hashBuffer)); // Convert buffer to byte array
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join(''); // Convert bytes to hex string
        return hashHex.toUpperCase();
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
function getproduct() {
    document.getElementById("_loading").setAttribute('class', '')
    var Lang = getCookielength('Lang');
    var table_tag = new TextDecoder().decode(base64ToBytes(getCookielength('table_tag')));
    var TableCode = new TextDecoder().decode(base64ToBytes(getCookielength('TableCode')));
    var reqid = new TextDecoder().decode(base64ToBytes(getCookielength('reqid')));
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    var brandname = getCookielength('brandname');
    document.getElementById("TRTYPEbody").innerHTML = ''
    document.getElementById("message").innerHTML = ''
	
	
    if (table_tag != "") {
        $.post("/Action/prdnType", { table_tag: table_tag, outletcode: outlet, reff: reqid, language: Lang, brandname: brandname }, function (data) {
            const objs = JSON.parse(data)
          
         

            for (let key in objs["type"]) {
                if (objs["type"].hasOwnProperty(key)) {
                    const value = objs["type"][key];
                    document.getElementById("TRTYPEbody").innerHTML += `
                          
                             <a id="`+ value["tag_FTcode"] + `" atb=typefood onclick="fillterfood('` + value["tag_FTcode"] + `')" class="UNFocus" >
                                    <div>
                                          <h5>  
                                                <div class="row"> 
                                                    <div class="col-7 text-start text-nowrap">`+ value["product_type"] + `</div>
                                                </div>
                                            </h5> 
                                       </div>
                                </a>`
                }
            }
            for (let key in objs["prd"]) {
                if (objs["prd"].hasOwnProperty(key)) {
                    const value = objs["prd"][key];
                    var showremark = value["remark"] == '' ? ' d-none' : '';
                    var showmarkupqty = ' d-none';
                    if (Number(value["FPriceSell"]) > 0 && (outlet.toLowerCase()  !== 'k007')) {
					   
                        document.getElementById("message").innerHTML += `
                          
                            <div class="col" prdtype="`+ value["tag_foodtype"] + `">
                            
                              <a  id="imgaddcart`+ value["Fcode"] + `"  onclick="alertprice('` + value["Fcode"] + `','` + value["VFcode"] + `','` + value["imgpath"] + `',this)" >
                                     <div  class=" p-1 mb-2 bg-body" >
                                        <div  style="display: flex;justify-content: center;">
                                            <div class="row">
                                                <div class="card col-12 product-image-wrapper">
                                                    <img  src="`+ value["imgpath"] + `"class="img-fluid cart-trigger" loading="lazy" />
                                                    <div class="circleQTY `+ showmarkupqty + `" id="markupqty` + value["Fcode"] + `" > <span id="pqty` + value["Fcode"] +`">1</span> </div>
                                                </div>
                                            </div>
                                           
                                        </div>
                                         <div class= text-bg-light"> 
                                            <div class="row">
                                                <div class="col text-start"> <span style="font-size: small">`+ value["product_name"] + `</span></div>
                                             </div>
                                              <div class="row `+ showremark + `"><div class="col text-start text-danger"> <span style="font-size: small">` + value["remark"] + `</span></div></div>

                                             <div class="row">
                                                <div class="col text-Start"> <span style="font-size: small"> ฿`+ value["FPriceSell"] + `</span></div> 
                                              
                                             </div>
                                             
                                          </div>
                                     </div>                           
                              </a>
                        </div>`


                    } else {
                        document.getElementById("message").innerHTML += `
                          
                            <div class="col" prdtype="`+ value["tag_foodtype"] + `">
                            
                              <a  id="imgaddcart`+ value["Fcode"] + `"  onclick="orderprd('` + value["Fcode"] + `','` + value["VFcode"] + `','` + value["imgpath"] + `',this)" >
                                     <div  class=" p-1 mb-2 bg-body" >
                                        <div  style="display: flex;justify-content: center;">
                                            <div class="row">
                                                <div class="card col-12 product-image-wrapper">
                                                    <img  src="`+ value["imgpath"] + `"class="img-fluid cart-trigger" loading="lazy" />
                                                    <div class="circleQTY `+ showmarkupqty + `" id="markupqty` + value["Fcode"] + `" > <span id="pqty` + value["Fcode"] +`">1</span> </div>
                                                </div>
                                                
                                            </div>
                                        </div>
                                         <div class= text-bg-light"> 
                                            <div class="row">
                                                <div class="col text-start"> <span style="font-size: small">`+ value["product_name"] + `</span></div>
                                             </div>
                                              <div class="row `+ showremark + `"><div class="col text-start text-danger"> <span style="font-size: small">` + value["remark"] + `</span></div></div>

                                             <div class="row"> <div class="col text-Start"> <span style="font-size: small"> ฿`+ value["FPriceSell"] + `</span></div></div>
                                             
                                             
                                          </div>
                                     </div>                           
                              </a>
                        </div>`
                    }
                   
                }
            }
            document.getElementById("_loading").setAttribute('class', 'd-none')
            getcart("d", TableCode, outlet, Lang)
        });
       
       
        getcolorbrand()
        
    }

}

function closeAllModalsClientID() {
    var objdata = document.getElementById('Tblin');
    objdata.innerHTML = `<h1 style="text-align: center;color: red">ไม่มีรายการอาหาร</h1><hr>`

}
function orderprd(fcode, vfcode, imgpath, productElement) {
    var botton = document.getElementById('imgaddcart' + fcode);
    var Lang = getCookielength('Lang');
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    var TableCode = new TextDecoder().decode(base64ToBytes(getCookielength('TableCode')));
    var brandname = getCookielength('brandname');
    let Maxroworder = document.getElementById("Maxroworder").innerHTML
   

    let imgElement = productElement == '' ? botton.querySelector("img") : productElement.querySelector("img");
    const cart = document.querySelector(".cart-container");
    const cartRect = cart.getBoundingClientRect();
    const imgRect = imgElement.getBoundingClientRect();

    const flyingCart = document.createElement("img");
    flyingCart.src = imgElement.src;
    flyingCart.classList.add("flying-cart");

    // ตั้งค่าตำแหน่งเริ่มต้น = ตำแหน่งภาพ
    flyingCart.style.position = "fixed"; 
    flyingCart.style.left = `${imgRect.left}px`;
    flyingCart.style.top = `${imgRect.top}px`;
    flyingCart.style.width = `${imgRect.width}px`;
    flyingCart.style.height = `${imgRect.height}px`;
    flyingCart.style.transition = "transform 1s ease-in-out, opacity 1s ease-in-out";
    flyingCart.style.zIndex = 9999;

    document.body.appendChild(flyingCart);

    // คำนวณระยะทางเพื่อ animate
    const deltaX = cartRect.left - imgRect.left;
    const deltaY = cartRect.top - imgRect.top;

    setTimeout(() => {
        flyingCart.style.transform = `translate(${deltaX}px, ${deltaY}px) scale(0.2)`;
        flyingCart.style.opacity = "0";
    }, 10);

    setTimeout(() => {
        flyingCart.remove();
    }, 1000);

    var cart_btn = $('#btncardtab');

    cart_btn.addClass('shake');
    setTimeout(function () {
        cart_btn.removeClass('shake');
    }, 500)



    var element = document.getElementById(fcode)

    if (typeof (element) != 'undefined' && element != null) {

        addQTY(fcode, '3')


    } else {
        var count = $("#tblorderbody tr").length;
        if (count == Maxroworder) {
            document.getElementById('alert_bodyH').innerHTML = datadic['Home']['Order'][Lang].alertmaxRowH +" "+ Maxroworder + " Item"
            document.getElementById('alert_bodyD').innerHTML = datadic['Home']['Order'][Lang].alertmaxRowD
            $('#alertModal').modal('show');
        } else {
            if (typeof (botton) != 'undefined' && botton != null) {

                if (botton.dataset.disabled == "true") return;
                botton.dataset.disabled == "true"
                botton.removeAttribute('class', 'unfocus');
            }
            var guid = getCookielength('guid')
            $.post("/Action/addtocart", { Vfcode: vfcode, Tablecode: TableCode, outletcode: outlet, language: Lang, brandname: brandname, guid: guid }, function (data) {
                const objs = JSON.parse(data)
                if (objs) {
                   

                    for (let key in objs) {
                        if (objs.hasOwnProperty(key)) {
                            const value = objs[key];
                            if (value["menu_type"] == '3') {
                                $('#btn_sendorderFoodset').remove('class', 'btn btn-success').attr('class', 'd-none')
                                document.getElementById('currentstep').innerHTML = ''
                                document.getElementById('maxstep').innerHTML = ''
                                document.getElementById("TblinFoodsetbody").innerHTML = ''
                                document.getElementById('staticBackdropLabelFoodset').innerHTML = ''
                                document.getElementById('staticBackdropLabelFoodset').innerHTML = value["product_name"]
                                $.post("/Action/getdetailfoodset", { fcode: value["FFcode"], outletcode: outlet, language: Lang, brandname: brandname }, function (data) {
                                    const objfoodset = JSON.parse(data)
                                    const maxgroup = objfoodset['maxgroup']
                                    const currentstep = 2;

                                    document.getElementById('currentstep').innerHTML = currentstep

                                    document.getElementById('maxstep').innerHTML = maxgroup
                           
                                    document.getElementById('configFoodset').innerHTML = ''
                                    for (let key in objfoodset['groupconfig']) {
                                        if (objfoodset['groupconfig'].hasOwnProperty(key)) {
                                            const valueconfig = objfoodset['groupconfig'][key];
                                            document.getElementById('configFoodset').innerHTML += `
                                        <div class="row">
                                            <div id="set_min`+ valueconfig['id'] + `">` + valueconfig['set_min'] + `</div>
                                            <div id="set_max`+ valueconfig['id'] + `">` + valueconfig['set_max'] + `</div>
                                            <div id="set_allow_duplicate`+ valueconfig['id'] + `">` + valueconfig['set_allow_duplicate'] + `</div>
                                        </div>
                                    `;
                                        }
                                    }

                                    for (let key in objfoodset['obj_list']) {
                                        if (objfoodset['obj_list'].hasOwnProperty(key)) {
                                            const valueobj_list = objfoodset['obj_list'][key];
                                            
                                            if (valueobj_list["set_group"] == 1) {
                                                document.getElementById("TblinFoodsetbody").innerHTML += `
                                        <tr class="d-none"  id="objFoodset`+ valueobj_list["vfcode"] + `" setgroup="` + valueobj_list["set_group"] + `" select="1">
                                            <td class="d-none">` + valueobj_list["vfcode"] + `</td>
                                            <td class="d-none">` + value["Fcode"] + `</td>
                                            <td name='name`+ valueobj_list["vfcode"] + `'>` + valueobj_list["product_name"] + `</td>
                                             <td  class="" id="Price`+ valueobj_list["Fcode"] + `">฿` + valueobj_list["FpriceSell"] + `</td>
                                            <td><button type="button" class="btn btn-light" id="btn_DownFoodset" ><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dash-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8"/></svg></button></td>
                                            <td id="objQTYFoodset`+ valueobj_list["vfcode"] + `">1</td>
                                            
                                            <td><button type="button" class="btn btn-light" id="btn_UPFoodset" ><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-plus-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4"/></svg></button></td>
                                            <td class="d-none" id="amount`+ valueobj_list["Fcode"] + `">฿` + valueobj_list["FpriceSell"] + `</td>
                                            </tr>`;
                                            } else if (valueobj_list["set_group"] > currentstep) {
                                                document.getElementById("TblinFoodsetbody").innerHTML += `
                                        <tr class="d-none"  id="objFoodset`+ valueobj_list["vfcode"] + `" setgroup="` + valueobj_list["set_group"] + `" select="0">
                                            <td class="d-none" id="`+ valueobj_list["Fcode"] + `">` + valueobj_list["vfcode"] + `</td>
                                             <td class="d-none">` + value["Fcode"] + `</td>
                                               <td name='name`+ valueobj_list["vfcode"] + `'>` + valueobj_list["product_name"] + `</td>
                                               <td class="" id="Price`+ valueobj_list["Fcode"] + `">฿` + valueobj_list["FpriceSell"] + `</td>
                                            <td><button type="button" class="btn btn-light" id="btn_DownFoodset" onclick="addfoodset('`+ valueobj_list["vfcode"] + `','` + valueobj_list["set_group"] + `','0')" ><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dash-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8"/></svg></button></td>
                                            <td id="objQTYFoodset`+ valueobj_list["vfcode"] + `">0</td>
                                            
                                            <td><button type="button" class="btn btn-light" id="btn_UPFoodset" onclick="addfoodset('`+ valueobj_list["vfcode"] + `','` + valueobj_list["set_group"] + `','1')"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-plus-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4"/></svg></button></td>
                                            <td class="d-none" id="amount`+ valueobj_list["Fcode"] + `">฿` + valueobj_list["FpriceSell"] + `</td>
                                            </tr>`;



                                            } else {
                                                document.getElementById("TblinFoodsetbody").innerHTML += `
                                        <tr id="objFoodset`+ valueobj_list["vfcode"] + `" setgroup="` + valueobj_list["set_group"] + `" select="0">
                                            <td class="d-none" id="`+ valueobj_list["Fcode"] + `">` + valueobj_list["vfcode"] + `</td>
                                            <td class="d-none">` + value["Fcode"] + `</td>
                                             <td name='name`+ valueobj_list["vfcode"] + `'>` + valueobj_list["product_name"] + `</td>
                                             <td  class="" id="Price`+ valueobj_list["Fcode"] + `">฿` + valueobj_list["FpriceSell"] + `</td>
                                            <td><button type="button" class="btn btn-light" id="btn_DownFoodset" onclick="addfoodset('`+ valueobj_list["vfcode"] + `','` + valueobj_list["set_group"] + `','0')" ><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dash-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8"/></svg></button></td>
                                            <td id="objQTYFoodset`+ valueobj_list["vfcode"] + `">0</td>
                                            <td><button  type="button" class="btn btn-light" id="btn_UPFoodset" onclick="addfoodset('`+ valueobj_list["vfcode"] + `','` + valueobj_list["set_group"] + `','1')"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-plus-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4"/></svg></button></td>
                                             <td class="d-none" id="amount`+ valueobj_list["Fcode"] + `">฿` + valueobj_list["FpriceSell"] + `</td>
                                        </tr>`;


                                            }

                                        }
                                    }
                                    stepfood('1')
                                });

                                $('#FoodsetModal').modal('show');
                            } else {
                                document.getElementById(`markupqty` + value["FFcode"]).setAttribute('class','circleQTY')
                                const id = "obj" + value["Fcode"];
                                document.getElementById("tblorderbody").innerHTML += `
                                        <tr id="obj`+ value["Fcode"] + `" >
                                        <td class="d-none" id="`+ value["FFcode"] + `">` + value["FFcode"] + `</td>
                                        <td>`+ value["product_name"] + `</td>
                                        <td><button type="button" class="btn btn-light" id="btn_Down" onclick="addQTY('`+ value["Fcode"] + `','0')"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dash-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8"/></svg></button></td>
                                        <td id="objQTY`+ value["Fcode"] + `">` + value["QTY"] + `</td>
                                        <td><button type="button" class="btn btn-light" id="btn_UP" onclick="addQTY('`+ value["Fcode"] + `','1')"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-plus-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4"/></svg></button></td>
                                         <td><button type="button" class="btn btn-light" id="btn_Down" onclick="addQTY('`+ value["Fcode"] + `','4')" ><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3" viewBox="0 0 16 16"><path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/></svg></button></td>
                                        </tr>`;
                            }

                        }
                    }
                    btnres(TableCode, outlet)


                } else {
                    window.location.href = `/Error/Tablelock`;
                }
            });
            if (typeof (botton) != 'undefined' && botton != null) {

                setTimeout(() => {
                    botton.dataset.disabled = "false"; 
                   // botton.removeAttribute('class', 'disabled');
                }, 300);
            }


        }

    }
}
function addQTY(fcode, mode) {
    var TableCode = new TextDecoder().decode(base64ToBytes(getCookielength('TableCode')));
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    let Maxorder = document.getElementById("Maxorder").innerHTML
    var botton = document.getElementById('imgaddcart' + fcode);
    var guid = getCookielength('guid')
    if (typeof (botton) != 'undefined' && botton != null) {
       
        if (botton.dataset.disabled == "true") return;
        botton.dataset.disabled == "true"
        botton.removeAttribute('class', 'unfocus');
        botton.setAttribute('class', 'disabled')
    }
    

    if (mode == '0') {
        var id = "objQTY" + fcode;
        var id2 = "objQTY2" + fcode;

        var qty = Number(document.getElementById(id).innerHTML)
        var qty2 = (qty <= 1) ? 1 : qty - 1
        if (typeof (document.getElementById(id2)) != 'undefined' && document.getElementById(id2) != null) {
            CartstaticBackdropLabel
            document.getElementById(id2).innerHTML = (qty <= 1) ? 1 : qty - 1;
        }
        if (typeof (document.getElementById(id)) != 'undefined' && document.getElementById(id) != null) {
            document.getElementById(id).innerHTML = (qty <= 1) ? 1 : qty - 1;
        }

       
        var guid = getCookielength('guid')
        $.post("/Action/changeqty", { totalqty: qty2, reff: fcode, outletcode: outlet, tablecode: TableCode, mode: '0', guid: guid }, function (data) {
            const objfoodset = JSON.parse(data)
            var Lang = getCookielength('Lang');
            if (objfoodset) {
                for (let key in objfoodset) {
                    if (objfoodset.hasOwnProperty(key)) {
                        const value = objfoodset[key];
                        document.getElementById('Countorder').innerHTML = value['qty']
                        document.getElementById('CartstaticBackdropLabel').innerHTML = datadic['Home']['Order'][Lang].CartstaticBackdropLabel + " | Total " + value['qty'] + " " + datadic['Home']['Order'][Lang]._list
                        document.getElementById('fullscCountorder').innerHTML = ''
                        document.getElementById('fullscCountorder').innerHTML = value['qty'] + " " + datadic['Home']['Order'][Lang]._list
                        document.getElementById(`pqty` + value["fcode"]).innerHTML = value['qty']
                    }
                }
            } else {
                window.location.href = `/Error/Tablelock`;
            }
        });
      
    } else if (mode == '1') {

        var id = "objQTY" + fcode;
        var id2 = "objQTY2" + fcode;
        var Lang = getCookielength('Lang');
        var qtys = 0
        if (typeof (document.getElementById(id2)) != 'undefined' && document.getElementById(id2) != null) {
            if (document.getElementById(id2).innerHTML == Maxorder) {
                document.getElementById('alert_bodyH').innerHTML = datadic['Home']['Order'][Lang].alertmaxorderH + " " + Maxorder + " Item"
                document.getElementById('alert_bodyD').innerHTML = datadic['Home']['Order'][Lang].alertmaxorderD
                $('#alertModal').modal('show');
            } else {
                qty = Number(document.getElementById(id2).innerHTML)
                qtys = qty + 1;
                document.getElementById(id2).innerHTML = qty + 1;
              
            }

        }
        if (typeof (document.getElementById(id)) != 'undefined' && document.getElementById(id) != null) {
            if (document.getElementById(id).innerHTML == Maxorder) {
                document.getElementById('alert_bodyH').innerHTML = datadic['Home']['Order'][Lang].alertmaxorderH + " " + Maxorder + " Item"
                document.getElementById('alert_bodyD').innerHTML = datadic['Home']['Order'][Lang].alertmaxorderD
                $('#alertModal').modal('show');
            } else {
                qty = Number(document.getElementById(id).innerHTML)
                qtys = qty + 1;
                document.getElementById(id).innerHTML = qty + 1;
                
                $.post("/Action/changeqty", { totalqty: qtys, reff: fcode, outletcode: outlet, tablecode: TableCode, mode: '1', guid: guid }, function (data) {
                    const objfoodset = JSON.parse(data)
                    var Lang = getCookielength('Lang');
                    if (objfoodset) {
                        for (let key in objfoodset) {
                            if (objfoodset.hasOwnProperty(key)) {
                                const value = objfoodset[key];
                                document.getElementById('Countorder').innerHTML = value['qty']
                                document.getElementById('CartstaticBackdropLabel').innerHTML = datadic['Home']['Order'][Lang].CartstaticBackdropLabel + " | Total " + value['qty'] + " " + datadic['Home']['Order'][Lang]._list
                                document.getElementById('fullscCountorder').innerHTML = ''
                                document.getElementById('fullscCountorder').innerHTML = value['qty'] + " " + datadic['Home']['Order'][Lang]._list
                                //document.getElementById(`markupqty` + value["fcode"]).setAttribute('class', 'circleQTY d-none')
                                document.getElementById(`pqty` + value["fcode"]).innerHTML = value['qty']

                            }
                        }
                    } else {
                        window.location.href = `/Error/Tablelock`;

                    }
                    


                });

            }
        }




    } else if (mode == '3') {
       
       
        
        $.post("/Action/checkdupfcode", { tablecode: TableCode, fcode: fcode, outletcode: outlet, Maxorder: Maxorder, guid: guid }, function (data) {
            var id = "";
            var id2 = "";
            var QTY = "";
            var Lang = getCookielength('Lang');
            const objs = JSON.parse(data)
            if (objs) {
                for (let key in objs) {
                    if (objs.hasOwnProperty(key)) {
                        const value = objs[key];
                        id = "objQTY" + value["Fcode"];
                        id2 = "objQTY2" + value["Fcode"];

                        document.getElementById('Countorder').innerHTML = value["QTY"]
                        document.getElementById('fullscCountorder').innerHTML = ''
                        document.getElementById('fullscCountorder').innerHTML = value["QTY"] + ' รายการ'
                        document.getElementById(`pqty` + value["FFcode"]).innerHTML = value["QTYFcode"]
                       
                    }

                }
                if (typeof (document.getElementById(id)) != 'undefined' && document.getElementById(id) != null) {
                    if (document.getElementById(id).innerHTML == Maxorder) {
                        document.getElementById('alert_bodyH').innerHTML = datadic['Home']['Order'][Lang].alertmaxorderH + " " + Maxorder + " Item"
                        document.getElementById('alert_bodyD').innerHTML = datadic['Home']['Order'][Lang].alertmaxorderD
                        $('#alertModal').modal('show');
                    } else {

                        if (typeof (document.getElementById(id2)) != 'undefined' && document.getElementById(id2) != null) {

                            var qty = Number(document.getElementById(id2).innerHTML)
                            document.getElementById(id2).innerHTML = qty + 1;
                        }

                        //if (typeof (document.getElementById(id)) != 'undefined' && document.getElementById(id) != null) {

                        var qty = Number(document.getElementById(id).innerHTML)
                        document.getElementById(id).innerHTML = qty + 1;
                        //}


                    }
                }
            } else {
                window.location.href = `/Error/Tablelock`;
            }

        });
       

    } else {
        var tr = "obj" + fcode
        var tr2 = "obj2" + fcode
        id = "objQTY" + fcode;
        id2 = "objQTY2" + fcode;

        if (typeof (document.getElementById(tr2)) != 'undefined' && document.getElementById(tr2) != null) {

            $(`tr[id='${tr2}']`).remove();

        }
        if (typeof (document.getElementById(tr)) != 'undefined' && document.getElementById(tr) != null) {
            $(`tr[id='${tr}']`).remove();
        }

        $.post("/Action/delcart", { modejson: fcode, outletcode: outlet, tablecode: TableCode, guid: guid }, function (data) {
            const objfoodset = JSON.parse(data)
            var Lang = getCookielength('Lang');
            if (objfoodset) {
                for (let key in objfoodset) {
                    if (objfoodset.hasOwnProperty(key)) {
                        const value = objfoodset[key];
                        document.getElementById('Countorder').innerHTML = value['qty']
                        document.getElementById('CartstaticBackdropLabel').innerHTML = datadic['Home']['Order'][Lang].CartstaticBackdropLabel + " | Total " + value['qty'] + " " + datadic['Home']['Order'][Lang]._list
                        document.getElementById('fullscCountorder').innerHTML = ''
                        document.getElementById('fullscCountorder').innerHTML = value['qty'] + " " + datadic['Home']['Order'][Lang]._list
                        document.getElementById(`markupqty` + value["fcode"]).setAttribute('class', 'circleQTY d-none')
                        document.getElementById(`pqty` + value["fcode"]).innerHTML = '1'
                    }
                }
            } else {
                window.location.href = `/Error/Tablelock`;
            }
        });
        //btnres(TableCode, outlet)
    }

    if (typeof (botton) != 'undefined' && botton != null) {

        setTimeout(() => {
            botton.dataset.disabled = "false"; // เปิดให้กดใหม่
            //botton.classList.remove("disabled");
            //botton.remove('class', 'disabled').attr('class', 'unfocus');
            botton.removeAttribute('class', 'disabled');
            //botton.setAttribute('class', 'unfocus')

        }, 300);
    }
   

}

function getmodal() {
    var Lang = getCookielength('Lang');
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    var TableCode = new TextDecoder().decode(base64ToBytes(getCookielength('TableCode')));
    var objdata = document.getElementById('Tblin1');
    $.post("/Action/HistoryOrder", { tablecode: TableCode, outletcode: outlet, language: Lang }, function (data) {
        objdata.innerHTML = ""
        const ntbl = document.createElement("table");
        ntbl.setAttribute("id", "datafood2");
        ntbl.setAttribute("class", "table table-striped");
        if (data != '') {
            const objs = JSON.parse(data)
            for (let key in objs) {
                if (objs.hasOwnProperty(key)) {
                    const value = objs[key];
                    var textcolor = ""
                    if (value["Orderstatus"] == "Preparing") {
                        textcolor = "#d4ac0d"
                    } else if (value["Orderstatus"] == "Canceled") {
                        textcolor = "#df1140"
                    } else {
                        textcolor = "#28b463"
                    }
                    ntbl.innerHTML += `<tr>
                                     <td>`+ value["SDFinnichTime"] + `</td>
                                    <td>`+ value["SDQTY"] + ` x </td>
                                    <td>`+ value["product_name"] + `</td>
                                     <td style="color:`+ textcolor + `;">` + value["Orderstatus"] + `</td>
                                   </tr>`
                }
            }
            objdata.appendChild(ntbl)


        } else if (data == '') {
            ntbl.innerHTML += `<h2 style="text-align: center;color: red">ไม่มีประวัติการสั่งอาหาร</h2><hr>`
            objdata.appendChild(ntbl)
        } else {

        }
    });
    document.getElementById('historystaticBackdropLabel').innerHTML = datadic['Home']['Order'][Lang].historystaticBackdropLabel + ` ${TableCode}`
}
function getmodalcart() {
    var Lang = getCookielength('Lang');
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    var TableCode = new TextDecoder().decode(base64ToBytes(getCookielength('TableCode')));
    
    var objdata = document.getElementById('Tblin');
    var guid = getCookielength('guid')
    $.post("/Action/incart", { modejson: 'd', tablecode: TableCode, outletcode: outlet, language: Lang, guid: guid }, function (data) {
        objdata.innerHTML = ""
        const ntbl = document.createElement("table");
        ntbl.setAttribute("id", "datafood");
        ntbl.setAttribute("class", "table table-striped");
        const objs = JSON.parse(data)
        for (let key in objs) {
            if (objs.hasOwnProperty(key)) {
                const value = objs[key];
                ntbl.innerHTML += `   <tr id="obj2` + value["Pdadesp"] + `">
                                      <td class="d-none" id="`+ value["fcode"] + `">` + value["fcode"] + `</td>
                                       <td>`+ value["product_name"] + `</td>
                                       
                                     <td><button type="button" class="btn btn-light" id="btn_Down" onclick="addQTY('`+ value["Pdadesp"] + `','0')"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dash-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8"/></svg></button></td>
                                      <td id="objQTY2`+ value["Pdadesp"] + `">` + value["product_qty"] + `</td>
                                        <td><button type="button" class="btn btn-light" id="btn_UP" onclick="addQTY('`+ value["Pdadesp"] + `','1')"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-plus-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4"/></svg></button></td>
                                         <td><button type="button" class="btn btn-light" id="btn_Down" onclick="addQTY('`+ value["Pdadesp"] + `','4')" ><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3" viewBox="0 0 16 16"><path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/></svg></button></td>
                                        </tr>`;



            }
            
        }
        objdata.appendChild(ntbl)
    });
    btnres(TableCode, outlet)
}

function getcart(modejson, tablecode, outletcode, Lang) {
    document.getElementById("tblorderbody").innerHTML = ''
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    var guid = getCookielength('guid')
    $.post("/Action/incart", { modejson: modejson, tablecode: tablecode, outletcode: outletcode, language: Lang, guid: guid }, function (data) {
        const objs = JSON.parse(data)
        for (let key in objs) {
            if (objs.hasOwnProperty(key)) {
                const value = objs[key];
                const id = "obj" + value["Pdadesp"];
                var element = document.getElementById(value["fcode"]);
                if (typeof (element) != 'undefined' && element != null) {
                } else {
                    document.getElementById(`markupqty` + value["fcode"]).setAttribute('class', 'circleQTY ')
                    document.getElementById(`pqty` + value["fcode"]).innerHTML = value["product_qty"]
                    document.getElementById("tblorderbody").innerHTML += `   <tr id="obj` + value["Pdadesp"] + `">
                                      <td class="d-none" id="`+ value["fcode"] + `">` + value["fcode"] + `</td>
                                       <td>`+ value["product_name"] + `</td>
                                       <td><button type="button" class="btn btn-light" id="btn_Down" onclick="addQTY('`+ value["Pdadesp"] + `','0')"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dash-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8"/></svg></button></td>
                                        <td id="objQTY`+ value["Pdadesp"] + `">` + value["product_qty"] + `</td>
                                        <td><button type="button" class="btn btn-light" id="btn_UP" onclick="addQTY('`+ value["Pdadesp"] + `','1')"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-plus-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4"/></svg></button></td>
                                         <td><button type="button" class="btn btn-light" id="btn_Down" onclick="addQTY('`+ value["Pdadesp"] + `','4')" ><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3" viewBox="0 0 16 16"><path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/></svg></button></td>
                                        </tr>`;


                }
            }
            
        }
    });
    btnres(tablecode, outletcode)
}
function btnres(tablecode, outletcode) {
    var guid = getCookielength('guid')
    $.post("/Action/numpdata", { tablecode: tablecode, outletcode: outletcode, guid: guid }, function (data) {
        const objs = JSON.parse(data)
        var Lang = getCookielength('Lang');
        for (let key in objs) {
            if (objs.hasOwnProperty(key)) {
                const value = objs[key];
                const id = value["qty"];
                document.getElementById('Countorder').innerHTML = id
                document.getElementById('CartstaticBackdropLabel').innerHTML = datadic['Home']['Order'][Lang].CartstaticBackdropLabel + " | Total " + id + " " + datadic['Home']['Order'][Lang]._list
                document.getElementById('fullscCountorder').innerHTML = id +" "+ datadic['Home']['Order'][Lang]._list
            }
        }
    });


}
function Sendorder() {
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    var TableCode = new TextDecoder().decode(base64ToBytes(getCookielength('TableCode')));
    var guid = getCookielength('guid')
    $.post("/Action/Sendorder", { tablecode: TableCode, outletcode: outlet, guid: guid }, function (data) {

        if (data == 'True') {
            var TableCode = new TextDecoder().decode(base64ToBytes(getCookielength('TableCode')));
            document.getElementById("tblorderbody").innerHTML = ''//
            if (typeof (document.getElementById("datafood")) != 'undefined' && document.getElementById("datafood") != null) {
                document.getElementById("datafood").innerHTML = ''
            }
            document.getElementById('Countorder').innerHTML = '0'
            document.getElementById('fullscCountorder').innerHTML = ''
            document.getElementById('fullscCountorder').innerHTML = '0 รายการ'
            $('[id^=markupqty]').removeAttr('class', 'circleQTY').attr('class', 'circleQTY d-none')
            $('[id^=pqty]').html('1');
            $('#CartdetailModal').modal('hide');
            calbill(outlet, TableCode)
        } else if (data =='Table_False') {
            window.location.href = `/Error/Tablelock`;

        } else {
            alert('บันทึกข้อมูลไม่สำเร็จ')
        }
    });
   
  
}


function fillterfood(fillterfood) {
    var brandname = getCookielength('brandname');
    var stylecss = '';
    switch (brandname) {
        case "BBQ":
            stylecss = ' FocusBBQ'
            break;
        case "BBQ-FC":
            stylecss = ' FocusBBQ'
            break;
        case "BGBG":
            stylecss = ' FocusBGBG'
            break;
        case "KING-SUKI":
            stylecss = ' FocusKING-SUKI'
            break;
        case "KING-BBQ":
            stylecss = ' FocusBGBG'
            break;
        case "WWC":
            stylecss = ' FocusWWC'
            break;
        case "WGG":
            stylecss = ' FocusWGG'
            break;
        case "SED":
            stylecss = ' FocusBBQ'
            break;
        default:
            stylecss = ' FocusBBQ'
    }
    if (fillterfood == "All") {

        $(`a[atb=typefood]`).remove('class', stylecss).attr('class', 'UNFocus');
        $(`div[id='message'] div[class='col']`).remove('class', 'col').attr('class', 'd-none')
        $(`div[id='message']  div[class='d-none']`).remove('class', 'd-none').attr('class', 'col')
    } else {
		
     const types = fillterfood.split(",").map(t => t.trim());
$(`a[atb=typefood]`)
    .remove('class')
    .attr('class', 'UNFocus');
types.forEach(type => {
    $(`a[id='${type}']`)
        .remove('class')
        .attr('class', stylecss);
});

$(`div[id='message'] div[class='col']`)
    .remove('class')
    .attr('class', 'd-none');
types.forEach(type => {
    $(`div[id='message'] div[class='d-none'][prdtype*='${type}']`)
        .remove('class')
        .attr('class', 'col');
});



/*
$(`a[atb=typefood]`).remove('class', stylecss).attr('class', 'UNFocus');
$(`a[id='${fillterfood}']`).remove('class', 'UNFocus').attr('class', stylecss);
$(`div[id='message'] div[class='col']`).remove('class', 'col').attr('class', 'd-none')
$(`div[id='message']  div[class='d-none'][prdtype='${fillterfood}']`).remove('class', 'd-none').attr('class', 'col')
*/
		
    }


}

function stepfood(mode) {
    if (mode == '2') {
        var maxstep = Number(document.getElementById('maxstep').innerHTML)
        var currentstep = Number(document.getElementById("currentstep").innerHTML) + 1
        const max = Number(document.getElementById('set_maxG' + currentstep).innerHTML)
        const min = Number(document.getElementById('set_minG' + currentstep).innerHTML)
        const allow_dup = Number(document.getElementById('set_allow_duplicateG' + currentstep).innerHTML)



        document.getElementById('maxselect').innerHTML = max




        $(`table[id='TblinFoodsetbody'] tr:visible`).remove('class', '').attr('class', 'd-none')
        $(`table[id='TblinFoodsetbody'] tr[setgroup='${currentstep}']`).remove('class', 'd-none').attr('class', '')
        document.getElementById("currentstep").innerHTML = currentstep

        var sumqty = 0
        $(`table[id='TblinFoodsetbody'] tr[select=1][setgroup=${currentstep}] td[id^=objQTYFoodset]`).each(function () {
            sumqty += parseInt(this.innerHTML, 10);
        });
        if (sumqty >= min && sumqty <= max) {
            document.getElementById('currentselect').innerHTML = sumqty
            $('#btn_NextFoodset').prop('disabled', false);
            $('#btn_previousFoodset').remove('class', 'd-none').attr('class', 'btn btn-secondary');
            if (maxstep == currentstep) {
                $('#btn_NextFoodset').prop('disabled', false).remove('class', 'btn btn-primary').attr('class', 'd-none')
                $('#btn_submitFoodset').remove('class', 'd-none').attr('class', 'btn btn-success').prop('disabled', false)
            }
            $(`table[id='TblinFoodsetbody'] tr[select=1][setgroup=${currentstep}]`).remove('class', '').attr('class', 'table-success')
            $(`table[id='TblinFoodsetbody'] tr[select=0][setgroup=${currentstep}]`).remove('class', '').attr('class', 'table-secondary')
            if (sumqty == 0) {
                $(`table[id='TblinFoodsetbody'] tr[select=0][setgroup=${currentstep}]`).remove('class', '').attr('class', '')

            }
        } else {
            document.getElementById('currentselect').innerHTML = sumqty
            $('#btn_previousFoodset').remove('class', 'd-none').attr('class', 'btn btn-secondary');

            $('#btn_NextFoodset').prop('disabled', true).remove('class', 'd-none').attr('class', 'btn btn-primary')
            $(`table[id='TblinFoodsetbody'] tr[select=1][setgroup=${currentstep}]`).remove('class', '').attr('class', 'table-success')
            $(`table[id='TblinFoodsetbody'] tr[select=0][setgroup=${currentstep}]`).remove('class', '').attr('class', 'table-secondary')
            if (sumqty == 0) {
                $(`table[id='TblinFoodsetbody'] tr[select=0][setgroup=${currentstep}]`).remove('class', '').attr('class', '')

            }
            if (maxstep == currentstep) {

            }
        }

    } else {
        var maxstep = Number(document.getElementById('maxstep').innerHTML)
        var currentstep = (Number(document.getElementById("currentstep").innerHTML) == 2) ? 2 : Number(document.getElementById("currentstep").innerHTML) - 1;
        const max = Number(document.getElementById('set_maxG' + currentstep).innerHTML)
        const min = Number(document.getElementById('set_minG' + currentstep).innerHTML)


        console.log($(`table[id='TblinFoodsetbody'] tr[select=1][setgroup=${currentstep}]`));
        $(`table[id='TblinFoodsetbody'] tr[select=1] td[id^=amount]`).remove('class', 'text-end').attr('class', 'd-none')
        $(`table[id='TblinFoodsetbody'] td[id^=Price]`).remove('class', 'd-none').attr('class', '')
        document.getElementById("stepfoodset").setAttribute('class', 'row')
        document.getElementById("sa_rup_price").setAttribute('class', 'd-none')
        $(`table[id='TblinFoodsetbody']  button[id=btn_UPFoodset]`).remove('class', 'd-none').attr('class', 'btn btn-light')
        $(`table[id='TblinFoodsetbody']  button[id=btn_DownFoodset]`).remove('class', 'd-none').attr('class', 'btn btn-light')
        document.getElementById('maxselect').innerHTML = max
        $(`table[id='TblinFoodsetbody'] tr:visible`).remove('class', '').attr('class', 'd-none')
        $(`table[id='TblinFoodsetbody'] tr[setgroup='${currentstep}']`).remove('class', 'd-none').attr('class', '')
        document.getElementById("currentstep").innerHTML = currentstep

        var sumqty = 0
        $(`table[id='TblinFoodsetbody'] tr[select=1][setgroup=${currentstep}] td[id^=objQTYFoodset]`).each(function () {
            sumqty += parseInt(this.innerHTML, 10);
        });
        if (sumqty >= min && sumqty <= max) {
            document.getElementById('currentselect').innerHTML = sumqty
            $('#btn_NextFoodset').prop('disabled', false).remove('class', 'd-none').attr('class', 'btn btn-primary')
            if (currentstep == 2) {
                $('#btn_previousFoodset').prop('disabled', false).remove('class', 'btn btn-secondary').attr('class', 'd-none');
                $('#btn_submitFoodset').remove('class', 'btn btn-success').attr('class', 'd-none').prop('disabled', false)
                $('#btn_sendorderFoodset').remove('class', 'btn btn-success').attr('class', 'd-none')
                $(`table[id='TblinFoodsetbody'] tr[select=1][setgroup=${currentstep}]`).remove('class', '').attr('class', 'table-success')
                $(`table[id='TblinFoodsetbody'] tr[select=0][setgroup=${currentstep}]`).remove('class', '').attr('class', 'table-secondary')
            } else if (maxstep == currentstep) {

                $('#btn_NextFoodset').prop('disabled', false).remove('class', 'btn btn-primary').attr('class', 'd-none')
                $('#btn_submitFoodset').remove('class', 'd-none').attr('class', 'btn btn-success')
                $('#btn_sendorderFoodset').remove('class', 'btn btn-success').attr('class', 'd-none')
                $(`table[id='TblinFoodsetbody'] tr[select=1][setgroup=${currentstep}]`).remove('class', '').attr('class', 'table-success')
                $(`table[id='TblinFoodsetbody'] tr[select=0][setgroup=${currentstep}]`).remove('class', '').attr('class', 'table-secondary')
            } else {

                $('#btn_NextFoodset').prop('disabled', false).remove('class', 'd-none').attr('class', 'btn btn-primary')
                $('#btn_submitFoodset').remove('class', 'btn btn-success').attr('class', 'd-none')
                $('#btn_sendorderFoodset').remove('class', 'btn btn-success').attr('class', 'd-none')
                $(`table[id='TblinFoodsetbody'] tr[select=1][setgroup=${currentstep}]`).remove('class', '').attr('class', 'table-success')
                $(`table[id='TblinFoodsetbody'] tr[select=0][setgroup=${currentstep}]`).remove('class', '').attr('class', 'table-secondary')
            }

        } else {
            document.getElementById('currentselect').innerHTML = sumqty
            if (currentstep == 2) {
                $('#btn_previousFoodset').prop('disabled', false).remove('class', 'btn btn-secondary').attr('class', 'd-none');
                $('#btn_NextFoodset').prop('disabled', true).remove('class', 'd-none').attr('class', 'btn btn-primary');
                $('#btn_submitFoodset').remove('class', 'btn btn-success').attr('class', 'd-none')
                $('#btn_sendorderFoodset').remove('class', 'btn btn-success').attr('class', 'd-none')
            }
        }

    }

}
function addfoodset(vfcode, curentgroup, mode) {
    const min = Number(document.getElementById('set_minG' + curentgroup).innerHTML)
    const max = Number(document.getElementById('set_maxG' + curentgroup).innerHTML)
    const allow_dup = Number(document.getElementById('set_allow_duplicateG' + curentgroup).innerHTML)
    var maxstep = Number(document.getElementById('maxstep').innerHTML)
    var currentstep = Number(document.getElementById("currentstep").innerHTML)

    if (mode == '1') {

        document.getElementById('objQTYFoodset' + vfcode).innerHTML = Number(document.getElementById('objQTYFoodset' + vfcode).innerHTML) + 1
        document.getElementById('objFoodset' + vfcode).setAttribute('select', '1')
        var sumqty = 0
        $(`table[id='TblinFoodsetbody'] tr[select=1][setgroup=${curentgroup}] td[id^=objQTYFoodset]`).each(function () {
            sumqty += parseInt(this.innerHTML, 10);
        });
        $(`table[id='TblinFoodsetbody'] tr[select=1][setgroup=${curentgroup}]`).remove('class', '').attr('class', 'table-success')

        if (sumqty >= min && sumqty <= max) {

            $(`table[id='TblinFoodsetbody'] tr[select=0][setgroup=${curentgroup}]`).remove('class', '').attr('class', 'table-secondary')
            $('#btn_NextFoodset').prop('disabled', false);
            $(`table[id='TblinFoodsetbody'] tr[setgroup=${curentgroup}] button[id=btn_UPFoodset]`).prop('disabled', true)
            $(`table[id='TblinFoodsetbody'] tr[select=0][setgroup=${curentgroup}] button[id=btn_DownFoodset]`).prop('disabled', true)
            $(`table[id='TblinFoodsetbody'] tr[select=1][setgroup=${curentgroup}]`).remove('class', '').attr('class', 'table-success')
            if (maxstep == currentstep) {
                $('#btn_NextFoodset').prop('disabled', false).remove('class', 'btn btn-primary').attr('class', 'd-none')
                $('#btn_submitFoodset').remove('class', 'd-none').attr('class', 'btn btn-success').prop('disabled', false)
                $(`table[id='TblinFoodsetbody'] tr[select=1][setgroup=${curentgroup}]`).remove('class', '').attr('class', 'table-success')
            }
        } else {
            if (allow_dup == 1) {

            } else {
                $(`table[id='TblinFoodsetbody'] tr[id='objFoodset${vfcode}'][select=1] button[id=btn_UPFoodset]`).prop('disabled', true)
            }
        }
        document.getElementById('currentselect').innerHTML = sumqty
    } else {
        document.getElementById('objQTYFoodset' + vfcode).innerHTML = (document.getElementById('objQTYFoodset' + vfcode).innerHTML == '0') ? '0' : Number(document.getElementById('objQTYFoodset' + vfcode).innerHTML) - 1
        var sumqty = 0
        if (document.getElementById('objQTYFoodset' + vfcode).innerHTML == '0') {
            document.getElementById('objFoodset' + vfcode).setAttribute('select', '0')
        }
        var sumqty = 0
        $(`table[id='TblinFoodsetbody'] tr[select=1][setgroup=${curentgroup}] td[id^=objQTYFoodset]`).each(function () {
            sumqty += parseInt(this.innerHTML, 10);
        });

        if (sumqty >= min) {

        } else {
            $(`table[id='TblinFoodsetbody'] tr[setgroup=${curentgroup}] button[id=btn_UPFoodset]`).prop('disabled', false)
            $(`table[id='TblinFoodsetbody'] tr[setgroup=${curentgroup}] button[id=btn_DownFoodset]`).prop('disabled', false)
            $('#btn_NextFoodset').prop('disabled', true);
            $('#btn_submitFoodset').prop('disabled', true);

            $(`table[id='TblinFoodsetbody'] tr[select=0][setgroup=${curentgroup}]`).remove('class', 'table-secondary').attr('class', '')
        }
        document.getElementById('currentselect').innerHTML = sumqty

    }

}
function validateorder(mode) {
    var Lang = getCookielength('Lang');
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    var TableCode = new TextDecoder().decode(base64ToBytes(getCookielength('TableCode')));
    var brandname = getCookielength('brandname');
    $(`table[id='TblinFoodsetbody'] tr[select=1] td[id^=amount]`).remove('class', 'd-none').attr('class', 'text-end')
    $(`table[id='TblinFoodsetbody'] td[id^=Price]`).remove('class', '').attr('class', 'd-none')
    if (mode == '1') {
        var currentstep = Number(document.getElementById("currentstep").innerHTML) + 1
        document.getElementById("currentstep").innerHTML = currentstep
        document.getElementById("stepfoodset").setAttribute('class', 'd-none')
        document.getElementById("sa_rup_price").setAttribute('class', 'row')
        $(`table[id='TblinFoodsetbody'] tr:visible`).remove('class', '').attr('class', 'd-none')
        $(`table[id='TblinFoodsetbody'] tr[select=1]`).remove('class', 'd-none').attr('class', '')
        $(`table[id='TblinFoodsetbody']  button[id=btn_UPFoodset]`).remove('class', 'btn btn-light').attr('class', 'd-none')
        $(`table[id='TblinFoodsetbody']  button[id=btn_DownFoodset]`).remove('class', 'btn btn-light').attr('class', 'd-none')
        $('#btn_submitFoodset').remove('class', 'btn btn-success').attr('class', 'd-none')
        $('#btn_sendorderFoodset').remove('class', 'd-none').attr('class', 'btn btn-success')
        var sumPrice = 0.00
        $(`table[id='TblinFoodsetbody'] tr[select=1] td[id^=Price]`).each(function () {
            let price = parseFloat($(this).text().replace(/[^\d.]/g, '')); // Remove non-numeric characters
            if (!isNaN(price)) {
                sumPrice += price;
            }
        });
        document.getElementById("totalprice").innerHTML = '฿' + sumPrice.toFixed(2)
    } else {
        var vfcode = ''
        let thisid = ''

        $(`table[id='TblinFoodsetbody'] tr[select=1]`).each(function () {
            let q = $(this).children(`td`).eq(0).text()
            let qty = $(`table[id='TblinFoodsetbody'] tr[select=1] td[id='objQTYFoodset${q}']`).html()
            vfcode += q + '|' + qty + `,`; // Index starts from 0
            thisid = $(this).children('td').eq(1).text(); // Index starts from 0
        });


        $.post("/Action/Sendorderfoodset", { thisid: thisid, vfcode: vfcode, outletcode: outlet, Tablecode: TableCode, language: Lang, brandname: brandname }, function (data) {
            const objs = JSON.parse(data)
            for (let key in objs) {
                if (objs.hasOwnProperty(key)) {
                    const value = objs[key];
                   
                    document.getElementById("tblorderbody").innerHTML += `
                      <tr id="obj`+ value["Fcode"] + `" >
                                        <td class="d-none" id="`+ value["FFcode"] + `">` + value["FFcode"] + `</td>
                                        <td>`+ value["product_name"] + `</td>
                                        <td><button type="button" class="btn btn-light" id="btn_Down" onclick="addQTY('`+ value["Fcode"] + `','0')"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dash-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8"/></svg></button></td>
                                        <td id="objQTY`+ value["Fcode"] + `">` + value["QTY"] + `</td>
                                        <td><button type="button" class="btn btn-light" id="btn_UP" onclick="addQTY('`+ value["Fcode"] + `','1')"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-plus-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M8 4a.5.5 0 0 1 .5.5v3h3a.5.5 0 0 1 0 1h-3v3a.5.5 0 0 1-1 0v-3h-3a.5.5 0 0 1 0-1h3v-3A.5.5 0 0 1 8 4"/></svg></button></td>
                                         <td><button type="button" class="btn btn-light" id="btn_Down" onclick="addQTY('`+ value["Fcode"] + `','4')" ><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-trash3" viewBox="0 0 16 16"><path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/></svg></button></td>
                                        </tr>`;
                }
            }
        });
        $('#btn_sendorderFoodset').remove('class', 'btn btn-success').attr('class', 'd-none')
        $('#FoodsetModal').modal('hide');
        document.getElementById('Countorder').innerHTML = Number(document.getElementById('Countorder').innerHTML) + 1
        $(`table[id='TblinFoodsetbody'] tr[select=1] td[id^=amount]`).remove('class', 'text-end').attr('class', 'd-none')
    }

}
function bill() {
    document.getElementById('Qcbill').setAttribute('class', 'd-none')
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    var Tablecode = new TextDecoder().decode(base64ToBytes(getCookielength('TableCode')));
    var Lang = getCookielength('Lang');
    $.post("/Action/calbill", { OutletCode: outlet, Tablecode: Tablecode, language: Lang, replace_CMD:""}, function (data) {
        const objs = JSON.parse(data)
       
        if (objs["status"] == 'true') {
            for (let key in objs["obj_listH"]) {
                if (objs["obj_listH"].hasOwnProperty(key)) {
                    const value = objs["obj_listH"][key];
                    document.getElementById('_table').innerHTML = 'Table : ' + Tablecode
                    document.getElementById('SubTotal').innerHTML = value["SCTotalPrice"]
                    document.getElementById('Servicecharge').innerHTML = value["SCTotalServiceCharge"]
                    document.getElementById('TotalDiscount').innerHTML = value["SCTotalDiscount"]
                    document.getElementById('pdisbath').innerHTML = '00.00'
                    document.getElementById('vat').innerHTML = value["SCBVat"]
                    document.getElementById('BeforeVAT').innerHTML = value["AmountNet"] - value["SCBVat"]
                    document.getElementById('rounding').innerHTML = value["bill_round"]
                    document.getElementById('pcharge').innerHTML = 'ServiceCharge ' + value["pserv"] + '%';
                    document.getElementById('pdis').innerHTML = 'Discount ' + value["pdisc"] + '%';
                    document.getElementById('AmountNet').innerHTML = value["AmountNet"]
                    document.getElementById('pvat').innerHTML = 'VAT ' + value["pvat"] + '%';
                    document.getElementById('pdisbath').innerHTML = value["SCPdiscbaht"]
                    document.getElementById('BDiscount').innerHTML = value["SCBdisc"];



                    // === Merchant Credentials ===
                    var merchantId = "SIT";
                    var merchantPassword = "sit12345";
                    var paymentId = "pay_" + value["timeStamp"];
                    var orderNumber = "IJKLMN";
                    var paymentDesc = "Test";
                    var merchantName = "Merchant A";
                    var returnUrl = window.location.origin + "/Action/response_payment";
                    var callbackUrl = window.location.origin + "/Action/response_payment";
                    var merchantTermsUrl = "http://merchA.merchdomain.com/terms.html";
                    var currency = "THB";
                    var customerIP = "";
                    var customerName = "Jason";
                    var customerEmail = "Jasonabc@gmail.com";
                    var customerPhone = "60121235678";
                    var amount = value["AmountNet"];
                    var languageCode = "th";
                    var pageTimeout = "780";
                    var merchantApprovalURL = "";
                    var merchantUnApprovalURL = "";
                    var cardNo = "";
                    var token = "";
                    var recurringCriteria = "";
                    var hashInput = merchantPassword + merchantId + paymentId + returnUrl + merchantApprovalURL + merchantUnApprovalURL + callbackUrl + amount + currency + customerIP + pageTimeout + cardNo + token + recurringCriteria;
                    sha256Uppercase(hashInput).then(hash => {
                        hashValue = hash
                        document.getElementById('HashValue').value = hash;
                    });

                    document.getElementById('ServiceID').value = merchantId;
                    document.getElementById('PaymentID').value = paymentId;
                    document.getElementById('OrderNumber').value = orderNumber;
                    document.getElementById('PaymentDesc').value = paymentDesc;
                    document.getElementById('MerchantName').value = merchantName;
                    document.getElementById('MerchantReturnURL').value = returnUrl;
                    document.getElementById('MerchantCallbackURL').value = callbackUrl;
                    document.getElementById('CurrencyCode').value = currency;
                    document.getElementById('CustIP').value = customerIP;
                    document.getElementById('CustName').value = customerName;
                    document.getElementById('CustEmail').value = customerEmail;
                    document.getElementById('CustPhone').value = customerPhone;
                    document.getElementById('Amount').value = amount;
                    document.getElementById('MerchantTermsURL').value = merchantTermsUrl;
                    document.getElementById('LanguageCode').value = languageCode;
                    document.getElementById('PageTimeout').value = pageTimeout;
                }
            }
            document.getElementById("tblOrderSummarybody").innerHTML=''
            for (let key in objs["obj_listD"]) {
                if (objs["obj_listD"].hasOwnProperty(key)) {
                    const value = objs["obj_listD"][key];
                    var status = "";
                    let color = "";
                    switch (value["Orderstatus"]) {
                        case "Finished":
                            color = "text-success"
                            status = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-check-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="m10.97 4.97-.02.022-3.473 4.425-2.093-2.094a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05"/></svg>`;
                            break;
                        case "Canceled":
                            color = "text-dander"
                            status = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-circle" viewBox="0 0 16 16"><path d="M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"/><path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708"/></svg>`;
                            break;
                        default:
                            color = "text-warning"
                            status = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-clock-history" viewBox="0 0 16 16"><path d="M8.515 1.019A7 7 0 0 0 8 1V0a8 8 0 0 1 .589.022zm2.004.45a7 7 0 0 0-.985-.299l.219-.976q.576.129 1.126.342zm1.37.71a7 7 0 0 0-.439-.27l.493-.87a8 8 0 0 1 .979.654l-.615.789a7 7 0 0 0-.418-.302zm1.834 1.79a7 7 0 0 0-.653-.796l.724-.69q.406.429.747.91zm.744 1.352a7 7 0 0 0-.214-.468l.893-.45a8 8 0 0 1 .45 1.088l-.95.313a7 7 0 0 0-.179-.483m.53 2.507a7 7 0 0 0-.1-1.025l.985-.17q.1.58.116 1.17zm-.131 1.538q.05-.254.081-.51l.993.123a8 8 0 0 1-.23 1.155l-.964-.267q.069-.247.12-.501m-.952 2.379q.276-.436.486-.908l.914.405q-.24.54-.555 1.038zm-.964 1.205q.183-.183.35-.378l.758.653a8 8 0 0 1-.401.432z"/><path d="M8 1a7 7 0 1 0 4.95 11.95l.707.707A8.001 8.001 0 1 1 8 0z"/><path d="M7.5 3a.5.5 0 0 1 .5.5v5.21l3.248 1.856a.5.5 0 0 1-.496.868l-3.5-2A.5.5 0 0 1 7 9V3.5a.5.5 0 0 1 .5-.5"/></svg>`;
                    }
                    document.getElementById("tblOrderSummarybody").innerHTML += `
                                            <tr>
                                                <td class="text-start">`+ value["product_name"] + `</td>
                                                <td>`+ value["SDQTY"] + `</td>
                                                <td class="text-end">`+ value["SDPrice"] + `</td>
                                                <td class="`+ color +`">`+ status + `</td>
                                            </tr>`
                }
            }
        } else {
            window.location.href = `/Error/Tablelock`;
        }
    });
}
function alertprice(fcode, vfcode, imgpath, productElement) {
    document.getElementById('btn_alert_submitPrice').setAttribute('onclick', `orderprd('` + fcode + `','` + vfcode + `','` + imgpath + `','')`)
    $('#alertModalPrice').modal('show');
}
function billpayment() {
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    var Tablecode = new TextDecoder().decode(base64ToBytes(getCookielength('TableCode')));
    window.location.href = `/Home/billpayment/?OutletCode=${outlet}&Tablecode=${Tablecode}`
}
function calbill(OutletCode, Tablecode) {
    var Lang = getCookielength('Lang');
    $.post("/Action/calbill", { OutletCode: OutletCode, Tablecode: Tablecode, language: Lang, replace_CMD: "" }, function (data) {
        const objs = JSON.parse(data)
        if (objs["status"] == 'true') {
            for (let key in objs["obj_listH"]) {
                if (objs["obj_listH"].hasOwnProperty(key)) {
                    const value = objs["obj_listH"][key];
                    document.getElementById("table_price").innerHTML = ''
                    document.getElementById("table_price").innerHTML = '฿' + value["AmountNet"]//_price
                    document.getElementById("_price").innerHTML = ''
                    document.getElementById("_price").innerHTML = '฿' + value["AmountNet"]
                }
            } 
        }
    });
}





