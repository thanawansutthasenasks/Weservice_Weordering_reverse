namespace blankproject.Models
{
   
    public class prdinfo {
        public string VFcode { get; set; }
        public string Fcode { get; set; }
        public string imgpath { get; set; }
        public string product_name { get; set; }      
        public string tag_foodtype { get; set; }
        public string FPriceSell { get; set; }
        public string remark { get; set; }
    }
    public class cart {
        public string Fcode { get; set; }
        public string product_name { get; set;}
        public string menu_type { get; set; }
        public string FpriceSell { get; set;}
        public int QTY { get; set;}
        public string FFcode { get; set; }
        public string imgpath { get; set; }
        

    }



    
}