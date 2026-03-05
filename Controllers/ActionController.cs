using blankproject.Models;

using MqttLib;
using Newtonsoft.Json;
using Newtonsoft.Json.Linq;
using System;
using System.Collections.Generic;
using System.Data;
using System.IO;
using System.Linq;
using System.Net.Http.Headers;
using System.Net.Http;
using System.Text;
using System.Web;
using System.Web.Mvc;
using System.Web.Script.Serialization;
using System.Web.Services.Description;
using static QRCoder.PayloadGenerator;
using System.Threading.Tasks;
using System.Web.WebPages.Html;


namespace Weservice.Controllers
{

    public class ActionController : ShareController
    {
        public static IMqtt client;


        List<cart> listcart = new List<cart>();
        List<prdinfo> listprd = new List<prdinfo>();

        public static bool tablestatus(string tablecode, string outletcode)
        {
            var cmd = StandardLIB.getcmd("table_status").Replace("{Tablecode}", tablecode);
            DataTable DT = new DataTable();
            DT = StandardLIB.runcmd(cmd, outletcode);
            var Tablestatus = DT.AsEnumerable().Select(row => row.Field<int>("Tablestatus")).FirstOrDefault();
            var TableReserve = DT.AsEnumerable().Select(row => row.Field<int>("TableReserve")).FirstOrDefault();
            if (Tablestatus != 0 && TableReserve == 0)
            {
                return true;
            }
            else
            {
                return false;
            }
        }

        [HttpPost]
        public string Orders(string reqid, string outletcode, string username)

