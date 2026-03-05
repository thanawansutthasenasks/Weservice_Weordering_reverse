const timeout = 7200000;
var Lang = getCookielength('Lang');
var currentTxnId = "";
var currentOutlet = "";
try {
    var encodedOutlet = getCookielength('outlet');
    if (encodedOutlet && encodedOutlet !== "") {
        currentOutlet = new TextDecoder().decode(base64ToBytes(encodedOutlet)).toUpperCase();
    } else {
        currentOutlet = "TEST";
    }
} catch (e) {
    console.log("ไม่สามารถดึงรหัสสาขาได้: ", e);
    currentOutlet = "TEST";
}
$(document).ready(function () {



    translater(Lang)
    getcolorbrand()


});

window.onload = (event) => {


    var param = window.location.search.substring(1);
    if (param == "") {
        window.location.href = `/Error/`;

    } else {



        var suburl = param.split("&");
        var subdata = suburl[0].split("=");
        var subdata2 = suburl[1].split("=");
        var botton = document.getElementById('divbtnbill');




        if (subdata[0].toLowerCase() == "outletcode") {
            if (subdata[1] != "") {
                if (subdata2[0] == "Tablecode") {
                    if (subdata2[1] != "") {


                       // alert('start call ');
                        $.post("/Action/calbill", { OutletCode: subdata[1], Tablecode: subdata2[1], language: Lang, replace_CMD:""}, function (data) {
                            const objs = JSON.parse(data)

                           // alert('return ' + objs);

                            if (objs["payment_allow"] == false) {

                                //botton.setAttribute('class', 'd-none')
                                document.getElementById('obj_allow_payment').setAttribute('class','row')
                            } else {
                                document.getElementById('obj_allow_payment').setAttribute('class', 'd-none')
                                botton.setAttribute('class', 'd-grid gap-2')
                            }
                            if (objs["status"] == 'true') {
                               
                                for (let key in objs["obj_listH"]) {
                                    if (objs["obj_listH"].hasOwnProperty(key)) {
                                        const value = objs["obj_listH"][key];
                                        document.getElementById('_table').innerHTML = 'Table : ' + subdata2[1]
                                        document.getElementById('SubTotal').innerHTML = value["SCTotalPrice"]
                                        document.getElementById('Servicecharge').innerHTML = value["SCTotalServiceCharge"]
                                        document.getElementById('TotalDiscount').innerHTML = value["SCTotalDiscount"]
                                        document.getElementById('pdisbath').innerHTML = '00.00'
                                        document.getElementById('vat').innerHTML = value["SCBVat"]
                                        document.getElementById('BeforeVAT').innerHTML = value["beforevat"]
                                        document.getElementById('rounding').innerHTML = value["bill_round"]
                                        document.getElementById('pcharge').innerHTML = 'ServiceCharge ' + value["pserv"] + '%';
                                        document.getElementById('pdis').innerHTML = 'Discount ' + value["pdisc"] +'%';
                                        document.getElementById('AmountNet').innerHTML = value["AmountNet"]
                                        document.getElementById('pvat').innerHTML = 'VAT ' + value["pvat"] + '%';
                                        document.getElementById('BDiscount').innerHTML = value["SCBdisc"];
                                       
                                        document.getElementById('pdisbath').innerHTML = value["SCPdiscbaht"];//
                                        




                                        // === Merchant Credentials ===
                                        var merchantId = "SIT";
                                        var merchantPassword = "sit12345"; 
                                        var paymentId = "pay_" + value["timeStamp"];
                                        var orderNumber = "IJKLMN";
                                        var paymentDesc = "Test";
                                        var merchantName = "Merchant A";
                                        var returnUrl = window.location.origin +"/Action/response_payment";
                                        var callbackUrl = window.location.origin +"/Action/Callback_payment";
                                        var merchantTermsUrl = "http://merchA.merchdomain.com/terms.html";
                                        var currency = "THB";
                                        var customerIP = "";
                                        var customerName = "Jason";
                                        var customerEmail = "Jasonabc@gmail.com";
                                        var customerPhone = "60121235678";
                                        var amount = value["total"];
                                        var languageCode = "th";
                                        var pageTimeout = "780";
                                        var merchantApprovalURL = "";
                                        var merchantUnApprovalURL = "";
                                        var cardNo = "";
                                        var token = "";
                                        var recurringCriteria = "";
                                        var hashInput = merchantPassword+merchantId+paymentId+returnUrl+merchantApprovalURL+merchantUnApprovalURL+callbackUrl+amount+currency+customerIP+pageTimeout+cardNo+token+recurringCriteria;
                                        sha256Uppercase(hashInput).then(hash => {
                                            hashValue = hash
                                            //console.log(hash);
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
                                                    case "Preparing":
                                                        color = "text-warning"
                                                        status = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-clock-history" viewBox="0 0 16 16"> <path d="M8.515 1.019A7 7 0 0 0 8 1V0a8 8 0 0 1 .589.022zm2.004.45a7 7 0 0 0-.985-.299l.219-.976q.576.129 1.126.342zm1.37.71a7 7 0 0 0-.439-.27l.493-.87a8 8 0 0 1 .979.654l-.615.789a7 7 0 0 0-.418-.302zm1.834 1.79a7 7 0 0 0-.653-.796l.724-.69q.406.429.747.91zm.744 1.352a7 7 0 0 0-.214-.468l.893-.45a8 8 0 0 1 .45 1.088l-.95.313a7 7 0 0 0-.179-.483m.53 2.507a7 7 0 0 0-.1-1.025l.985-.17q.1.58.116 1.17zm-.131 1.538q.05-.254.081-.51l.993.123a8 8 0 0 1-.23 1.155l-.964-.267q.069-.247.12-.501m-.952 2.379q.276-.436.486-.908l.914.405q-.24.54-.555 1.038zm-.964 1.205q.183-.183.35-.378l.758.653a8 8 0 0 1-.401.432z"/> <path d="M8 1a7 7 0 1 0 4.95 11.95l.707.707A8.001 8.001 0 1 1 8 0z"/>  <path d="M7.5 3a.5.5 0 0 1 .5.5v5.21l3.248 1.856a.5.5 0 0 1-.496.868l-3.5-2A.5.5 0 0 1 7 9V3.5a.5.5 0 0 1 .5-.5"/></svg>`;
                                                        break;
                                                    case "Preorder":
                                                        color = "text-dark"
                                                        status = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dash-circle-dotted" viewBox="0 0 16 16"> <path d="M8 0q-.264 0-.523.017l.064.998a7 7 0 0 1 .918 0l.064-.998A8 8 0 0 0 8 0M6.44.152q-.52.104-1.012.27l.321.948q.43-.147.884-.237L6.44.153zm4.132.271a8 8 0 0 0-1.011-.27l-.194.98q.453.09.884.237zm1.873.925a8 8 0 0 0-.906-.524l-.443.896q.413.205.793.459zM4.46.824q-.471.233-.905.524l.556.83a7 7 0 0 1 .793-.458zM2.725 1.985q-.394.346-.74.74l.752.66q.303-.345.648-.648zm11.29.74a8 8 0 0 0-.74-.74l-.66.752q.346.303.648.648zm1.161 1.735a8 8 0 0 0-.524-.905l-.83.556q.254.38.458.793l.896-.443zM1.348 3.555q-.292.433-.524.906l.896.443q.205-.413.459-.793zM.423 5.428a8 8 0 0 0-.27 1.011l.98.194q.09-.453.237-.884zM15.848 6.44a8 8 0 0 0-.27-1.012l-.948.321q.147.43.237.884zM.017 7.477a8 8 0 0 0 0 1.046l.998-.064a7 7 0 0 1 0-.918zM16 8a8 8 0 0 0-.017-.523l-.998.064a7 7 0 0 1 0 .918l.998.064A8 8 0 0 0 16 8M.152 9.56q.104.52.27 1.012l.948-.321a7 7 0 0 1-.237-.884l-.98.194zm15.425 1.012q.168-.493.27-1.011l-.98-.194q-.09.453-.237.884zM.824 11.54a8 8 0 0 0 .524.905l.83-.556a7 7 0 0 1-.458-.793zm13.828.905q.292-.434.524-.906l-.896-.443q-.205.413-.459.793zm-12.667.83q.346.394.74.74l.66-.752a7 7 0 0 1-.648-.648zm11.29.74q.394-.346.74-.74l-.752-.66q-.302.346-.648.648zm-1.735 1.161q.471-.233.905-.524l-.556-.83a7 7 0 0 1-.793.458zm-7.985-.524q.434.292.906.524l.443-.896a7 7 0 0 1-.793-.459zm1.873.925q.493.168 1.011.27l.194-.98a7 7 0 0 1-.884-.237zm4.132.271a8 8 0 0 0 1.012-.27l-.321-.948a7 7 0 0 1-.884.237l.194.98zm-2.083.135a8 8 0 0 0 1.046 0l-.064-.998a7 7 0 0 1-.918 0zM4.5 7.5a.5.5 0 0 0 0 1h7a.5.5 0 0 0 0-1z"/></svg>`;
                                                        break;
                                                    default:
                                                }
                                                document.getElementById("tblOrderSummarybody").innerHTML += `
                                            <tr>
                                                <td class="text-start">`+ value["product_name"] + `</td>
                                                <td>`+ value["SDQTY"] + `</td>
                                                <td class="text-end">`+ value["SDPrice"] + `</td>
                                                <td class="`+ color + `">` + status + `</td>
                                            </tr>`
                                            }

                                        }

                                        for (let key in objs["obj_listDiscount"]) {
                                            const value = objs["obj_listDiscount"][key];
                                            document.getElementById("discount_detail").innerHTML += `
                                            <p class="d-flex justify-content-between"> -`+ value["disc_name"] +`</p>`
                                           

                                        }
                                    }
                                }
                              
                            } else {
                                window.location.href = `/Error/Tablelock`;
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
}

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


function req_pay(paytype) {
    //recheck
    alert('req_pay' + paytype);
    // ฟังก์ชันนี้ถูกเรียกตอนกดปุ่มหน้าแรก เพื่อเตรียมเปิด Modal
    console.log("ลูกค้าเลือกช่องทาง: " + paytype);

    if (currentTxnId !== "") {
        console.log("พบ QR Code เดิมที่ค้างอยู่ รอให้ลูกค้ากด Check");
        return;
    }

    // ถ้ายังไม่มี QR ให้ทำแบบเดิมคือเคลียร์หน้าจอเตรียมพร้อม
    document.getElementById("qrcode").innerHTML = "";

    // คืนค่าข้อความปุ่ม Check ให้กลับเป็นเหมือนเดิม
    var btnCheck = document.getElementById("btnCheckStatus");
    if (btnCheck) btnCheck.innerHTML = "Check";
}


function bill(paytype) {
    if (currentTxnId !== "") {
        console.log("ป้องกันการสร้าง QR ซ้ำ! ใช้รหัสเดิม: " + currentTxnId);
        return;
    }
    // 1. ดึงยอดเงินหน้าจอมาจัดการ
    var amtnet = document.getElementById('AmountNet').innerHTML;
    var cleanAmount = amtnet.replace(/,/g, '');
    var formattedAmount = parseFloat(cleanAmount).toFixed(2);

    formattedAmount = "1.00";

    // โชว์ให้ลูกค้ารู้ว่ากำลังขอ QR จากธนาคาร
    document.getElementById("qrcode").innerHTML = "<p class='text-primary mt-4'>กำลังสร้าง QR Code...</p>";

    // 2. ยิง API ไปหา PHP ของระบบ Payment โดยตรง
    var phpEndpoint = "https://payment.weordering.com/kpay/index.php";

    $.get(phpEndpoint, {
        tag: 'gen',
        amount: formattedAmount,
        outletcode: currentOutlet
    }, function (response) {

        // เช็กเผื่อกรณี PHP ตอบมาเป็น Text ให้แปลงเป็น JSON Object
        var resData = typeof response === 'string' ? JSON.parse(response) : response;

        if (resData.status === "success" && resData.qrCode) {
            currentTxnId = resData.txnId;
            // ล้างรูปเก่า และวาดรูป QR ใหม่
            document.getElementById("qrcode").innerHTML = "";
            new QRCode(document.getElementById("qrcode"), {
                text: resData.qrCode,
                width: 200,
                height: 200,
                colorDark: "#000000",
                colorLight: "#ffffff",
                correctLevel: QRCode.CorrectLevel.M
            });

            console.log("QR Code สร้างสำเร็จ รหัสอ้างอิงบิลคือ: ", resData.txnId);

        } else {
            alert("เกิดข้อผิดพลาดจาก Payment Server: " + resData.message);
            document.getElementById("qrcode").innerHTML = "<p class='text-danger'>ไม่สามารถสร้าง QR Code ได้</p>";
        }

    }).fail(function () {
        alert("ไม่สามารถติดต่อเซิร์ฟเวอร์ payment.weordering.com ได้");
        document.getElementById("qrcode").innerHTML = "<p class='text-danger'>เชื่อมต่อเซิร์ฟเวอร์ล้มเหลว</p>";
    });
}

function checkPaymentStatus() {
    if (!currentTxnId) {
        alert("กรุณาสร้าง QR Code ก่อนกดเช็กสถานะ");
        return;
    }

    var phpEndpoint = "https://payment.weordering.com/kpay/index.php";

    var btnCheck = document.getElementById("btnCheckStatus");
    if (btnCheck) btnCheck.innerHTML = "กำลังตรวจสอบ...";

    $.get(phpEndpoint, {
        tag: 'inq',
        origPartnerTxnUid: currentTxnId,
        outletcode: currentOutlet
    }, function (response) {

        var resData = typeof response === 'string' ? JSON.parse(response) : response;
        if (btnCheck) btnCheck.innerHTML = "เช็กสถานะการจ่ายเงิน";

        if (resData.status === "success") {
            if (resData.payment_status === "PAID") {
                alert("ชำระเงินสำเร็จเรียบร้อย!");

                // สั่งปิดหน้าต่าง QR
                $('#exampleModal').modal('hide');

                // พาไปหน้าบิลสำเร็จ
                window.location.href = "/Home/billsuccess?invoices=INV_SUCCESS&language=" + Lang;
            } else {
                var currentBankStatus = resData.kbank_txn_status || resData.kbank_code || "รอการชำระเงิน";
                alert("สถานะ: ยอดเงินยังไม่เข้า\n(สถานะธนาคาร: " + currentBankStatus + ")\nกรุณาลองเช็กใหม่อีกครั้ง");
            }
        } else {
            alert("เกิดข้อผิดพลาด: " + resData.message);
        }
    }).fail(function () {
        if (btnCheck) btnCheck.innerHTML = "เช็กสถานะการจ่ายเงิน";
        alert("ไม่สามารถติดต่อเซิร์ฟเวอร์ตรวจสอบยอดได้");
    });
}

function billx(paytype) {






    var amtnet = document.getElementById('AmountNet').innerHTML;
    //alert('pay: ' + amtnet + ':' + paytype);




    try {


    var $img = $('#img_qrcode');
        var vsrc = 'https://api.weordering.com/create_qrcode.php?qr=xxx';
    $img.attr('src', vsrc);




     /*   $.post("https://payment.weordering.com/api.php", { outletcode: 'S01' }, function (data) {

            alert(data);

        });
*/

    } catch (e) {

        alert("error"+e);
    }




 /*   $.post("/Action/check_payment", { outletcode: 'S01' }, function (data) {


    $.post("/Action/close_bill", { outletcode: 'S01' }, function (data) {
        var $img = $('#img_qrcode');
        var vsrc = 'https://payment.weordering.com/create_qrcode.php?qr=' + data;
        $img.attr('src', vsrc);

        $.post("/Action/check_payment", { outletcode: 'S01' }, function (data) {
            alert("check payment " + data);

            $.post("/Action/send_member_api", { outletcode: 'S01' }, function (data) {
                alert("return send_member_api " + data);
            });
        });
    });*/


}








