using System.Collections.Generic;
using System.Linq;
using System.Windows.Controls;

namespace receipt.Models
{
    public class receipt<T> : List<T> {

        public string bottom_text { get; set; }
        public string checkbill_remark { get; set; }
        public string vat_text { get; set; }
        public string Survey { get; set; }
        public string Etax_url { get; set; }
        public string qr_Survey { get; set; }
        public string qr_Etax_url { get; set; }
        public string crm_type_name { get; set; }
        public string member_code { get; set; }
        public string crm_customer_info { get; set; }
        public string crm_point_earn { get; set; }
        public string crm_point_balance { get; set; }
        public string crm_expired_at { get; set; }
        public string Path_logo { get; set; }
        public string Invoice { get; set; }
        public string Count_table_close { get; set; }

        public receipt(List<T> items,string bottom_text,string checkbill_remark, string vat_text,string Survey, string Etax_url
            , string crm_type_name,string member_code,string crm_customer_info,string crm_point_earn,string crm_point_balance,string crm_expired_at,string Path_logo, string Invoice,string Count_table_close) {
            
            this.bottom_text = bottom_text;
            this.checkbill_remark = checkbill_remark;
            this.vat_text = vat_text;
            qr_Survey = Survey == "" ? "" : "https://api.weordering.com/create_qrcode.php?qr=" + Survey;
            qr_Etax_url = "https://api.weordering.com/create_qrcode.php?qr=" + Etax_url; 
            this.Survey = Survey;
            this.Etax_url = Etax_url;   
            this.crm_type_name = crm_type_name;
            this.member_code = member_code;
            this.crm_customer_info = crm_customer_info;
            this.crm_point_earn = crm_point_earn;
            this.crm_point_balance = crm_point_balance;
            this.crm_expired_at = crm_expired_at;
            this.Path_logo = Path_logo;
            this.Invoice = Invoice;
            this.Count_table_close = Count_table_close;
            AddRange(items);

        }
        public static receipt<T> create(List<T> source, string bottom_text, string checkbill_remark, string vat_text, string Survey, string Etax_url
            , string crm_type_name, string member_code, string crm_customer_info, string crm_point_earn, string crm_point_balance, string crm_expired_at,string Path_logo,string Invoice,string Count_table_close)
        {
            var items = source.ToList();
            return new receipt<T>(items, bottom_text, checkbill_remark, vat_text, Survey, Etax_url, crm_type_name, member_code, crm_customer_info, crm_point_earn, crm_point_balance, crm_expired_at, Path_logo, Invoice, Count_table_close);
        }
    }

    public class receiptitem
    {
        public string l { get; set; }
        public string c { get; set; }
        public string r { get; set; }
        public string c2 { get; set; }
    }







}