        {
            var json = "";
            if (string.IsNullOrEmpty(reqid) || string.IsNullOrEmpty(outletcode))
            {
                return json;
            }
            else
            {


                var cmd = StandardLIB.getcmd("Gettable").Replace("{reqid}", reqid).Replace("{CustomerID}", username);
                DataTable DT = new DataTable();
                DT = StandardLIB.runcmd(cmd, outletcode);
                json = JsonConvert.SerializeObject(DT);
                return json;
            }
        }
        [HttpPost]
        public string prdnType(string table_tag, string outletcode, string reff, string language, string brandname)
        {
            var json = "";
            if (string.IsNullOrEmpty(table_tag))
            {
                return json;
            }
            else
            {
                var sb = new StringBuilder();
                var cmd = StandardLIB.getcmd("Getprdtype").Replace("{table_tag}", table_tag).Replace("{language}", language);
                DataTable DT = new DataTable();
                DT = StandardLIB.runcmd(cmd, outletcode);
                json = JsonConvert.SerializeObject(DT);
                sb.Append(@"{""type"" : " + json + ",");
                var jsonprd = "";

                var cmds = StandardLIB.getcmd("getproduct").Replace("{table_tag}", table_tag).Replace("{OutletCode}", outletcode.ToUpper()).Replace("{tag_foodtype}", "All").Replace("{language}", language).Replace("{reqid}", reff);
                DataTable DTs = new DataTable();
                DTs = StandardLIB.runcmd(cmds, outletcode);
                foreach (DataRow dtRow in DTs.Rows)
                {
                    var path = @"/images/product_img/" + dtRow["Fcode"].ToString() + ".jpg";

                    var prdinfo = new prdinfo();
                    prdinfo.VFcode = dtRow["VFcode"].ToString();
                    prdinfo.Fcode = dtRow["Fcode"].ToString();
                    prdinfo.imgpath = StandardLIB.findimg(path, brandname);
                    prdinfo.product_name = dtRow["product_name"].ToString();
                    prdinfo.tag_foodtype = dtRow["tag_foodtype"].ToString();
                    prdinfo.FPriceSell = dtRow["FPriceSell"].ToString();
                    prdinfo.remark = dtRow["remark"].ToString();
                    listprd.Add(prdinfo);


                }
                jsonprd = JsonConvert.SerializeObject(listprd);
                sb.Append(@"""prd"" : " + jsonprd + "}");

                var aq = sb.ToString();
                return aq;
            }
        }
        [HttpPost]
        public string addtocart(string Vfcode, string Tablecode, string outletcode, string language, string brandname,string guid)
        {
            var json = "";
            if (string.IsNullOrEmpty(Vfcode))
            {
                return json;
            }
            else
            {
                var table_status = tablestatus(Tablecode, outletcode);
                if (table_status)
                {

                    var cmd = StandardLIB.getcmd("addtocart").Replace("{Tablecode}", Tablecode).Replace("{vfcode}", Vfcode).Replace("{OutletCode}", outletcode.ToUpper()).Replace("{language}", language).Replace("{guid}", guid);
                    DataTable DT = new DataTable();
                    DT = StandardLIB.runcmd(cmd, outletcode);
                    var cart = new cart();
                    foreach (DataRow dtRow in DT.Rows)
                    {
                        var path = @"/images/product_img/" + dtRow["Fcode"].ToString() + ".jpg";
                        cart.Fcode = dtRow["Fcode"].ToString();
                        cart.product_name = dtRow["product_name"].ToString();
                        cart.menu_type = dtRow["menu_type"].ToString();
                        cart.FpriceSell = dtRow["FpriceSell"].ToString();
                        cart.QTY = 1;
                        cart.FFcode = dtRow["FFcode"].ToString();
                        cart.imgpath = StandardLIB.findimg(path, brandname);
                        listcart.Add(cart);


                    }
                    json = JsonConvert.SerializeObject(listcart);
                    return json;
                }
                else
                {
                    json = "false";
                    return json;
                }
            }
        }

        [HttpPost]
        public string read_datadic(String k)
        {
            
            return  AppData.dic[k] as string;
        }


        [HttpPost]
        public string HistoryOrder(string tablecode, string outletcode, string language)
        {
            var json = "";
            var currentdate = StandardLIB.GetDateFromServer(StandardLIB.ConnectionSTR(outletcode)).ToString("yyyy-MM-dd");
            var cmd = StandardLIB.getcmd("History").Replace("{Tablecode}", tablecode).Replace("{language}", language);
            DataTable DT = new DataTable();
            DT = StandardLIB.runcmd(cmd, outletcode);
            if (DT.Rows.Count > 0)
            {
                json = JsonConvert.SerializeObject(DT);
            }


            return json;
        }


        [HttpPost]
        public string incart(string modejson, string tablecode, string outletcode, string language,string guid)
        {
            var json = "";
            var cmd = StandardLIB.getcmd("incart").Replace("{tablecode}", tablecode).Replace("{language}", language).Replace("{guid}", guid);
            DataTable DT = new DataTable();
            DT = StandardLIB.runcmd(cmd, outletcode);
            json = JsonConvert.SerializeObject(DT);
            return json;
        }
        [HttpPost]
        public string delcart(string modejson, string outletcode, string tablecode, string guid)
        {
            var json = "";
            var table_status = tablestatus(tablecode, outletcode);
            if (table_status)
            {
                var cmd = StandardLIB.getcmd("delcart").Replace("{ref}", modejson).Replace("{Tablecode}", tablecode).Replace("{guid}", guid);
                DataTable DT = new DataTable();
                DT = StandardLIB.runcmd(cmd, outletcode);
                json = JsonConvert.SerializeObject(DT);
            }
            else
            {
                json = "false";
            }

            return json;
        }

        [HttpPost]
        public string numpdata(string tablecode, string outletcode, string guid)
        {
            var srt = "";
            var cmd = StandardLIB.getcmd("btnresqty").Replace("{Tablecode}", tablecode).Replace("{Tablecode}", tablecode).Replace("{guid}", guid);
            DataTable DT = new DataTable();
            DT = StandardLIB.runcmd(cmd, outletcode);
            srt = JsonConvert.SerializeObject(DT);
            return srt;

        }
        [HttpPost]
        public string changeqty(string totalqty, string reff, string outletcode, string tablecode, string mode, string guid)
        {
            var table_status = tablestatus(tablecode, outletcode);
            if (table_status)
            {
                var json = "";
                var cmd = StandardLIB.getcmd("cartqty").Replace("{totalqty}", totalqty).Replace("{ref}", reff).Replace("{Tablecode}", tablecode).Replace("{mode}", mode).Replace("{guid}", guid);
                DataTable DT = new DataTable();
                DT = StandardLIB.runcmd(cmd, outletcode);
                json = JsonConvert.SerializeObject(DT);
                return json;
            }
            else
            {
                var json = "false";
                return json;

            }
        }
        [HttpPost]
        public string Sendorder(string tablecode, string outletcode, string guid)
        {
            var sb = new StringBuilder();

            var json = "";
            var table_status = tablestatus(tablecode, outletcode);
            if (table_status)
            {
                var cmd = StandardLIB.getcmd("Sendorder").Replace("{tablecode}", tablecode).Replace("{outletcode}", outletcode.ToUpper()).Replace("{guid}", guid);
                try
                {
                    StandardLIB.cmddba(cmd, outletcode);

                    sb.Append(@"{""Outlet"" : """ + outletcode.ToLower() + @""",");
                    sb.Append(@"""Tablecode"" : """ + tablecode + @""",");
                    sb.Append(@"""status"" : ""getdata""}");
                    var mess = sb.ToString();
                    var a = trickerkds(mess);
                    json = "True";
                }
                catch
                {
                    json = "False";
                }
                return json;

            }
            else
            {
                json = "Table_False";

                return json;

            }


        }
        [HttpPost]
        public string getBrandname(string outletcode)
        {
            var json = "";
            var cmd = StandardLIB.getcmd("outletdata").Replace("{Outletcode}", outletcode.ToUpper());
            DataTable DT = new DataTable();
            DT = StandardLIB.runcmd(cmd, "global.txt");
            json = JsonConvert.SerializeObject(DT);
            return json;
        }
        [HttpPost]
        public string checkdupfcode(string tablecode, string fcode, string outletcode, string Maxorder, string guid)
        {
            var json = "";
            var table_status = tablestatus(tablecode, outletcode);
            if (table_status)
            {

                var cmd = StandardLIB.getcmd("checkqty").Replace("{Tablecode}", tablecode).Replace("{Fcode}", fcode).Replace("{Maxorder}", Maxorder).Replace("{guid}", guid);
                DataTable DT = new DataTable();
                DT = StandardLIB.runcmd(cmd, outletcode);
                json = JsonConvert.SerializeObject(DT);
                return json;


            }
            else
            {
                json = "false";
                return json;

            }
        }

        [HttpPost]
        public string getdetailfoodset(string fcode, string outletcode, string language, string brandname)
        {
            var json = "";
            var sb = new StringBuilder();
            var cmd = StandardLIB.getcmd("DetailGroup").Replace("{fcode}", fcode).Replace("{language}", language);
            // //var cmd = StandardLIB.getcmd("checkqty").Replace("{Tablecode}", tablecode).Replace("{Fcode}", fcode);
            DataTable DT = new DataTable();
            DT = StandardLIB.runcmd(cmd, outletcode);
            var path = @"/images/product_img/" + fcode + ".jpg";
            var imgpath = @"""" + StandardLIB.findimg(path, brandname) + @"""";
            foreach (DataRow dtRow in DT.Rows)
            {
                sb.Append(@"{""maxgroup"" : " + dtRow["maxgroup"] + ",");
                sb.Append(@"""imgpath"" : " + imgpath + ",");
                sb.Append(@"""obj_list"" : " + dtRow["obj_list"] + ",");
                sb.Append(@"""groupconfig"" : " + dtRow["groupconfig"] + "}");
                json = sb.ToString();
            }
            return json;
        }
        [HttpPost]
        public string Sendorderfoodset(string thisid, string vfcode, string outletcode, string language, string Tablecode, string brandname)
        {
            var json = "";
            var VFCODE = vfcode.Substring(0, vfcode.Length - 1);

            var cmd = StandardLIB.getcmd("addtocartset").Replace("{thisid}", thisid).Replace("{language}", language).Replace("{paramVFcode}", VFCODE).Replace("{Tablecode}", Tablecode).Replace("{OutletCode}", outletcode.ToUpper());
            DataTable DT = new DataTable();
            DT = StandardLIB.runcmd(cmd, outletcode);
            var cart = new cart();
            foreach (DataRow dtRow in DT.Rows)
            {
                var path = @"/images/product_img/" + dtRow["Fcode"].ToString() + ".jpg";
                cart.Fcode = dtRow["Fcode"].ToString();
                cart.product_name = dtRow["product_name"].ToString();
                cart.menu_type = dtRow["menu_type"].ToString();
                cart.FpriceSell = dtRow["FpriceSell"].ToString();
                cart.QTY = 1;
                cart.FFcode = dtRow["FFcode"].ToString();
                cart.imgpath = StandardLIB.findimg(path, brandname);
                listcart.Add(cart);


            }
            json = JsonConvert.SerializeObject(listcart);
            return json;
        }
        [HttpPost]
        public string calbill(string outletcode, string language, string Tablecode,string replace_CMD)
        {
            var json = "";
            var cmdconfig = StandardLIB.getcmd("tconfig");
            DataTable DTconfig = new DataTable();
            DTconfig = StandardLIB.runcmd(cmdconfig, outletcode);
            var formula_id = int.Parse(DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "formula_id").Select(row => row.Field<string>("v")).FirstOrDefault());
            DataTable DTqc_checkbill = new DataTable();
            switch (formula_id)
            {
                case 2:
                    var cmdqc_checkbill2 = StandardLIB.getcmd("qc_checkbill2").Replace("{outletcode}", outletcode.ToUpper()).Replace("{Tablecode}", Tablecode);
                    DTqc_checkbill = StandardLIB.runcmd(cmdqc_checkbill2, outletcode);
                    break;
                case 1:
                    var cmdqc_checkbill1 = StandardLIB.getcmd("qc_checkbill1").Replace("{outletcode}", outletcode.ToUpper()).Replace("{Tablecode}", Tablecode);
                    DTqc_checkbill = StandardLIB.runcmd(cmdqc_checkbill1, outletcode);
                    break;
                default:
                    var cmdqc_checkbill0 = StandardLIB.getcmd("qc_checkbill0").Replace("{outletcode}", outletcode.ToUpper()).Replace("{Tablecode}", Tablecode);
                    DTqc_checkbill = StandardLIB.runcmd(cmdqc_checkbill0, outletcode);
                    break;
            }
            foreach (DataRow dtRow in DTqc_checkbill.Rows)
            {
                try
                {
                    double fsum_price, fsum_qty, fprice_for_discb, fprice_for_serv, fprice_for_vat, pserv, pdisc, pvat, bserv, bdisc = 0, sum_voucher;
                    fsum_price = (double)dtRow["fsum_price"];
                    fsum_qty = (double)dtRow["fsum_qty"];
                    fprice_for_discb = (double)dtRow["fprice_for_discb"];
                    fprice_for_serv = (double)dtRow["fprice_for_serv"];
                    fprice_for_vat = (double)dtRow["fprice_for_vat"];
                    pserv = (double)dtRow["scpcharge"];
                    pdisc = (double)dtRow["pdisc"];
                    pvat = (double)dtRow["pvat"];
                    bserv = (double)dtRow["bserv"];
                    bdisc = (double)dtRow["bdisc"];
                    if (string.IsNullOrEmpty(dtRow["sum_voucher"].ToString())) {
                        sum_voucher = 0;
                    }
                    else
                    {
                        sum_voucher = (double)dtRow["sum_voucher"];
                    }
                    //sum_voucher = (double))? ;
                    calc ojcal = new calc();
                    ojcal.sum_price = fsum_price;
                    ojcal.pserv = pserv;
                    ojcal.pdisc = pdisc;
                    ojcal.pvat = pvat;
                    ojcal.price_for_service = fprice_for_serv;
                    ojcal.price_for_discp = fprice_for_discb;
                    ojcal.price_for_vat = fprice_for_vat;
                    ojcal.bserv = bserv;
                    ojcal.bdisc = bdisc;
                    ojcal.sum_qty = fsum_qty;
                    ojcal.sum_voucher = sum_voucher;
                    var calresult = ojcal.POS_CAL(0, formula_id).Replace("{tablecode}", dtRow["tablecode"].ToString());
                    StandardLIB.cmddba(calresult, outletcode);

                    var sb = new StringBuilder();
                    var cmd = StandardLIB.getcmd("bill").Replace("{Tablecode}", Tablecode).Replace("{language}", language).Replace("{replace_CMD_Here}", replace_CMD);
                    DataTable DT = new DataTable();
                    DT = StandardLIB.runcmd(cmd, outletcode);
                    var cmdDTconfig_kds = StandardLIB.getcmd("tconfig");
                    DataTable DTconfig_kds = new DataTable();
                    DTconfig_kds = StandardLIB.runcmd(cmdDTconfig_kds, outletcode);
                    var payment_allow = DTconfig_kds.AsEnumerable().Where(row => row.Field<string>("k") == "payment_allow").Select(row => row.Field<string>("v")).FirstOrDefault();
                    foreach (DataRow dtRows in DT.Rows)
                    {
                        sb.Append(@"{""qty"" : " + dtRows["qty"] + ",");
                        sb.Append(@"""obj_listH"" : " + dtRows["H"] + ",");
                        sb.Append(@"""obj_listD"" : " + dtRows["D"] + ",");
                        sb.Append(@"""payment_allow"" : " + payment_allow + ",");
                        sb.Append(@"""obj_listDiscount"" : " + (dtRows["discount"].ToString() == "" ? @"""""": dtRows["discount"].ToString()) + ",");
                        sb.Append(@"""status"" : """ + dtRows["status"] + @"""}");
                        json = sb.ToString();
                    }

                }
                catch
                {
                    var sb = new StringBuilder();
                    sb.Append(@"{""qty"" : "",");
                    sb.Append(@"""obj_listH"" : """",");
                    sb.Append(@"""obj_listD"" : """",");
                    sb.Append(@"""status"" : ""false""}");
                    json = sb.ToString();
                }

            }


            return json;
        }
        [HttpPost]
        public string checkbill(string outletcode, string Tablecode, string amtnet, string spname, string cardno, string fromedc, string login_id)
        {
            var json = "";
            var sb = new StringBuilder();
            try
            {
                var cmdconfig = StandardLIB.getcmd("tconfig");
                DataTable DTconfig = new DataTable();
                DTconfig = StandardLIB.runcmd(cmdconfig, outletcode);
                var formula_id = int.Parse(DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "formula_id").Select(row => row.Field<string>("v")).FirstOrDefault());
                var smarttax = DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "smarttax").Select(row => row.Field<string>("v")).FirstOrDefault();
                //var smarttax = "true";
                DataTable DTqc_checkbill = new DataTable();
                switch (formula_id)
                {
                    case 2:
                        var cmdqc_checkbill2 = StandardLIB.getcmd("qc_checkbill2").Replace("{outletcode}", outletcode.ToUpper()).Replace("{Tablecode}", Tablecode);
                        DTqc_checkbill = StandardLIB.runcmd(cmdqc_checkbill2, outletcode);
                        break;
                    case 1:
                        var cmdqc_checkbill1 = StandardLIB.getcmd("qc_checkbill1").Replace("{outletcode}", outletcode.ToUpper()).Replace("{Tablecode}", Tablecode);
                        DTqc_checkbill = StandardLIB.runcmd(cmdqc_checkbill1, outletcode);
                        break;
                    default:
                        var cmdqc_checkbill0 = StandardLIB.getcmd("qc_checkbill0").Replace("{outletcode}", outletcode).Replace("{Tablecode}", Tablecode);
                        DTqc_checkbill = StandardLIB.runcmd(cmdqc_checkbill0, outletcode);
                        break;
                }

                foreach (DataRow dtRow in DTqc_checkbill.Rows)
                {
                    
                    var pay_spname = spname;
                    var pay_card = pay_spname != "CASH" ? amtnet : "0";
                    var pay_cash = pay_spname == "CASH" ? amtnet : "0";
                    var calbill = dtRow["cal_checkbill"].ToString();

                    if (calbill == amtnet)
                    {
                        var cmd_checkbill = StandardLIB.getcmd("cmd_checkbill").Replace("{fromedc}", fromedc)
                            .Replace("{SPCardNo}", cardno)
                            .Replace("{SPAmount}", amtnet)
                            .Replace("{SPName}", pay_spname)
                            .Replace("{tablecode}", dtRow["tablecode"].ToString())
                            .Replace("{sccode}", dtRow["sccode"].ToString())
                            .Replace("{pserv}", dtRow["pserv"].ToString())
                            .Replace("{pdisc}", dtRow["pdisc"].ToString())
                            .Replace("{bdisc}", dtRow["bdisc"].ToString())
                            .Replace("{pvat}", dtRow["SCPVat"].ToString())
                            .Replace("{price_for_serv}", dtRow["fprice_for_serv"].ToString())
                            .Replace("{price_for_disc}", dtRow["fprice_for_discb"].ToString())
                            .Replace("{price_for_vat}", dtRow["fprice_for_vat"].ToString())
                            .Replace("{cal_serv}", dtRow["SCPchargebaht"].ToString())
                            .Replace("{cal_disc}", dtRow["SCPdiscbaht"].ToString())
                            .Replace("{bserv}", dtRow["bserv"].ToString())
                            .Replace("{pay_cash}", pay_cash)
                            .Replace("{pay_card}", pay_card)
                            .Replace("{total_charge}", dtRow["sctotalcharge"].ToString())
                            .Replace("{login_id}", login_id)
                            .Replace("{sum_vat}", dtRow["pay_vat"].ToString())
                            .Replace("{pay_vat}", dtRow["scbvat"].ToString())
                            .Replace("{pay_charge_no_round}", dtRow["bill_charge"].ToString())
                            .Replace("{pay_round}", dtRow["bill_round"].ToString())
                            .Replace("{pay_charge_percen}", dtRow["credit_charge_percen"].ToString())
                            .Replace("{pay_charge_amount}", dtRow["credit_charge_amount"].ToString())
                            .Replace("{pay_charge_before_vat}", dtRow["credit_charge_before_vat"].ToString())
                            .Replace("{pay_charge_vat}", dtRow["credit_charge_vat"].ToString())
                            .Replace("{pay_before_vat}", dtRow["fprice_for_vat"].ToString())
                            .Replace("{disc_voucher}", dtRow["sum_voucher_disc"].ToString())
                            .Replace("{vat_voucher}", dtRow["vat_voucher"].ToString())
                            .Replace("{voucher_before_vat}", dtRow["voucher_before_vat"].ToString());
                        try
                        {
                            var getinvoice = StandardLIB.runcmd(cmd_checkbill, outletcode);
                            var invoice = "";
                            foreach (DataRow item in getinvoice.Rows)
                            {
                                invoice = item["invoice"].ToString();
                            }


                            if (smarttax == "true")
                            {
                                Etax etax = new Etax();
                                json = etax.getabb(invoice, "invat", outletcode) + "," + invoice;
                            }
                            else
                            {
                                json = "true," + invoice;

                            }

                            sb.Append(@"{""Outlet"" : """ + outletcode.ToLower() + @""",");
                            sb.Append(@"""status"" : ""endbill"",");
                            sb.Append(@"""Invoice"" : """ + invoice + @""",");
                            sb.Append(@"""Tablecode"" :  """ + Tablecode + @"""}");
                            var mess = sb.ToString();
                            var a = trickerkds(mess);

                        }
                        catch
                        {
                            throw new Exception();
                        }

                    }
                    else
                    {


                    }
                }

            }
            catch
            {
                json = "false,''";
            }

            return json;


        }




        [HttpPost]
        public async Task<string> check_payment(string outletcode)
        {
            return "ok";
        }

        [HttpPost]
        public async Task<string> send_member_api(string outletcode)
        {
            return "ok";
        }






        [HttpPost]
        public async Task<string> close_bill(string outletcode)
        {
           



            string url = "https://openapi-sandbox.kasikornbank.com/v2/oauth/token";
            String ret = "";
                var headers = new Dictionary<string, string>
                {
                    { "Authorization", "Basic R1FIWFFhc250Nld4VlprVGtBN2ljUWVGY1NncVpET286WFhGTUhmZUdhYzE1aTdRUg==" },
                    { "env-id", "OAUTH2" },
                    { "x-test-mode", "true" }
                };

            // Body
            var body = new Dictionary<string, string>
                {
                    { "grant_type", "client_credentials" }
                };

            // เรียกผ่านฟังก์ชันกลาง
            string result = await callapi(url, "POST", headers, body);


            JObject json;
            string token = "";

            try
            {
                json = JObject.Parse(result);
                token = (string)json["access_token"];
            }
            catch (Exception ex) {
                return result;
            }
            if (token == "") {
                return result;

            }

                     
  


        headers = new Dictionary<string, string>
            {
                { "Authorization", "Bearer "+token },
                { "env-id", "QR002" },
                { "x-test-mode", "true" }
            };


            body = new Dictionary<string, string>
            {
                { "merchantId", "KB102057149704" },
                { "metadata", "ทดสอบ" },
                { "partnerId", "PTR1051673" },
                { "partnerSecret", "" },
                { "partnerTxnUid", "PARTNERTEST0001" },
                { "qrType","3" },
                { "reference1", "INV001" },
                { "reference2", "HELLOWORLD" },
                { "reference3", "INV001" },
                { "reference4", "INV001" },
                { "requestDt", "2025-10-21T11:42:00+07:00" },
                { "terminalId", "09000107" },
                { "txnAmount", "1.00" },
                { "txnCurrencyCode", "THB" }
            };


            body["requestDt"] = DateTime.Now.ToString("yyyy-MM-ddTHH:mm:sszzz");





              string jsonBody = JsonConvert.SerializeObject(body);

                url = "https://openapi-sandbox.kasikornbank.com/v1/qrpayment/request";



             result = await callapi2(url, headers, jsonBody);






            try
            {
                    json = JObject.Parse(result);
                    token = (string)json["qrCode"];

                    return token;
                }
                catch (Exception ex)
                {
                    return "";

                }





        }




        [HttpPost]
        public string Locktable(string outletcode, string language, string Tablecode ,string AmountNet)
        {
            var json = "";
            var cmdconfig = StandardLIB.getcmd("tconfig");
            DataTable DTconfig = new DataTable();
            DTconfig = StandardLIB.runcmd(cmdconfig, outletcode);
            var formula_id = int.Parse(DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "formula_id").Select(row => row.Field<string>("v")).FirstOrDefault());
            var cmd_lock_table = StandardLIB.getcmd("lock_table").Replace("{TableCode}", Tablecode);
            DataTable DTqc_checkbill = new DataTable();
            switch (formula_id)
            {
                case 2:
                    var cmdqc_checkbill2 = StandardLIB.getcmd("qc_checkbill2").Replace("{outletcode}", outletcode.ToUpper()).Replace("{Tablecode}", Tablecode);
                    DTqc_checkbill = StandardLIB.runcmd(cmdqc_checkbill2 , outletcode);
                    break;
                case 1:
                    var cmdqc_checkbill1 = StandardLIB.getcmd("qc_checkbill1").Replace("{outletcode}", outletcode.ToUpper()).Replace("{Tablecode}", Tablecode);
                    DTqc_checkbill = StandardLIB.runcmd(cmdqc_checkbill1 , outletcode);
                    break;
                default:
                    var cmdqc_checkbill0 = StandardLIB.getcmd("qc_checkbill0").Replace("{outletcode}", outletcode.ToUpper()).Replace("{Tablecode}", Tablecode);
                    DTqc_checkbill = StandardLIB.runcmd(cmdqc_checkbill0, outletcode);
                    break;
            }

            foreach (DataRow dtRow in DTqc_checkbill.Rows)
            {


                try
                {


                    double fsum_price, fsum_qty, fprice_for_discb, fprice_for_serv, fprice_for_vat, pserv, pdisc, pvat, bserv, bdisc = 0, sum_voucher;
                    fsum_price = (double)dtRow["fsum_price"];
                    fsum_qty = (double)dtRow["fsum_qty"];
                    fprice_for_discb = (double)dtRow["fprice_for_discb"];
                    fprice_for_serv = (double)dtRow["fprice_for_serv"];
                    fprice_for_vat = (double)dtRow["fprice_for_vat"];
                    pserv = (double)dtRow["scpcharge"];
                    pdisc = (double)dtRow["pdisc"];
                    pvat = (double)dtRow["pvat"];
                    bserv = (double)dtRow["bserv"];
                    bdisc = (double)dtRow["bdisc"];
                    sum_voucher = (double)dtRow["sum_voucher"];
                    calc ojcal = new calc();
                    ojcal.sum_price = fsum_price;
                    ojcal.pserv = pserv;
                    ojcal.pdisc = pdisc;
                    ojcal.pvat = pvat;
                    ojcal.price_for_service = fprice_for_serv;
                    ojcal.price_for_discp = fprice_for_discb;
                    ojcal.price_for_vat = fprice_for_vat;
                    ojcal.bserv = bserv;
                    ojcal.bdisc = bdisc;
                    ojcal.sum_qty = fsum_qty;
                    ojcal.sum_voucher = sum_voucher;
                    var calresult = ojcal.POS_CAL(0, formula_id).Replace("{tablecode}", dtRow["tablecode"].ToString());
                    StandardLIB.cmddba(calresult, outletcode);
                    var calbill = dtRow["cal_checkbill"].ToString();
                    string result = "";
                    
                    if (decimal.TryParse(AmountNet, out decimal value))
                    {
                        result = value % 1 == 0 ? ((int)value).ToString() : value.ToString("0.##");
                   

                    }
                    if (calbill == result)
                    {
                        StandardLIB.cmddba(cmd_lock_table, outletcode);
                        json = "true";
                    }
                    else
                    {
                        json = "false";

                    }
                }
                catch
                {
                    json = "false";
                }

                
                
                   
            }

            return json;
        }
        [HttpGet]
        public string getdatadic()
        {
            var json = "";
            json = StandardLIB.readtext("translations.json");
            return json;
        }
        [HttpGet]
        public ActionResult potaletax(string invoice)
        {
            var url = "";
            var get_url = StandardLIB.getcmd("q_qrcode_tax").Replace("{select_invoice}", invoice);
            url = get_url;
            return Redirect(url);
        }

