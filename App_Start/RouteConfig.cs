using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Web.Routing;

namespace Weservice
{
    public class RouteConfig
    {
        public static void RegisterRoutes(RouteCollection routes)
        {
            routes.IgnoreRoute("{resource}.axd/{*pathInfo}");

            routes.MapRoute(
                name: "Default",
                url: "{controller}/{action}/{id}",
                defaults: new { controller = "Home", action = "Index", id = UrlParameter.Optional }
            );
            routes.MapRoute(
               name: "Action",
               url: "{controller}/{action}/{id}",
               defaults: new { controller = "Action", action = "Index", id = UrlParameter.Optional }
           );
            routes.MapRoute(
             name: "Login",
             url: "{controller}/{action}/{id}",
             defaults: new { controller = "Login", action = "Index", id = UrlParameter.Optional }
         );
            routes.MapRoute(
               name: "Error",
               url: "{controller}/{action}/{id}",
               defaults: new { controller = "Error", action = "Index", id = UrlParameter.Optional }
           );
        }
    }
}
