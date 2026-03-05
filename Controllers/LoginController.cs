
using System.IO;
using System.Text;
using System.Web.Mvc;
using Newtonsoft.Json.Linq;
using System.Net;

using System.Web;
using static System.Net.WebRequestMethods;
using System;
using System.Security.Policy;
using Microsoft.Ajax.Utilities;
using System.Threading.Tasks;
using System.Collections.Generic;
using Weservice.Controllers;
using static System.Windows.Forms.VisualStyles.VisualStyleElement.StartPanel;
using System.Web.Helpers;
using System.Web.Optimization;


namespace Weservice.Controllers
{


    public class LoginController : ShareController
    {


        public async Task<ActionResult> LineLogin2(string code)
        {


            string url = "http://192.168.23.5:5004/token";
            var headers = new Dictionary<string, string>
                {
                    { "Authorization", "Basic R1FIWFFhc250Nld4VlprVGtBN2ljUWVGY1NncVpET286WFhGTUhmZUdhYzE1aTdRUg==" }
                };


           

            // Body
            var body = new Dictionary<string, string>
                {
                    { "username", "possks01" },
                    { "password", "possks01@sks#" }

                };

            // เรียกผ่านฟังก์ชันกลาง
            string result = await callapi(url, "POST", headers, body);


           //  return Content(result);


             var json = JObject.Parse(result);
             String  accress_token= (string)json["access_token"];

          url = "http://192.168.23.5:5004/get-member-benefits?verify_member=0901975612";

          headers = new Dictionary<string, string>
             {
                 { "Authorization", "Bearer "+accress_token }
             };


         body = new Dictionary<string, string>
             {
                 { "verify_member", "0901975612" }

             };


          result = await callapi(url, "GET", headers, body);


           


            savecookie("member_code", readjson(result, "data.member_code"));
            savecookie("member_mobile", readjson(result, "data.mobile"));


            AppData.dic.TryAdd("member_json", result);


            return Content(result);

        }



        public ActionResult LineLogin(string code)
        {
            var getconfig = StandardLIB.readtext("Line_settings.json");
            var Line_settings = JObject.Parse(getconfig);
            string client_id = Line_settings["Linelogin"]["ClientId"].ToString();
            string clientSecret = Line_settings["Linelogin"]["ClientSecret"].ToString();
            string URL_authorization = Line_settings["Linelogin"]["URL_authorization"].ToString();
            string URL_Token = Line_settings["Linelogin"]["URL_Token"].ToString();
            string redirectUri = Line_settings["Linelogin"]["redirectUri"].ToString();


            if (string.IsNullOrEmpty(code))
            {
               
               
                string newState = Guid.NewGuid().ToString();
                string lineLoginUrl = URL_authorization +
                              $"?response_type=code" +
                              $"&client_id={client_id}" +
                              $"&redirect_uri={HttpUtility.UrlEncode(redirectUri)}" +
                              $"&state=1234" +
                              $"&scope=profile%20openid%20email";
                return Redirect(lineLoginUrl);
            }
            else {

                try
                {
                    HttpWebRequest gettoken = (HttpWebRequest)HttpWebRequest.Create(URL_Token);
                    gettoken.Method = "POST";
                    gettoken.ContentType = "application/x-www-form-urlencoded";
                    gettoken.Accept = "application/json";
                    string postData = "grant_type=authorization_code" +
                          "&code=" + code +
                          "&redirect_uri=" + redirectUri + "" +
                          "&client_id=" + client_id + "" +
                          "&client_secret=" + clientSecret + "";
                    byte[] byteArray = Encoding.UTF8.GetBytes(postData);
                    gettoken.ContentLength = byteArray.Length;
                    Stream dataStream = gettoken.GetRequestStream();
                    dataStream.Write(byteArray, 0, byteArray.Length);
                    dataStream.Close();

                    var myResp = gettoken.GetResponse();
                    Stream dataStrea = myResp.GetResponseStream();
                    StreamReader reader = new StreamReader(dataStrea);
                    string responseFromServer = reader.ReadToEnd();
                    var json2 = JObject.Parse(responseFromServer);
                    var accessToken = "Bearer " + json2["access_token"];
                    HttpWebRequest getProfile = (HttpWebRequest)WebRequest.Create("https://api.line.me/v2/profile");
                    getProfile.Method = "GET";
                    getProfile.Headers.Add("Authorization", accessToken); // ต้องเป็น "Bearer {token}"
                    HttpWebResponse response = (HttpWebResponse)getProfile.GetResponse();
                    Stream stream = response.GetResponseStream();
                    StreamReader readers = new StreamReader(stream);
                    string responseText = readers.ReadToEnd();
                   
                    return Content(responseText);
                }
                catch (Exception ex) {
                    return Content(ex.Message);


                }


            }

        }
      
    }
}
