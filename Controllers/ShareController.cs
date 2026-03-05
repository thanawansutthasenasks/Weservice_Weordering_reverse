using System.Web.Mvc;
using System.Web;
using System.Collections.Generic;
using System.Net.Http.Headers;
using System.Net.Http;
using System.Text;
using System.Threading.Tasks;
using System;
using Newtonsoft.Json.Linq;

public class ShareController : Controller
{


    public string checkprice_not_zero = "";

    public void savecookie(string key, string value, int days = 30)
    {
        HttpCookie cookie = new HttpCookie(key);
        cookie.Value = HttpUtility.UrlEncode(value);  // รองรับภาษาไทย
        cookie.Expires = DateTime.Now.AddDays(days);
        cookie.HttpOnly = false;   // ให้ JavaScript อ่านได้
        cookie.Path = "/";         // ให้ทุกหน้าอ่านได้
        Response.Cookies.Add(cookie);
    }

    public void savecookie2(string key, string value)
    {
        int days = 30;
        HttpCookie cookie = new HttpCookie(key);
        cookie.Value = HttpUtility.UrlEncode(value);  // รองรับภาษาไทย
        cookie.Expires = DateTime.Now.AddDays(days);
        cookie.HttpOnly = false;   // ให้ JavaScript อ่านได้
        cookie.Path = "/";         // ให้ทุกหน้าอ่านได้
        Response.Cookies.Add(cookie);
    }

    public string readcookie(string key)
    {
        var cookie = Request.Cookies[key];
        if (cookie == null) return "";
        return HttpUtility.UrlDecode(cookie.Value);
    }


    public string readjson(string strjson, string spath)
{
    try
    {
        JToken token = JObject.Parse(strjson);

        // แยก path ด้วย "."
        string[] parts = spath.Split('.');

        foreach (var p in parts)
        {
            // ถ้ามี index เช่น promotions.0.id
            if (int.TryParse(p, out int index))
            {
                token = token[index]; // เป็น array
            }
            else
            {
                token = token[p]; // เป็น object
            }

            if (token == null)
                return "";
        }

        return token.ToString();
    }
    catch
    {
        return "";
    }
}



public static async Task<string> callapi(
    string url,
    string method = "POST",
    Dictionary<string, string> headers = null,
    Dictionary<string, string> body = null)
    {

        using (var client = new HttpClient())
        {
            if (headers != null)
            {
                foreach (var header in headers)
                {
                    if (header.Key.Equals("Authorization", StringComparison.OrdinalIgnoreCase))
                    {
                        client.DefaultRequestHeaders.Authorization = AuthenticationHeaderValue.Parse(header.Value);
                    }
                    else
                    {
                        client.DefaultRequestHeaders.Add(header.Key, header.Value);
                    }
                }
            }

            HttpContent content = null;
            if (body != null && body.Count > 0)
            {
                content = new FormUrlEncodedContent(body);
            }

            try
            {
                HttpResponseMessage response = method.ToUpper() == "POST"
                    ? await client.PostAsync(url, content)
                    : await client.GetAsync(url);

                string responseString = await response.Content.ReadAsStringAsync();

                if (!response.IsSuccessStatusCode)
                {
                    return $"Error: {response.StatusCode}\n{responseString}";
                }

                return responseString;
            }
            catch (Exception ex)
            {
                return $"Exception: {ex.Message}";
            }
        }
    }

    public static async Task<string> callapi2(
    string url,
    Dictionary<string, string> headers,
    string jsonBody,
    int timeoutSeconds = 30)
    {
        using (var client = new HttpClient())
        {
            client.Timeout = TimeSpan.FromSeconds(timeoutSeconds);

            // ✅ เพิ่ม headers ทั้งหมดจาก Dictionary
            if (headers != null)
            {
                foreach (var header in headers)
                {
                    if (header.Key.Equals("Authorization", StringComparison.OrdinalIgnoreCase))
                    {
                        if (header.Value.StartsWith("Bearer ", StringComparison.OrdinalIgnoreCase))
                        {
                            var tokenValue = header.Value.Substring("Bearer ".Length);
                            client.DefaultRequestHeaders.Authorization =
                                new AuthenticationHeaderValue("Bearer", tokenValue);
                        }
                    }
                    else
                    {
                        client.DefaultRequestHeaders.Add(header.Key, header.Value);
                    }
                }
            }

            // ✅ สร้างเนื้อหา JSON
            var content = new StringContent(jsonBody ?? "", Encoding.UTF8, "application/json");

            try
            {
                Console.WriteLine($"[HTTP] Sending POST → {url}");
                var response = await client.PostAsync(url, content);

                Console.WriteLine($"[HTTP] Response {(int)response.StatusCode}: {response.ReasonPhrase}");

                string result = await response.Content.ReadAsStringAsync();
                return result;
            }
            catch (Exception ex)
            {
                return $"Exception: {ex.Message}";
            }
        }









    }





}