using blankproject.Models;
using Microsoft.Ajax.Utilities;
using receipt.Models;
using System;
using System.Collections.Generic;
using System.Data;
using System.IO;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Windows.Documents;


namespace Weservice.Controllers
{
    public class HomeController : Controller
    {
        List<prdinfo> listprd = new List<prdinfo>();
        List<receiptitem> listreceiptitem = new List<receiptitem>();
        public ActionResult Index()
        {
         
            return View();
        }

        public ActionResult Login()
        {
            return View();
        }

        public ActionResult Order(string table_tag, string OutletCode, string tag_foodtype, string reqid, int? currentpage)
        {
            return View();
        }

        public ActionResult bill()
        {
            return View();
        }


        public ActionResult billsuccess(string invoices,string language)
        {
           
                var amt = TempData["nump"] as string;
                var type = TempData["type"] as string;
                var CardNo = TempData["CardNo"] as string;
                var refno = TempData["refno"] as string;

                HttpCookie Outletcode = Request.Cookies["outlet"];
                HttpCookie Tablecode = Request.Cookies["TableCode"];
                HttpCookie Lang = Request.Cookies["Lang"];
                if (Outletcode == null || Tablecode == null || amt == null || type == null || CardNo == null || refno == null)
                {
                    return Redirect("/Home/billfail");
                }
                else
                {
                    string result = "";
                    var _Amount = StandardLIB.Base64ToBytes(amt);
                    if (decimal.TryParse(_Amount, out decimal value))
                    {
                        result = value % 1 == 0 ? ((int)value).ToString() : value.ToString("0.##");
                       

                    }
                    var outlet = StandardLIB.Base64ToBytes(Outletcode.Value.ToString());
                    var tablecode = StandardLIB.Base64ToBytes(Tablecode.Value.ToString());
                    var _CardType = type == "" ? "" : StandardLIB.Base64ToBytes(type);
                    var _CardNo = CardNo == "" ? "" : StandardLIB.Base64ToBytes(CardNo);
                    var _BankRefNo = refno == "" ? "" : StandardLIB.Base64ToBytes(refno);
                    ActionController actionController = new ActionController();
                    var json = actionController.checkbill(outlet.ToString(), tablecode.ToString(), result.ToString(), _CardType, _CardNo, _BankRefNo, "Online");
                    var returndata = json.Split(',');
                    if (returndata[0] == "true")
                    {
                        var invoice = returndata[1];
                        DataTable dt_data = create_table("l,c,r,c2");
                        var sline = "";
                        var currentdate = StandardLIB.GetDateFromServer(StandardLIB.ConnectionSTR(outlet)).ToString("dd/MM/yyyy HH:mm:ss");
                        try
                        {
                            var allow = false;
                            if (string.IsNullOrEmpty(outlet))
                            {
                                ViewBag.ErrorMessage = "outlet not found ";
                                return View();
                            }
                            var cmdconfig = StandardLIB.getcmd("tconfig");
                            DataTable DTconfig = new DataTable();
                            DTconfig = StandardLIB.runcmd(cmdconfig, outlet);
                            var bottom_text = DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "bottom_text").Select(row => row.Field<string>("v")).FirstOrDefault();
                            var checkbill_remark = DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "checkbill_remark").Select(row => row.Field<string>("v")).FirstOrDefault();
                            var vat_text = DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "vat_text").Select(row => row.Field<string>("v")).FirstOrDefault();
                            var report_folder = DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "report_folder").Select(row => row.Field<string>("v")).FirstOrDefault();
                        var Count_table_close = DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "Count_table_close").Select(row => row.Field<string>("v")).FirstOrDefault();
                        StreamReader text_report = System.IO.File.OpenText(System.Web.HttpContext.Current.Server.MapPath(@"\receipt\report" + report_folder + @"\text_report\checkbill.txt"));
                            string stringtext_report = text_report.ReadToEnd();
                            stringtext_report = stringtext_report.Replace("{config_vat_text}", vat_text).Replace(Environment.NewLine, "").Replace("{login_info}", "online").Replace("{this_datetime_display}", currentdate);
                            var cmd_header = StandardLIB.getcmd("q_tr_header").Replace("{select_invoice}", invoice).Replace("{Isdb}", "");
                            DataTable DT_header = new DataTable();
                            DT_header = StandardLIB.runcmd(cmd_header, outlet);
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

                                        var sql = StandardLIB.getcmd(sline.TrimStart().TrimEnd()).Replace("{invoice}", invoice).Replace("{print_lang}", Lang.ToString()).Replace("{Isdb}", "");
                                        DataTable dt = new DataTable();
                                        dt = StandardLIB.runcmd(sql, outlet);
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

                            var urletax = StandardLIB.getcmd("q_qrcode_tax").Replace("{select_invoice}", invoice).Replace("{Isdb}", "");
                            DataTable dttax = new DataTable();
                            dttax = StandardLIB.runcmd(urletax, outlet);
                            var tax = dttax.AsEnumerable().Select(row => row.Field<string>("qrcode")).FirstOrDefault();
                            var Path_logo = @"\receipt\report" + report_folder + @"\logo.png";
                            var porjai = string.IsNullOrEmpty(DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "qrcode_Survey").Select(row => row.Field<string>("v")).FirstOrDefault())?"": DTconfig.AsEnumerable().Where(row => row.Field<string>("k") == "qrcode_Survey").Select(row => row.Field<string>("v")).FirstOrDefault(); 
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
                            ViewBag.ErrorMessage = ex.Message;
                            return View();
                        }
                    }
                    else
                    {

                        return Redirect("/Home/billfail");
                    }


                }

          

        }

        public ActionResult billfail()
        {
            return View();
        }

        public ActionResult billpayment()
        {
            return View();
        }

        public ActionResult Landed()
        {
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
