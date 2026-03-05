

 
function translater(lang) {
    var language = (lang == '')? 'TH':lang;
    var dictionary = ""
    $.get("/Action/getdatadic", function (data) {
        const objs = JSON.parse(data)
        dictionary = objs       
      
        var param = window.location.pathname;
        var paramarrval = param.split('/');
        document.cookie = `Lang=${language}; expires=${timeout};path=/`;
        for (let a = 0; a <= paramarrval.length; a++) {
            if (a == 0) {
                if (paramarrval.length > 2) {
                    //vconsole.log(dictionary[paramarrval[1]])
                    const objs = dictionary[paramarrval[1]][paramarrval[2]][language]
                    for (let key in objs) {
                       // console.log(key)
                        if (typeof (document.getElementById(key)) != 'undefined' && document.getElementById(key) != null) {

                            document.getElementById(key).innerHTML = dictionary[paramarrval[1]][paramarrval[2]][language][key]
                        }
                    }

                } else {
                    const objs = dictionary[param][language]
                    for (let key in objs) {
                        //console.log(key)
                        if (typeof (document.getElementById(key)) != 'undefined' && document.getElementById(key) != null) {

                            document.getElementById(key).innerHTML = dictionary[param][language][key]
                        }
                    }
                }
            }
        }
     
        switch (param) {
       
            case "/Home/Order":
                datadic = dictionary
                getproduct()
                setInterval(() => {
                    document.getElementById("time_table").innerHTML = Number(document.getElementById("time_table").innerHTML) - 1;
                    document.getElementById("table_time").innerHTML = Number(document.getElementById("table_time").innerHTML) - 1;
                    if (Number(document.getElementById("time_table").innerHTML) == 5) {


                    } else {
                        if (Number(document.getElementById("time_table").innerHTML) <= 0) {
                           // document.getElementById("time_table").innerHTML = 0;

                        }
                    }
                }, 60000);
                break;
            case "/Home/Landed":
                datadic = dictionary
                getobjMenu()
                setInterval(() => {
                    document.getElementById("time_table").innerHTML = Number(document.getElementById("time_table").innerHTML) - 1;
                    document.getElementById("table_time").innerHTML = Number(document.getElementById("table_time").innerHTML) - 1;
                    if (Number(document.getElementById("time_table").innerHTML) == 5) {
                       

                    } else {
                        if (Number(document.getElementById("time_table").innerHTML) <= 0) {
                           // document.getElementById("time_table").innerHTML = 0;

                        }
                    }
                }, 60000);
                break;
            case "/Home/billsuccess":
                datadic = dictionary
                break;
            default:
           
        }
    });
   

}

