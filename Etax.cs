using Microsoft.VisualBasic;
using Newtonsoft.Json.Linq;
using System;
using System.Configuration;
using System.Data;
using System.Diagnostics;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Net;
using System.Text;

public class Etax
{
    public StringBuilder sb = new StringBuilder();
     
    public StringBuilder errorlog = new StringBuilder();


    public string getabb(String ABBINV, string vattype, string outletcode)
    {
        var json = "";
        var documentno1 = "";
        var body = "";
        var listdoc = ABBINV.Split(',');
        sb.Clear();
        var countaa = 0;
        foreach (var doc in listdoc)
        {
            countaa += 1;
            sb.Append("'" + doc + "'");
            save_log(doc, "getabb", vattype, outletcode);
            if (countaa != listdoc.Length)
            {
                sb.Append(",");
            }
        }
        documentno1 = sb.ToString();
        var querys = StandardLIB.getcmd(@"\Etax\Q_ABB_InVAT_Natural").Replace("'{documentno}'", documentno1).Replace("{ISDB}", "");
        DataTable DT = new DataTable();
        DT = StandardLIB.runcmd(querys, outletcode);
        if (DT.Rows.Count == 0)
        {
            update_log(body, "data row count =0", ABBINV, "0", "", "getabb", "0", outletcode);
            json = "true";
            return json;
        }
        var documentno = "";
        var DocTYPE = "T06";
        try
        {
            foreach (DataRow DR in DT.Rows)
            {
                documentno = DR["doc_no"].ToString();
                var issuedatefm = ((DateTime)DR["issue_date"]).ToString("yyyy-MM-ddTHH:mm:ss");
                var createdatefm = ((DateTime)DR["create_date"]).ToString("yyyy-MM-ddTHH:mm:ss");
                var ship_from_date_time =((DateTime)DR["ship_from_date_time"]).ToString("yyyy-MM-ddTHH:mm:ss");
              

                sb.Clear();
                sb.Append("{");
                sb.Append(@"""document_header"":{");
                sb.AppendFormat(@"""doc_type"": ""{0}"",", "T06");
                sb.AppendFormat(@"""doc_no"": ""{0}"",", documentno);
                sb.AppendFormat(@"""issue_date"": ""{0}"",", issuedatefm.ToString() == "1900-01-01T00:00:00" ? "1900-01-01T00:00:00" : issuedatefm.ToString());
                sb.AppendFormat(@"""create_date"": ""{0}"",", createdatefm.ToString() == "1900-01-01T00:00:00" ? "1900-01-01T00:00:00" : createdatefm.ToString());
                sb.AppendFormat(@"""header_subject"": ""{0}"",", DR["header_subject"]);
                sb.AppendFormat(@"""header_content"": ""{0}""", DR["header_content"]);
                sb.Append("},");

                sb.Append(@"""seller_information"":{");
                sb.AppendFormat(@"""seller_name_th"": ""{0}"",", DR["seller_name_th"].ToString().TrimStart().TrimEnd());
                sb.AppendFormat(@"""seller_name_en"": ""{0}"",", DR["seller_name_en"]);
                sb.AppendFormat(@"""seller_branch_name"": ""{0}"",", DR["seller_branch_name"]);
                sb.AppendFormat(@"""seller_branch_code"": ""{0}"",", DR["seller_branch_code"]);
                sb.AppendFormat(@"""seller_taxid"": ""{0}"",", DR["seller_taxid"].ToString() + DR["seller_branch_code"].ToString());
                sb.AppendFormat(@"""seller_address_th_1"": ""{0}"",", DR["seller_address_th_1"].ToString().TrimStart().TrimEnd());
                sb.AppendFormat(@"""seller_address_th_2"": ""{0}"",", "");
                sb.AppendFormat(@"""seller_address_en_1"": ""{0}"",", "");
                sb.AppendFormat(@"""seller_address_en_2"": ""{0}"",", "");
                sb.AppendFormat(@"""seller_post_code"": ""{0}"",", DR["seller_post_code"].ToString().TrimStart().TrimEnd());
                sb.AppendFormat(@"""seller_building_name"": ""{0}"",", DR["seller_building_name"]);
                sb.AppendFormat(@"""seller_street_name"": ""{0}"",", DR["seller_street_name"]);
                sb.AppendFormat(@"""seller_city_name"": ""{0}"",", DR["seller_city_name"]);
                sb.AppendFormat(@"""seller_city_sub_division_code"": ""{0}"",", DR["seller_city_sub_division_code"].ToString().TrimStart().TrimEnd());
                sb.AppendFormat(@"""seller_province_code"": ""{0}"",", DR["seller_province_code"]);
                sb.AppendFormat(@"""seller_building_no"": ""{0}"",", DR["seller_address_th_1"].ToString().TrimStart().TrimEnd().Length == 0 ? "" : DR["seller_address_th_1"].ToString().TrimStart().TrimEnd().Substring(0, 16));
                sb.AppendFormat(@"""seller_phone"": ""{0}""", DR["seller_phone"]);
                sb.Append("},");

                sb.Append(@"""buyer_information"":{");
                sb.AppendFormat(@"""buyer_name"": ""{0}"",", DR["buyer_name"]);
                sb.AppendFormat(@"""buyer_id"": ""{0}"",", DR["buyer_id"]);
                sb.AppendFormat(@"""buyer_branch_name"": ""{0}"",", DR["buyer_branch_name"]);
                sb.AppendFormat(@"""buyer_branch_code"": ""{0}"",", DR["buyer_branch_code"]);
                sb.AppendFormat(@"""buyer_schemeid"": ""{0}"",", DR["buyer_schemeid"]);
                sb.AppendFormat(@"""buyer_taxid"": ""{0}"",", DR["buyer_taxid"]);
                sb.AppendFormat(@"""buyer_address_1"": ""{0}"",", DR["buyer_address_1"]);
                sb.AppendFormat(@"""buyer_address_2"": ""{0}"",", "");
                sb.AppendFormat(@"""buyer_post_code"": ""{0}"",", DR["seller_post_code"].ToString().TrimStart().TrimEnd());
                sb.AppendFormat(@"""buyer_country_code"": ""{0}""", DR["buyer_country_code"]);
                sb.Append("},");

                sb.Append(@"""line_items"":[");
                sb.Append(getbody(documentno, outletcode));
                sb.Append("],");
                var cmdqty = StandardLIB.getcmd(@"\Etax\Subtotalqty").Replace("{documentno}", documentno).Replace("{ISDB}", "");
                var getqty = StandardLIB.runcmd(cmdqty, outletcode);
                var sub_total_qty = "";
                foreach (DataRow qty in getqty.Rows) {
                    sub_total_qty = qty["sub_total_qty"].ToString();
                }
                sb.Append(@"""end_of_bill"":{");
                sb.AppendFormat(@"""sub_total_qty"": ""{0}"",", sub_total_qty.ToString());
                sb.AppendFormat(@"""end_total_amount_ex_vat"": ""{0}"",", Convert.ToDecimal(DR["end_total_amount_ex_vat"]).ToString("0.00"));
                sb.AppendFormat(@"""end_total_amount_display"":""{0}"",", Convert.ToDecimal(DR["end_total_amount_display"]).ToString("0.00"));
                sb.Append(@"""end_discount"": [");
                sb.Append("{");
                sb.AppendFormat(@"""end_indicator_reason_discount"": ""{0}"",", DR["end_indicator_reason_discount"]);
                sb.AppendFormat(@"""end_reason_discount_code"": ""{0}"",", DR["end_reason_discount_code"]);
                sb.AppendFormat(@"""end_amount_discount"": ""{0}""", Convert.ToDecimal(DR["end_amount_discount"]).ToString("0.00"));
                sb.Append("},");
                sb.Append("{");
                sb.AppendFormat(@"""end_indicator_reason_discount"": ""{0}"",", DR["end_indicator_reason_Charge"]);
                sb.AppendFormat(@"""end_reason_discount_code"": ""{0}"",", DR["end_reason_discount_Charge"]);
                sb.AppendFormat(@"""end_amount_discount"": ""{0}""", Convert.ToDecimal(DR["end_amount_Charge"]).ToString("0.00"));
                sb.Append("}");
                sb.Append("],");
                sb.AppendFormat(@"""end_total_charge"": ""{0}"",", Convert.ToDecimal(DR["end_total_charge"]).ToString("0.00"));
                sb.AppendFormat(@"""end_total_amount_after_discount"": ""{0}"",", Convert.ToDecimal(DR["end_total_amount_after_discount"]).ToString("0.00"));
                sb.AppendFormat(@"""end_percent_vat"": {0},", DR["end_percent_vat"]);
                sb.AppendFormat(@"""end_total_vat_7_base_amount"": ""{0}"",", Convert.ToDecimal(DR["end_total_vat_7_base_amount"]).ToString("0.00"));
                sb.AppendFormat(@"""end_total_vat_7_amount"": ""{0}"",", Convert.ToDecimal(DR["end_total_vat_7_amount"]).ToString("0.00"));
                sb.AppendFormat(@"""end_total_vat_0_base_amount"": ""{0}"",", Convert.ToDecimal(DR["end_total_vat_0_base_amount"]).ToString("0.00"));
                sb.AppendFormat(@"""end_total_non_vat_base_amount"": ""{0}"",", Convert.ToDecimal(DR["end_total_non_vat_base_amount"]).ToString("0.00"));
                sb.AppendFormat(@"""end_total_payment"": ""{0}"",", Convert.ToDecimal(DR["end_total_payment"]).ToString("0.00"));
                sb.AppendFormat(@"""end_total_payment_th"": ""{0}"",", "(" + getCurrency.bathtext(Convert.ToDecimal(DR["end_total_payment"]).ToString("N2")) + ")");
                sb.AppendFormat(@"""end_total_payment_en"": ""{0}"",", "");
                sb.AppendFormat(@"""end_currency_code"": ""{0}""", DR["end_currency_code"]);
                sb.Append("},");

                sb.Append(@"""reference_doc"":{");
                sb.Append(@"""refer_order"": [");
                sb.Append("{");
                sb.AppendFormat(@"""refer_order_no"": ""{0}"",", DR["refer_order_no"]);
                sb.AppendFormat(@"""refer_order_date"": ""{0}""", "");
                sb.Append("}");
                sb.Append("],");
                sb.Append(@"""refer_doc"": [");
                sb.Append("{");
                sb.AppendFormat(@"""refer_doc_no"": ""{0}"",", DR["refer_doc_no"]);
                sb.AppendFormat(@"""refer_issue_date"": ""{0}"",", DR["refer_issue_date"]);
                sb.AppendFormat(@"""refer_doc_type"": ""{0}""", DR["refer_doc_type"]);
                sb.Append("}");
                sb.Append("],");
                sb.AppendFormat(@"""refer_original_amount"": ""{0}"",", DR["refer_original_amount"]);
                sb.AppendFormat(@"""refer_correct_amount"": ""{0}"",", DR["refer_correct_amount"]);
                sb.AppendFormat(@"""refer_difference_amount"": ""{0}"",", DR["refer_difference_amount"]);
                sb.AppendFormat(@"""refer_purpose_code"": ""{0}"",", DR["refer_purpose_code"]);
                sb.AppendFormat(@"""refer_purpose_desc"": ""{0}""", DR["refer_purpose_desc"]);
                sb.Append("},");

                sb.Append(@"""payment_terms"":{");
                sb.AppendFormat(@"""payment_term_code"": ""{0}"",", DR["payment_term_code"]);
                sb.AppendFormat(@"""payment_term_description"": ""{0}"",", DR["payment_term_description"]);
                sb.AppendFormat(@"""payment_due_date"": ""{0}"",", "");
                sb.AppendFormat(@"""payment_credit"": ""{0}"",", DR["payment_credit"]);
                sb.AppendFormat(@"""payment_credit_amount"": ""{0}"",", Convert.ToDecimal(DR["payment_credit_amount"]).ToString("0.00"));
                sb.AppendFormat(@"""payment_other"": ""{0}"",", DR["payment_other"]);
                sb.AppendFormat(@"""payment_other_amount"": ""{0}"",", Convert.ToDecimal(DR["payment_other_amount"]).ToString("0.00"));
                sb.AppendFormat(@"""payment_cash"": ""{0}"",", DR["payment_cash"]);
                sb.AppendFormat(@"""payment_cash_amount"": ""{0}"",", Convert.ToDecimal(DR["payment_cash_amount"]).ToString("0.00"));
                sb.AppendFormat(@"""payment_change"": ""{0}""", Convert.ToDecimal(DR["payment_change"]).ToString("0.00"));
                sb.Append("},");

                sb.Append(@"""ship_from"":{");
                sb.AppendFormat(@"""ship_from_name"": ""{0}"",", DR["ship_from_name"]);
                sb.AppendFormat(@"""ship_from_phone"": ""{0}"",", DR["ship_from_phone"]);
                sb.AppendFormat(@"""ship_from_address_1"": ""{0}"",", DR["ship_from_address_1"]);
                sb.AppendFormat(@"""ship_from_address_2"": ""{0}"",", DR["ship_from_address_2"]);
                sb.AppendFormat(@"""ship_from_date_time"": ""{0}""", DR["ship_from_name"] == "" ? "" : ship_from_date_time.ToString());
                sb.Append("},");
                sb.Append(@"""ship_to"":{");
                sb.AppendFormat(@"""ship_to_name"": ""{0}"",", DR["ship_TO_name"]);
                sb.AppendFormat(@"""ship_to_phone"": ""{0}"",", DR["ship_TO_phone"]);
                sb.AppendFormat(@"""ship_to_address_1"": ""{0}"",", DR["ship_TO_address_1"]);
                sb.AppendFormat(@"""ship_to_address_2"": ""{0}""", DR["ship_TO_address_2"]);
                sb.Append("},");

                sb.Append(@"""other"":{");
                //sb.AppendFormat(@"""email_to"": [{0}],", getemailto(documentno));
                //sb.AppendFormat(@"""email_cc"": [{0}],", getemailcc(documentno));
                sb.AppendFormat(@"""password_pdf"": ""{0}"",", DR["password_pdf"]);
                sb.AppendFormat(@"""table_no"": ""{0}"",", DR["table_no"]);
                sb.AppendFormat(@"""ref_no"": ""{0}"",", DR["ref_no"]);
                sb.AppendFormat(@"""member_number"": ""{0}"",", DR["member_number"]);
                sb.AppendFormat(@"""member_name"": ""{0}"",", DR["member_name"]);
                sb.AppendFormat(@"""reward_balance"": ""{0}"",", DR["reward_balance"]);
                sb.AppendFormat(@"""reward_receive"": ""{0}"",", DR["reward_receive"]);
                sb.AppendFormat(@"""reward_exp"": ""{0}"",", DR["reward_exp"]);
                sb.AppendFormat(@"""line_item_vat_amount_t03"": ""{0}""", Convert.ToDecimal(DR["line_item_vat_amount_t03"]).ToString("0.00"));
                sb.Append("}");
                sb.Append("}");
                try
                {
                    body = sb.ToString();
                    CALLAPI(body, DocTYPE, documentno, "getabb", vattype, "", "", DR["outletcode"].ToString());
                    json = "true";

                }
                catch (Exception ex)
                {
                    errorlog.Clear();
                    errorlog.Append("{");
                    errorlog.AppendFormat(@"""DOCTYPE"": {0},", DocTYPE);
                    errorlog.AppendFormat(@"Error:""{0}""", ex.ToString().Replace("'", " ").Replace(" ", "").Replace("/", "").Replace("(", "").Replace(")", "").Trim());
                    errorlog.Append("}");
                    update_log(body, errorlog.ToString(), documentno, "0", "", "getabb", "0", outletcode);
                   json = "true";
                    continue;
                }
            }
            return json;
        }
        catch (Exception ex)
        {
            errorlog.Clear();
            errorlog.Append("{");
            errorlog.AppendFormat(@"""DOCTYPE"":{0},", DocTYPE);
            errorlog.AppendFormat(@"Error:""{0}""", ex.ToString().Replace("'", " ").Replace(" ", "").Replace("/", "").Replace("(", "").Replace(")", "").Trim());
            errorlog.Append("}");
            update_log(body, errorlog.ToString(), documentno, "0", "", "getabb", "0", outletcode);
           json = "true";
            return json;
        }

    }
    public static void CALLAPI(string body, string DocTYPE, string documentno, string action, string vattype, string INV_NO_NEW, string Remark, string outletcode)
    {
        StringBuilder datalog = new StringBuilder();
        var currentdate = StandardLIB.GetDateFromServer(StandardLIB.ConnectionSTR("global.txt")).ToString("yyyy-MM-dd HH:mm:ss");
        var TimeStart = currentdate;
        var ResponseMessage = "";
        var status = "0";
        datalog.Clear();
        datalog.Append("{");
        datalog.AppendFormat(@"""StartSendApi"":""{0}"",", currentdate);
        var ContentType = "application/json";
        var cmdsql = StandardLIB.getcmd(@"\Etax\forAPI").Replace("{outletcode}", outletcode);
        var forapi = StandardLIB.runcmd(cmdsql, "global.txt");
        var accesstoken = forapi.AsEnumerable().Where(row => row.Field<string>("Outletcode") == outletcode.ToUpper()).Select(row => row.Field<string>("accesstoken")).FirstOrDefault();
        var URL = forapi.AsEnumerable().Where(row => row.Field<string>("Outletcode") == outletcode.ToUpper()).Select(row => row.Field<string>("E_Tax_url")).FirstOrDefault();
        HttpWebRequest myReq = (HttpWebRequest)HttpWebRequest.Create(URL);
        myReq.Method = "POST";
        myReq.Headers.Add("x-access-token", accesstoken);
        myReq.ContentType = ContentType;
        byte[] byteArray = Encoding.UTF8.GetBytes(body);
        myReq.ContentLength = byteArray.Length;
        Stream dataStream = myReq.GetRequestStream();
        dataStream.Write(byteArray, 0, byteArray.Length);
        dataStream.Close();
        var a = myReq.ToString();
        var myResp = myReq.GetResponse();
        var TimeEnd = currentdate;
        TimeSpan useTimeSpen = DateTime.Parse(TimeEnd) - DateTime.Parse(TimeStart);
        Stream dataStrea = myResp.GetResponseStream();
        StreamReader reader = new StreamReader(dataStrea);
        string responseFromServer = reader.ReadToEnd();
        var json2 = JObject.Parse(responseFromServer);
        ResponseMessage = responseFromServer;
        datalog.AppendFormat(@"""Status"":""{0}"",", json2["code"].ToString());
        if (json2["code"].ToString() == "200")
        {
            datalog.AppendFormat(@"""Result"":{0},", json2["result"].ToString());
            status = "1";
        }
        else if (json2["code"].ToString() == "400")
        {
            try
            {
                datalog.AppendFormat(@"""Result"":""{0}"",", json2["result"]["TH"].ToString());
            }
            catch (Exception)
            {
                datalog.AppendFormat(@"""Result"":""{0}"",", json2["result"].ToString().Replace("'", ""));
            }
        }
        else {
            datalog.AppendFormat(@"""Result"":""{0}"",", "ระบบมีปัญหากรุณาติดต่อแผนก IT");
        }

        datalog.AppendFormat(@"""DOCTYPE"":""{0}"",", DocTYPE);
        datalog.AppendFormat(@"""SendComplete"":""{0}"",", currentdate);
        datalog.AppendFormat(@"""EndAllProcess"":""{0}""", currentdate);
        datalog.Append("}");

        update_log(body, datalog.ToString(), documentno, status, Remark, action, useTimeSpen.ToString(),outletcode);
    }
    public static void save_log(string documentno, string action, string vattype, string outletcode)
    {
        var currentdate = StandardLIB.GetDateFromServer(StandardLIB.ConnectionSTR("global.txt")).ToString("yyyy-MM-dd");
        var qry = " insert into Tax_SaveLog_API ([INVNO],[Description],[Description_Resend],[CreateDate],[Action],[jobStatus],[job_resend_count],[Vat_Type],[remark]) values ('" + documentno + "','','','" + currentdate + "','" + action + "','0',0,'" + vattype + "','')";
        StandardLIB.cmddba(qry, "global.txt");
    }
    private static void update_log(string json_body, string dayalog, string documentno, string status, string remark, string action, string timespan, string outletcode)
    {
        var qry = "update Tax_SaveLog_API set [Time_Request]='" + timespan + "',[json_body]='" + json_body.Replace("'", " ").Replace("%", " ") + "', [Description] = '" + dayalog + "' , jobStatus = '" + status + "' , [remark] = '" + remark + "' where [INVNO]='" + documentno + "' and Action = '" + action + "'";
        StandardLIB.cmddba(qry, "global.txt");
    }
    public static string getemailto(string docno)
    {
        var json = "";
        StringBuilder sb = new StringBuilder();
        if (docno == "")
        {
            sb.Clear();
            sb.Append("{");
            sb.AppendFormat("\"email\": \"{0}\"", "noreply@sukishigroup.com");
            sb.Append("}");
            json = sb.ToString();
        }
        else
        {
            sb.Clear();
            sb.Append("{");
            sb.AppendFormat("\"email\": \"{0}\"", docno.TrimStart().TrimEnd());
            sb.Append("}");
            json = sb.ToString();
        }
        return json;
    }
    public static string getemailcc(string docno)
    {
        StringBuilder sb = new StringBuilder();
        var Json = "";
        if (docno == "")
        {
            sb.Clear();
            sb.Append("{");
            sb.AppendFormat("\"email\": \"{0}\"", "noreply@sukishigroup.com");
            sb.Append("}");
            Json = sb.ToString();
        }
        else
        {
            sb.Clear();
            sb.Append("{");
            sb.AppendFormat("\"email\": \"{0}\"", docno.TrimStart().TrimEnd());
            sb.Append("}");
            Json = sb.ToString();
        }

        return Json;
    }
    public static string getbody(string docno, string outletcode)
    {
        StringBuilder sb = new StringBuilder();
        var json = "";
        var qry = StandardLIB.getcmd(@"\Etax\Getbody_Natural").Replace("{documentno}", docno).Replace("{ISDB}", "");
        var ddt = StandardLIB.runcmd(qry, outletcode);
        var nump = 0;
        sb.Clear();
        if (ddt.Rows.Count == 0)
        {
            throw new Exception(" No dataDetail for send ");
        }
        foreach (DataRow dr in ddt.Rows)
        {
            nump += 1;
            sb.Append("{");
            sb.AppendFormat("\"line_item_no\": \"{0}\",", nump);
            sb.AppendFormat("\"line_item_id\": \"{0}\",", dr["line_item_id"]);
            sb.AppendFormat("\"line_item_name\": \"{0}\",", dr["line_item_name"]);
            sb.AppendFormat("\"line_item_subject\": \"{0}\",", dr["line_item_subject"]);
            sb.AppendFormat("\"line_item_content\": \"{0}\",", dr["line_item_content"]);
            sb.AppendFormat("\"line_item_quantity\": \"{0}\",", dr["line_item_quantity"]);
            sb.AppendFormat("\"line_item_unit\": \"{0}\",", dr["line_item_unit"]);
            sb.AppendFormat("\"line_item_unit_price\": \"{0}\",", System.Convert.ToDecimal(dr["line_item_unit_price"]).ToString("0.00"));
            sb.AppendFormat("\"line_item_indicator_pu\": \"{0}\",", dr["line_item_Indicator_pu"]);
            sb.AppendFormat("\"line_item_reason_discount_pu\": \"{0}\",", dr["line_item_reason_discount_pu"]);
            sb.AppendFormat("\"line_item_amount_discount_pu\": \"{0}\",", System.Convert.ToDecimal(dr["line_item_amount_discount_pu"]).ToString("0.00"));
            sb.AppendFormat("\"line_item_total_after_discount_pu\": \"{0}\",", System.Convert.ToDecimal(dr["line_item_total_after_discount_pu"]).ToString("0.00"));
            sb.AppendFormat("\"line_item_indicator_pl\": \"{0}\",", dr["line_item_Indicator_pl"]);
            sb.AppendFormat("\"line_item_reason_discount_pl\": \"{0}\",", dr["line_item_reason_discount_pl"]);
            sb.AppendFormat("\"line_item_amount_discount_pl\":\"{0}\",", System.Convert.ToDecimal(dr["line_item_amount_discount_pl"]).ToString("0.00"));
            sb.AppendFormat("\"line_item_total_after_discount_pl\": \"{0}\",", System.Convert.ToDecimal(dr["line_item_total_after_discount_pl"]).ToString("0.00"));
            sb.AppendFormat("\"line_item_tax_base\": \"{0}\",", System.Convert.ToDecimal(dr["line_item_tax_base"]).ToString("0.00"));
            sb.AppendFormat("\"line_item_vat_type\": \"{0}\",", dr["line_item_vat_type"]);
            sb.AppendFormat("\"line_item_percent_vat\":\"{0}\",", dr["line_item_percent_vat"]);
            sb.AppendFormat("\"line_item_vat_amount\": \"{0}\",", System.Convert.ToDecimal(dr["line_item_vat_amount"]).ToString("0.00"));
            sb.AppendFormat("\"line_item_total_in_vat\": \"{0}\",", System.Convert.ToDecimal(dr["line_item_total_in_vat"]).ToString("0.00"));
            sb.AppendFormat("\"line_item_display_unitprice\": \"{0}\",", System.Convert.ToDecimal(dr["line_item_display_unitprice"]).ToString("0.00"));
            sb.AppendFormat("\"line_item_display_amount\": \"{0}\"", System.Convert.ToDecimal(dr["line_item_display_amount"]).ToString("0.00"));
            if (nump == ddt.Rows.Count)
                sb.Append("}");
            else
                sb.Append("},");
        }
        json = sb.ToString();
        return json;
    }
}