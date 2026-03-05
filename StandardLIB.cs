using Microsoft.VisualBasic;
using QRCoder;
using System;
using System.Data;
using System.Data.SqlClient;
using System.Drawing;
using System.Drawing.Imaging;
using System.IO;
using System.Net;
using System.Net.Mail;
using System.Text;
using System.Transactions;
using System.Web;

public class StandardLIB
{
    public static string findimg(string KEY, string brandname)
    {
        if (string.IsNullOrWhiteSpace(KEY))
        {
            // Default image
            switch (brandname)
            {
                case "BBQ":
                    return "../images/icons/logox/bbq.png";

                case "BBQ-FC":
                    return "../images/icons/logo/bbq.png";

                case "BGBG":
                    return "../images/icons/logo/logo01.png";

                case "KING-SUKI":
                    return "../images/icons/logo/sukiking.png";
                case "KING-BBQ":

                    return "../images/icons/logo/bbqking.png";
                case "WWC":

                    return "../images/icons/logo/wwc.png";
                case "WGG":
                    return "../images/icons/logo/WOO.png";
                case "SED":
                    return "../images/icons/logo/bbq.png";

                default:
                    return "../images/icons/logox/bbq.png";
            }

        }
        else
        {
            string path = HttpContext.Current.Server.MapPath(KEY);

            if (File.Exists(path)) // Check if it's a file, not a directory
            {
                return ".." + KEY; // Ensure proper formatting
            }
            else
            {

                switch (brandname)
                {
                    case "BBQ":
                        return "../images/icons/logo/bbq.png";


                    case "BBQ-FC":
                        return "../images/icons/logo/bbq.png";

                    case "BGBG":
                        return "../images/icons/logo/logo01.png";

                    case "KING-SUKI":
                        return "../images/icons/logo/sukiking.png";
                    case "KING-BBQ":

                        return "../images/icons/logo/bbqking.png";
                    case "WWC":

                        return "../images/icons/logo/wwc.png";
                    case "WGG":
                        return "../images/icons/logo/WOO.png";
                    case "SED":
                        return "../images/icons/logo/bbq.png";

                    default:
                        return "../images/icons/logo/bbq.png";
                }

            }
        }
    }
    public static string readtext(string KEY)
    {
        var data = "";
        StreamReader objIp = File.OpenText(HttpContext.Current.Server.MapPath(@"\bin\setting\" + KEY));
        string datadata = objIp.ReadToEnd();
        data = datadata;
        return data;

    }
    public static SqlConnection ConnectionSTR(string tbl)
    {

        SqlConnection connectstr;
        if (tbl == "global.txt")
        {
            StreamReader objIp = File.OpenText(HttpContext.Current.Server.MapPath(@"\bin\setting\" + tbl));
            string stringReader = objIp.ReadToEnd();

            connectstr = new SqlConnection(stringReader.ToString());
            return connectstr;
        }
        else
        {
            StreamReader objIp = File.OpenText(HttpContext.Current.Server.MapPath(@"\bin\setting\global.txt"));
            string stringReader = objIp.ReadToEnd();
            var cmd = getcmd("outletdata").Replace("{Outletcode}", tbl);
            DataTable DT = new DataTable();
            DT = Querydinamic(cmd, stringReader);
            var a = "";
            foreach (DataRow dr in DT.Rows)
            {
                a = dr["lconn"].ToString();
            }
            connectstr = new SqlConnection(a);
            return connectstr;
        }


    }
    public static string getcmd(string KEY)
    {
        StreamReader objIp = File.OpenText(HttpContext.Current.Server.MapPath(@"\bin\sql\" + KEY + ".sql"));
        string stringReader = objIp.ReadToEnd();
        string value = stringReader;
        return value;
    }

    public static string convertdate(string datestr)
    {
        var dateDATA = datestr.ToString().Split(Convert.ToChar("-"));
        var year = dateDATA[2];
        var month = dateDATA[1];
        var day = dateDATA[0];
        var time = "";
        var lastdate = year + "-" + month + "-" + day + " " + time;
        return lastdate;
    }
    public static DateTime GetDateFromServer(SqlConnection connection)
    {
        try
        {
            return DateTime.Parse((string)new SqlCommand("SELECT GETDATE() As CurrentDateTime", connection).ExecuteScalar());
        }
        catch (Exception ex)
        {
            return DateTime.Now;
        }
    }
    public static System.Data.DataTable runcmd(string Querys, string key)
    {
        DataSet objDataSet = new DataSet();
        SqlCommand cmd = new SqlCommand();
        SqlConnection connectionString = ConnectionSTR(key);
        using (SqlConnection connection = new SqlConnection(connectionString.ConnectionString))
        {
            using (SqlDataAdapter adapter = new SqlDataAdapter())
            {
                try
                {
                    cmd.Connection = connection;
                    cmd.CommandText = Querys;
                    cmd.CommandType = CommandType.Text;
                    cmd.CommandTimeout = 3000;
                    adapter.SelectCommand = cmd;
                    connection.Open();
                    adapter.Fill(objDataSet, "header");
                    objDataSet.Tables["header"].AcceptChanges();
                    //objDataSet.AcceptChanges();
                }
                catch (Exception ex)
                {
                    throw new Exception(ex.Message);
                }
                finally
                {
                    if (connection.State != ConnectionState.Closed)
                        connection.Close();
                }
            }
        }
        return objDataSet.Tables["header"];
    }
    public static System.Data.DataTable Querydinamic(string Querys, string connectionStringval)
    {
        DataSet objDataSet = new DataSet();
        SqlCommand cmd = new SqlCommand();
        using (SqlConnection connection = new SqlConnection(connectionStringval))
        {
            using (SqlDataAdapter adapter = new SqlDataAdapter())
            {
                cmd.Connection = connection;
                cmd.CommandText = Querys;
                cmd.CommandType = CommandType.Text;
                cmd.CommandTimeout = 300000;
                adapter.SelectCommand = cmd;
                adapter.Fill(objDataSet, "header");
                objDataSet.Tables["header"].AcceptChanges();
                connection.Close();
            }
        }
        return objDataSet.Tables["header"];
    }


    public static void cmddba(string cmdsql, string tblname)
    {
        SqlCommand cmd = new SqlCommand();
        SqlConnection connectionString = ConnectionSTR(tblname);
        try
        {
            var transactionOptions = new TransactionOptions();
            transactionOptions.IsolationLevel = System.Transactions.IsolationLevel.ReadCommitted;
            transactionOptions.Timeout = TimeSpan.MaxValue;
            using (TransactionScope Scope = new TransactionScope(TransactionScopeOption.Required, transactionOptions))
            {
                using (SqlConnection connection = new SqlConnection(connectionString.ConnectionString))
                {
                    using (SqlCommand comm = new SqlCommand())
                    {
                        {
                            var withBlock = comm;
                            withBlock.Connection = connection;
                            withBlock.CommandText = cmdsql;
                            withBlock.CommandType = CommandType.Text;
                            cmd.CommandTimeout = 300000;
                        }
                        try
                        {
                            connection.Open();
                            comm.ExecuteNonQuery();
                            connection.Close();
                        }
                        catch (Exception ex)
                        {
                            throw new Exception("Error " + GetDateFromServer(connectionString) + " :" + ex.ToString());
                        }
                    }
                }
                Scope.Complete();
            }
        }
        catch (Exception ex)
        {
            throw new Exception("Error " + GetDateFromServer(connectionString) + " :" + ex.ToString());
        }
    }

    public static byte[] GenerateQrCode(string text)
    {
        using (QRCodeGenerator qrGenerator = new QRCodeGenerator())
        using (QRCodeData qrCodeData = qrGenerator.CreateQrCode(text, QRCodeGenerator.ECCLevel.Q))
        using (QRCode qrCode = new QRCode(qrCodeData))
        using (Bitmap qrCodeImage = qrCode.GetGraphic(20))
        using (MemoryStream ms = new MemoryStream())
        {
            qrCodeImage.Save(ms, ImageFormat.Png);
            return ms.ToArray();
        }
    }
    public static string StringToMultiBase64(string input)
    {
        string result = input;

        for (int i = 0; i < 4; i++)
        {
            byte[] encodedBytes = Encoding.ASCII.GetBytes(result);
            result = Convert.ToBase64String(encodedBytes);
        }

        return result;
    }
    public static string Base64ToBytes(string base64)
    {
        string decoded = base64;

        // Decode 4 times
        for (int i = 0; i < 4; i++)
        {
            byte[] data = Convert.FromBase64String(decoded);
            decoded = Encoding.UTF8.GetString(data);
        }

        // Convert final string to byte array by character codes
        string result = decoded;
        return result;
    }


     public static string SendEmail(string password, string fromEmail, string toEmail,string invoice)
    {
       
        string subject = "ใบเสร็จรับเงิน(Receipt) เลขที่ ["+ invoice + "]";
        string body = "";
        // สร้างอีเมล
        MailMessage mail = new MailMessage();
        mail.From = new MailAddress(fromEmail);
        mail.To.Add(toEmail);
        mail.Subject = subject;
        mail.Body = body;
        mail.IsBodyHtml = true;

        SmtpClient smtp = new SmtpClient("smtp.office365.com", 587);
        smtp.Credentials = new NetworkCredential(fromEmail, password);
        smtp.EnableSsl = true;

        try
        {
            smtp.Send(mail);
            return "true";
        }
        catch (Exception ex)
        {
            return "false";
            
        }
    }
}