        //[HttpPost]
        public ActionResult response_payment(String TxnMessage)
        {
            var postParams = Request.Form;
            var type = "";
            var CardNo = "";
            var refno = "";
            var nump = "";
            //var paramm = "";
            if (string.IsNullOrEmpty(postParams.ToString()))
            {

            }
            if (postParams["TxnMessage"] == "Transaction Successful")
            {

                switch (postParams["PymtMethod"].ToString())
                {
                    case "CC":
                        type = StandardLIB.StringToMultiBase64(postParams["CardType"]);
                        CardNo = StandardLIB.StringToMultiBase64(postParams["CardNoMask"]);
                        refno = StandardLIB.StringToMultiBase64(postParams["BankRefNo"]);
                        nump = StandardLIB.StringToMultiBase64(postParams["Amount"]);
                        TempData["nump"] = nump;
                        TempData["type"] = type;
                        TempData["CardNo"] = CardNo;
                        TempData["refno"] = refno;
                        break;
                    case "DD":
                        type = StandardLIB.StringToMultiBase64("Direct Debit");
                        refno = StandardLIB.StringToMultiBase64(postParams["BankRefNo"]);
                        nump = StandardLIB.StringToMultiBase64(postParams["Amount"]);

                        TempData["nump"] = nump;
                        TempData["type"] = type;
                        TempData["CardNo"] = CardNo;
                        TempData["refno"] = refno;
                        break;
                    case "WA":
                        type = StandardLIB.StringToMultiBase64("e-Wallet");
                        refno = StandardLIB.StringToMultiBase64(postParams["BankRefNo"]);
                        nump = StandardLIB.StringToMultiBase64(postParams["Amount"]);

                        TempData["nump"] = nump;
                        TempData["type"] = type;
                        TempData["CardNo"] = CardNo;
                        TempData["refno"] = refno;
                        break;

                    default:
                        refno = StandardLIB.StringToMultiBase64(postParams["BankRefNo"]);
                        nump = StandardLIB.StringToMultiBase64(postParams["Amount"]);

                        TempData["nump"] = nump;
                        TempData["type"] = type;
                        TempData["CardNo"] = CardNo;
                        TempData["refno"] = refno;
                        break;

                }
                return RedirectToAction("billsuccess", "Home");

            }
            else if (TxnMessage == "Buyer cancelled")
            {

                return Redirect("/Home/Order");
            }
            else
            {
                return Redirect("/Home/billfail");

            }
        }