function getcolorbrand() {
    var obj1 = document.querySelectorAll('[dynamiccolor]')//dynamiccolor="color"
    var outlet = new TextDecoder().decode(base64ToBytes(getCookielength('outlet')))
    if (outlet == '') {
        if (typeof (document.getElementById('logo_brand')) != 'undefined' && document.getElementById('logo_brand') != null) {
            document.getElementById('logo_brand').src = '/images/icons/logo/bbq.png'
        }
        text = 'Welcome To Sukishi';
        color = "background-color:rgba(176, 0, 0, 1); color: white;"
        obj1.forEach((element) => element.setAttribute("style", color))
    } else {

        var stylecss = ' BBQ';
        var text = '';
        $.post("/Action/getBrandname", { outletcode: outlet }, function (data) {
			
            const objs = JSON.parse(data)
			
			
            for (let key in objs) {
                if (objs.hasOwnProperty(key)) {
                    const value = objs[key];
                    const id = value["brandname"];
                    document.cookie = `brandname=${id}; expires=${timeout};path=/`;
					
					
                    switch (id) {
                        case "BBQ":
                            if (typeof (document.getElementById('logo_brand')) != 'undefined' && document.getElementById('logo_brand') != null) {
                                document.getElementById('logo_brand').src = '/images/icons/logo/l_bbq.png'
                            }
                            if (typeof (document.getElementById('Countorder')) != 'undefined' && document.getElementById('Countorder') != null) {
                                document.getElementById('Countorder').setAttribute('class', 'circle-bbq ')
                            }

                            if (typeof (document.getElementById('_groupnav')) != 'undefined' && document.getElementById('_groupnav') != null) {
                                document.getElementById('_groupnav').setAttribute('class', 'container-fluid groupnav-bbq')
                            }
                             text = 'Welcome To Sukishi';
                            stylecss = ' BBQ'
                            
                            break;
                        case "BBQ-FC":
                            if (typeof (document.getElementById('logo_brand')) != 'undefined' && document.getElementById('logo_brand') != null) {
                                document.getElementById('logo_brand').src = '/images/icons/logo/bbq.png'
                            }
                            if (typeof (document.getElementById('Countorder')) != 'undefined' && document.getElementById('Countorder') != null) {
                                document.getElementById('Countorder').setAttribute('class', 'circle-bbq ')
                            }

                            if (typeof (document.getElementById('_groupnav')) != 'undefined' && document.getElementById('_groupnav') != null) {
                                document.getElementById('_groupnav').setAttribute('class', 'container-fluid groupnav-bbq')
                            }
                             text = 'Welcome To Sukishi';
                            stylecss = ' BBQ'
                         
                            break;
                        case "BGBG":
                            if (typeof (document.getElementById('logo_brand')) != 'undefined' && document.getElementById('logo_brand') != null) {
                                document.getElementById('logo_brand').src = '/images/icons/logo/logo01.png'
                            }
                            if (typeof (document.getElementById('Countorder')) != 'undefined' && document.getElementById('Countorder') != null) {
                                document.getElementById('Countorder').setAttribute('class', 'circle-other ')
                            }
                            if (typeof (document.getElementById('_groupnav')) != 'undefined' && document.getElementById('_groupnav') != null) {
                                document.getElementById('_groupnav').setAttribute('class', 'container-fluid groupnav-bgbg')
                            }
                             text = 'Welcome To Bogeul Bogrill';
                            stylecss = ' BGBG'
                           
                            break;
                        case "KING-SUKI":
                            if (typeof (document.getElementById('logo_brand')) != 'undefined' && document.getElementById('logo_brand') != null) {
                                document.getElementById('logo_brand').src = '/images/icons/logo/sukiking.png'
                            }
                            if (typeof (document.getElementById('Countorder')) != 'undefined' && document.getElementById('Countorder') != null) {
                                document.getElementById('Countorder').setAttribute('class', 'circle-bbq ')
                            }
                            if (typeof (document.getElementById('_groupnav')) != 'undefined' && document.getElementById('_groupnav') != null) {
                                document.getElementById('_groupnav').setAttribute('class', 'container-fluid groupnav-bgbg')
                            }
                            text = 'Welcome To SUKI KING';
                            stylecss = ' BBQ'
                            
                            break;
                        case "KING-BBQ":
                            if (typeof (document.getElementById('logo_brand')) != 'undefined' && document.getElementById('logo_brand') != null) {
                                document.getElementById('logo_brand').src = '/images/icons/logo/bbqking.png'
                            }
                            if (typeof (document.getElementById('Countorder')) != 'undefined' && document.getElementById('Countorder') != null) {
                                document.getElementById('Countorder').setAttribute('class', 'circle-bbq ')
                            }
                            if (typeof (document.getElementById('_groupnav')) != 'undefined' && document.getElementById('_groupnav') != null) {
                                document.getElementById('_groupnav').setAttribute('class', 'container-fluid groupnav-bgbg')
                            }
                            text = 'Welcome To Bar B Q King';
                            stylecss = ' BBQ'
                          
                            break;
                        case "WWC":
                            if (typeof (document.getElementById('logo_brand')) != 'undefined' && document.getElementById('logo_brand') != null) {
                                document.getElementById('logo_brand').src = '/images/icons/logo/wwc.png'
                            }
                            if (typeof (document.getElementById('Countorder')) != 'undefined' && document.getElementById('Countorder') != null) {
                                document.getElementById('Countorder').setAttribute('class', 'circle-other ')
                            }
                             text = 'Welcome To Wawacha';
                            stylecss = ' WWC'
                           
                            break;
                        case "WGG":
                            if (typeof (document.getElementById('logo_brand')) != 'undefined' && document.getElementById('logo_brand') != null) {
                                document.getElementById('logo_brand').src = '/images/icons/logo/WOO.png'
                            }
                            if (typeof (document.getElementById('Countorder')) != 'undefined' && document.getElementById('Countorder') != null) {
                                document.getElementById('Countorder').setAttribute('class', 'circle-other ')
                            }
                             text = 'Welcome To Woogogi';
                            stylecss = ' WGG'
                            
                            break;
                        case "SED":
                            if (typeof (document.getElementById('logo_brand')) != 'undefined' && document.getElementById('logo_brand') != null) {
                                document.getElementById('logo_brand').src = '/images/icons/logobbq.png'
                            }
                            if (typeof (document.getElementById('Countorder')) != 'undefined' && document.getElementById('Countorder') != null) {
                                document.getElementById('Countorder').setAttribute('class', 'circle-other ')
                            }
                             text = 'Welcome To Sukishi';
                            stylecss = ' BBQ'
                           
                            break;
                        default:
							

                            if (typeof (document.getElementById('logo_brand')) != 'undefined' && document.getElementById('logo_brand') != null) {
                                document.getElementById('logo_brand').src = '/images/icons/logo/'+id+'.png'
                           }                            if (typeof (document.getElementById('Countorder')) != 'undefined' && document.getElementById('Countorder') != null) {
                                document.getElementById('Countorder').setAttribute('class', 'circle-other ')
                            }
                            if (typeof (document.getElementById('_groupnav')) != 'undefined' && document.getElementById('_groupnav') != null) {
                                document.getElementById('_groupnav').setAttribute('class', 'container-fluid groupnav-bbq')
                            }
                             text = 'Welcome To Sukishi';
                            stylecss = ' BBQ'
                           
                    }
                }
                break
            }
            if (typeof (document.getElementById('H_brand')) != 'undefined' && document.getElementById('H_brand') != null) {
                document.getElementById('H_brand').innerHTML = text
            }
            obj1.forEach((element) => {
                var classele = element.getAttribute('class');
                classele += stylecss
                element.setAttribute('class', classele)
            })
        });
    }

}












