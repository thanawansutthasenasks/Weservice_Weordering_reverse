using System;
using System.Collections.Generic;
using System.Data;
using System.IO;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.Optimization;
using System.Xml.Linq;
using config.Models;

using Newtonsoft.Json.Linq;
using receipt.Models;
using static System.Net.Mime.MediaTypeNames;


namespace Weservice.Controllers
{
    public class ServiceController : Controller
    {
        List<lineconfig> lineconfigs = new List<lineconfig>();
        List<t_config_kds> kdsconfigs = new List<t_config_kds>();
        List<receiptitem> listreceiptitem = new List<receiptitem>();
        public ActionResult Index()
        {
            return View();
        }
        public ActionResult Config(string outletcode)
        {
            // โหลด lineconfig
            var lineconfigs = new List<lineconfig>();
            var lineSetting = StandardLIB.readtext("line_settings.json");
            var lineconfigJson = JObject.Parse(lineSetting);
            var lineconfig = new lineconfig
            {
                URL_authorization = lineconfigJson["Linelogin"]["URL_authorization"].ToString(),
                URL_Token = lineconfigJson["Linelogin"]["URL_Token"].ToString(),
                ClientSecret = lineconfigJson["Linelogin"]["ClientSecret"].ToString(),
                ClientId = lineconfigJson["Linelogin"]["ClientId"].ToString(),
                redirectUri = lineconfigJson["Linelogin"]["redirectUri"].ToString()
            };
            lineconfigs.Add(lineconfig);

            // โหลด kdsconfig
            var kdsconfigs = new List<t_config_kds>();
            var cmdconfig = StandardLIB.getcmd("tconfig");
            DataTable DTconfig = StandardLIB.runcmd(cmdconfig, "test");

            foreach (DataRow row in DTconfig.Rows)
            {
                var kdsconfig = new t_config_kds
                {
                    k = row["k"].ToString(),
                    v = row["v"].ToString(),
                    program = row["program"].ToString()
                };
                kdsconfigs.Add(kdsconfig);
            }

            // รวมเข้า ViewModel
            var model = new ConfigViewModel
            {
                LineConfigs = lineconfigs,
                KdsConfigs = kdsconfigs
            };

            return View(model);
        }
        public ActionResult billback(string invoice,string outletcode)
        {
            if (string.IsNullOrEmpty(invoice))
            {



            }
            else
            {
                
               
                DataTable dt_data = create_table("l,c,r,c2");
                var sline = "";
                var currentdate = StandardLIB.GetDateFromServer(StandardLIB.ConnectionSTR("global.txt")).ToString("dd/MM/yyyy HH:mm:ss");
                try
                {
                    var allow = false;
                    var cmdconfig = StandardLIB.getcmd("tconfig");
                    DataTable DTconfig = new DataTable();
                    DTconfig = StandardLIB.runcmd(cmdconfig, outletcode);
                    var bottom_text = DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "bottom_text").Select(row => row.Field<string>("v")).FirstOrDefault();
                    var checkbill_remark = DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "checkbill_remark").Select(row => row.Field<string>("v")).FirstOrDefault();
                    var vat_text = DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "vat_text").Select(row => row.Field<string>("v")).FirstOrDefault();
                    var report_folder = DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "report_folder").Select(row => row.Field<string>("v")).FirstOrDefault();
                    var Count_table_close = DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "Count_table_close").Select(row => row.Field<string>("v")).FirstOrDefault();
                    StreamReader text_report = System.IO.File.OpenText(System.Web.HttpContext.Current.Server.MapPath(@"\receipt\report"+ report_folder + @"\text_report\checkbill.txt"));
                    string stringtext_report = text_report.ReadToEnd();
                    stringtext_report = stringtext_report.Replace("{config_vat_text}", vat_text).Replace(Environment.NewLine, "").Replace("{login_info}", "online").Replace("{this_datetime_display}", currentdate);
                    var cmd_header = StandardLIB.getcmd("q_tr_header").Replace("{select_invoice}", invoice).Replace("{Isdb}", "DB");
                    DataTable DT_header = new DataTable();
                    DT_header = StandardLIB.runcmd(cmd_header, "global.txt");
                    foreach (DataColumn dtcol in DT_header.Columns)
                    {
                        stringtext_report = stringtext_report.Replace("{" + dtcol.ColumnName + "}", DT_header.Rows[0][dtcol.ColumnName].ToString());
                    }
                    foreach (string line in stringtext_report.Split(Convert.ToChar("|")))
                    {
                        if (line != "")
                        {
                            if (line.Contains("@@"))
                            {
                                sline = line.Replace("@@", "");

                                var sql = StandardLIB.getcmd(sline.TrimStart().TrimEnd()).Replace("{invoice}", invoice).Replace("{print_lang}", "TH").Replace("{Isdb}", "DB");
                                DataTable dt = new DataTable();
                                dt = StandardLIB.runcmd(sql, "global.txt");
                                foreach (DataRow dr in dt.Rows)
                                {
                                    DataRow dr_data = dt_data.NewRow();
                                    dr_data["l"] = dr[0];
                                    dr_data["c"] = dr[1];
                                    dr_data["r"] = dr[2];
                                    dr_data["c2"] = "";
                                    dt_data.Rows.Add(dr_data);
                                }
                                sline = "";

                            }
                            else
                            {
                                var a = line.Split(';');
                                allow = true;
                                if (a.Length > 3)
                                {
                                    if (a[3] != "")
                                    {
                                        var b = a[3].Split('.');
                                        if (b[0] == "zero2hide")
                                        {
                                            var s = Convert.ToInt32(b[1]);
                                            if (a[s] == "0.00")
                                            {
                                                allow = false;
                                            }

                                        }
                                    }
                                    if (allow)
                                    {
                                        DataRow dr_data = dt_data.NewRow();
                                        dr_data["l"] = a[0];
                                        dr_data["c"] = a[1];
                                        dr_data["r"] = a[2];
                                        dr_data["c2"] = "";
                                        dt_data.Rows.Add(dr_data);
                                    }

                                }
                            }
                        }
                    }
                    var urletax = StandardLIB.getcmd("q_qrcode_tax").Replace("{select_invoice}", invoice).Replace("{Isdb}", "DB");
                    DataTable dttax = new DataTable();
                    dttax = StandardLIB.runcmd(urletax, "global.txt");
                    var tax = dttax.AsEnumerable().Select(row => row.Field<string>("qrcode")).FirstOrDefault();
                    var Path_logo = @"\receipt\report" + report_folder + @"\logo.png";
                    var porjai = report_folder == "" ? "https://sukishiclub.com/th/survey?branch=SKS" : report_folder == "bgbg" ? "https://sukishiclub.com/th/survey?branch=BGBG" : "";
                    foreach (DataRow dr in dt_data.Rows)
                    {
                        var receiptitem = new receiptitem();
                        receiptitem.l = dr["l"].ToString();
                        receiptitem.c = dr["c"].ToString();
                        receiptitem.r = dr["r"].ToString();
                        receiptitem.c2 = dr["c2"].ToString();
                        listreceiptitem.Add(receiptitem);
                    }
                    var crm_type_name = "";
                    var member_code = "";
                    var crm_customer_info = "";
                    var crm_point_earn = "";
                    var crm_point_balance = "";
                    var crm_expired_at = "";
                    return View(receipt<receiptitem>.create(listreceiptitem, bottom_text, checkbill_remark, vat_text, porjai, tax, crm_type_name, member_code, crm_customer_info, crm_point_earn, crm_point_balance, crm_expired_at, Path_logo, invoice, Count_table_close));
                }
                catch (Exception ex)
                {


                }




            }
            return View();
        }
        public DataTable create_table(string Allcol)
        {
            DataTable dt = new DataTable();
            string[] col = Allcol.Split(',');
            foreach (string item in col)
            {
                dt.Columns.Add(item);
            }
            return dt;
        }

    }
}