        [HttpPost]
        public string trickerkds(string payload)
        {
            try
            {

                Random random = new Random();
                int randomNumber = random.Next(0, 1000);
                string randomString = randomNumber.ToString();
                var _uri = "tcp://192.168.23.1:1883";
                var _clientid = "Order" + randomString;
                var _topic = "SKSKDS";
                client = MqttClientFactory.CreateClient(_uri, _clientid);
                client.Connected += Client_Connected;
                client.ConnectionLost += Client_ConnectionLost;
                client.PublishArrived += Client_PublishArrived;
                client.Connect();
                client.Subscribe(_topic, QoS.BestEfforts);
                client.Publish(_topic, payload, QoS.BestEfforts, false);
                client.Disconnect();
                return "tricker success";
            }
            catch (Exception ex)
            {
                return ex.Message;

            }

        }

         public string sendmail(string mailto ,string outletcode,string invoice) {
            var cmdconfig = StandardLIB.getcmd("tconfig");
            DataTable DTconfig = new DataTable();
            DTconfig = StandardLIB.runcmd(cmdconfig, outletcode);
            var smarttax_mail_cc = DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "smarttax_mail_cc").Select(row => row.Field<string>("v")).FirstOrDefault();
            var status =  StandardLIB.SendEmail("Ps@!#2023", smarttax_mail_cc, mailto, invoice);
            return status;
        }
        [HttpPost]
        public string Bypass_Landed(string outletcode) {
            var json = "";
            var cmdconfig = StandardLIB.getcmd("tconfig");
            DataTable DTconfig = new DataTable();
            DTconfig = StandardLIB.runcmd(cmdconfig, outletcode);

            var Bypass_Landed = DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "Bypass_Landed").Select(row => row.Field<string>("v")).FirstOrDefault();

