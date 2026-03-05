using System.Web;
using System.Web.Optimization;

namespace Weservice
{
    public class BundleConfig
    {
        // For more information on bundling, visit https://go.microsoft.com/fwlink/?LinkId=301862
        public static void RegisterBundles(BundleCollection bundles)
        {
            bundles.Add(new ScriptBundle("~/bundles/jquery").Include(
                        "~/Scripts/jquery-{version}.js"));

            bundles.Add(new ScriptBundle("~/bundles/jqueryval").Include(
                        "~/Scripts/jquery.validate*"));

            // Use the development version of Modernizr to develop with and learn from. Then, when you're
            // ready for production, use the build tool at https://modernizr.com to pick only the tests you need.
            bundles.Add(new ScriptBundle("~/bundles/modernizr").Include(
                        "~/Scripts/modernizr-*"));

            bundles.Add(new Bundle("~/bundles/bootstrap").Include(
                      "~/Scripts/bootstrap.min.js"));

            bundles.Add(new Bundle("~/bundles/html2canvas").Include(
                      "~/js/html2canvas.min.js"));
            bundles.Add(new Bundle("~/bundles/jspdf").Include(
                "~/js/jspdf.umd.min.js"));

            bundles.Add(new Bundle("~/translate").Include(
                     "~/js/validation.js"));

            bundles.Add(new StyleBundle("~/Content/css").Include(
                      "~/Content/bootstrap.min.css"));
            bundles.Add(new StyleBundle("~/Content/pageorder").Include(
                      "~/css/pageorder.css"));//
            bundles.Add(new StyleBundle("~/Content/receipt").Include(
                    "~/css/receipt.css"));//
            bundles.Add(new StyleBundle("~/Content/brand").Include(
                   "~/css/brand.css"));
            bundles.Add(new StyleBundle("~/Content/indexlogin").Include(
                    "~/css/indexlogin.css"));//indexlogin
        }
    }
}
