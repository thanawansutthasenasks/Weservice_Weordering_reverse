using System.Collections.Generic;
using System.Linq;
using System.Windows.Controls;

namespace config.Models
{
    public class ConfigViewModel
    {
        public List<lineconfig> LineConfigs { get; set; }
        public List<t_config_kds> KdsConfigs { get; set; }
    }
    public class t_config_kds
    {
        public string k { get; set; }
        public string v { get; set; }
        public string program { get; set; }
    }
    public class lineconfig
    {
        public string URL_authorization { get; set; }
        public string URL_Token { get; set; }
        public string ClientSecret { get; set; }
        public string ClientId { get; set; }
        public string redirectUri { get; set; }
    }







}