             checkprice_not_zero = DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "checkprice_not_zero").Select(row => row.Field<string>("v")).FirstOrDefault();

             savecookie("checkprice_not_zero", checkprice_not_zero);


            //savecookie('checkprice_not_zero', checkprice_not_zero);
            //savecookie("outlet", 'K007',30);


            json = Bypass_Landed;
            return json;
        }
        private static void Client_Connected(object sender, EventArgs e)
        {
            //Console.WriteLine("Connected to MQTT broker!");
        }

        // Event Handler: When connection is lost
        private static void Client_ConnectionLost(object sender, EventArgs e)
        {
            //Console.WriteLine("Connection lost!");
        }


        public static bool Client_PublishArrived(object sender, PublishArrivedArgs e)
        {
            try
            {
                //var topic = e.Topic;
                //var message = Encoding.UTF8.GetString(e.Payload.TrimmedBuffer);
                //var json = JObject.Parse(message);
                ////client.Disconnect();
                //var Status = json["status"].ToString();
                //switch (Status)
                //{
                //    case "endbill":
                //        //var controllerInstance = new ActionController();
                //        //controllerInstance.mqaction(json);
                //        break;
                //    case "cancel":

                //        break;
                //    case "rollback":

                //        break;
                //    case "KDfinish":

                //        break;
                //    case "getdata":
                //        break;
                //    default:
                //        break;
                //}


                return true;

            }
            catch
            {

                return false;

            }



        }


        //public ActionResult mqaction(JObject json)
        //{
        //    ////var returnjson = "";
        //    //HttpCookie Outletcode = Request.Cookies["outlet"];
        //    //HttpCookie Tablecode = Request.Cookies["TableCode"];
        //    //var outlet = Base64ToBytes(Outletcode.Value.ToString());
        //    //var tablecode = Base64ToBytes(Tablecode.Value.ToString());
        //    //var outletmq = json["Outlet"].ToString();
        //    //var tablecodemq = json["Tablecode"].ToString();
        //    //var invmq = json["Invoice"].ToString();
        //    //if (outlet == outletmq)
        //    //{
        //    //    if (tablecode == tablecodemq)
        //    //    {
        //    //        return Redirect("/Home/billsuccess/?invoiceno=" + invmq);
        //    //    }
        //    //    else
        //    //    {
        //    //        return Content("");
        //    //    }
        //    //}
        //    //else
        //    //{
        //    //    return Content("");
        //    //}
        //}
    }
}

