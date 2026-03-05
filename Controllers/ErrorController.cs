using System;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using blankproject.Models;


namespace Weservice.Controllers
{
    public class ErrorController : Controller
    {

        public ActionResult Index()
        {
            return View();
        }
        public ActionResult Tablelock()
        {
            return View();
        }
    }  
}