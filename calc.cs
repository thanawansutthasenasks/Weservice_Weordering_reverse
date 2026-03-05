using System;
using System.Collections.Generic;
using System.Data;
using System.Diagnostics;
using System.EnterpriseServices.Internal;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Reflection;
using System.Runtime.CompilerServices;
using System.Security;
using System.Text;
using System.Threading.Tasks;
using Microsoft.VisualBasic;



public class calc
{
    public double nround = 0.5;
    public double TotalQty;
    public double sum_price, price_for_service, price_for_discp, price_for_vat;
    public double cal_serv, tservbb, cal_disc, tdiscbb, Tserviceall, Tdisccountall, TotalChargeAll, TpriceExcludevat, sum_vat, total_charge, bill_charge, bill_round, Ttakeout, TDrink;
    public double pserv, pvat, pdisc, bserv, bdisc, sum_qty, sum_service, sum_discount, before_vat, disc_voucher, vat_voucher, sum_voucher;
    //public double ;
    public void ResetCalc()
    {
        disc_voucher = 0;

        TotalQty = 0;
        sum_price = 0;
        price_for_service = 0;
        price_for_discp = 0;
        price_for_vat = 0;



        sum_service = 0;
        sum_discount = 0;


        cal_serv = 0;
        sum_vat = 0;
        cal_disc = 0;

        tservbb = 0;
        tdiscbb = 0;
        TotalChargeAll = 0;

        total_charge = 0;
        Ttakeout = 0;
        TDrink = 0;


        pserv = 0;
        pvat = 0;
        pdisc = 0;
        bserv = 0;
        bdisc = 0;

        before_vat = 0;
    }
    public void Calcculation(int iSelect)
    {
        cal_serv = 0;
        tservbb = 0;
        cal_disc = 0;
        tdiscbb = 0;
        total_charge = 0;
        //sum_vat = 0;

    }
    public void pos_calulation(int formula_id)
    {
       
        calc calc = new calc();
        calc.POS_CAL(0, formula_id);
       
    }
    // 1 Subtotal 
    // 2 Service Charge  = (PriceIsServ*Pserv)/100
    // 3 Other ChargeB    = Bserv 
    // 4 Total           = 1+2+3
    // 5 disc            = Subtotal*Pdisc 
    // 6 other Disc      = Bdisc 
    // 7 Totalcharge     = 4-(Tdisc+Tother Disc )
    // 8 Tvat            = 6*7/107
    public  string POS_CAL(int can_disc_amount, int formula_id)
    {
      
        cal_serv = (price_for_service * pserv) / 100;
        if (formula_id == 1 | formula_id == 2)
        {
            cal_serv = Math.Round(cal_serv, 2);

        }
        else
        {
            cal_serv = manu_round(cal_serv);
        }
        //// step2
        tservbb = Math.Round(bserv, 2);
        tdiscbb = Math.Round(bdisc, 2);

        //// step3
        ////ค่าอาหาร+ค่า service charge ทั้งหมด จำนวนเปอร์เซ็นต์คิดเป็นบาท+จำนวนเงินที่คิดเป็นบาท
        TotalChargeAll = sum_price + cal_serv + tservbb;
        if (price_for_discp > 0)
        {
            cal_disc = (((price_for_discp - can_disc_amount * tdiscbb) * pdisc) / 100);
            if (formula_id == 1 | formula_id == 2)
            {
                cal_disc = Math.Round(cal_disc, 2);
            }
            else
            {
                cal_disc = manu_round(cal_disc);
            }
            if (cal_disc < 0)
            {
                cal_disc = 0;

            }

        }
        else
        {
            cal_disc = 0;
        }
        sum_service = cal_serv + bserv;
        sum_discount = cal_disc + bdisc;
        //// ลดเป็นบาท 
        total_charge = TotalChargeAll - (cal_disc + tdiscbb);
        if (formula_id == 1 | formula_id == 2)
        {
            total_charge = Math.Round(total_charge, 2);
        }
        else
        {
            total_charge = manu_round(total_charge);
        }
        if (total_charge < 0)
        {
            bdisc = total_charge + bdisc;
            tdiscbb = bdisc;
            tdiscbb = manu_round(tdiscbb);
            total_charge = 0;
        }
        switch (formula_id)
        {
            case 2:
                before_vat = total_charge;
                sum_vat = Math.Round((total_charge * pvat) / 100, 2);
                //sum_vat = sum_vat, 2);
                total_charge = before_vat + sum_vat;

                bill_charge = total_charge;
                total_charge = Math.Floor(total_charge);
                bill_round = Math.Round((bill_charge - total_charge), 2);
                break;
            case 1:
                before_vat = total_charge;
                sum_vat = Math.Round((total_charge * pvat) / 100, 2);
                //sum_vat = Math.Round(sum_vat, 2);
                total_charge = before_vat + sum_vat;

                bill_charge = total_charge;
                total_charge = Math.Floor(total_charge);
                bill_round = Math.Round((bill_charge - total_charge) * -1, 2);
                break;
            default:
                sum_vat = Math.Round((total_charge * pvat) / 107, 2);
                before_vat = total_charge - sum_vat;

                total_charge = manu_round(total_charge);
                bill_charge = total_charge;
                bill_round = 0;
                break;
        }
       // dr_app.Item("vat_voucher") = "0";
        //dr_app.Item("voucher_before_vat") = "0";
       // dr_app.Item("total_charge_before_voucher") = CStr(total_charge);



        //dr_app.Item("sum_voucher_disc") = "0";
        
        var sum_voucher_disc = 0.00;
        var voucher_before_vat = 0.00;
        disc_voucher = 0;
        vat_voucher = 0;
        if (sum_voucher != 0) {
            disc_voucher = sum_voucher;
            //sum_voucher = disc_voucher;
            if (disc_voucher > bill_charge)
            {
                disc_voucher = bill_charge;
                total_charge = 0;
                bill_charge = 0;
                sum_voucher_disc = disc_voucher;
            }
            else {
                total_charge = bill_charge - disc_voucher;
                sum_voucher_disc = disc_voucher;

            }
            vat_voucher = Math.Round(disc_voucher * 7 / 107, 2);
            voucher_before_vat = disc_voucher - vat_voucher;
            switch (formula_id)
            {
                case 2:
                    sum_vat = ((total_charge) * pvat) / 107;
                    sum_vat = Math.Round(sum_vat, 2);

                    before_vat = total_charge - sum_vat;

                    bill_charge = total_charge;
                    total_charge = Math.Floor(total_charge);

                    break;
                case 1:
                    sum_vat = ((total_charge) * pvat) / 107;
                    sum_vat = Math.Round(sum_vat, 2);

                    before_vat = total_charge - sum_vat;

                    bill_charge = total_charge;
                    total_charge = Math.Floor(total_charge);
                    break;
                default:
                    sum_vat = ((total_charge) * pvat) / 107;
                    sum_vat = Math.Round(sum_vat, 2);

                    before_vat = total_charge - sum_vat;

                    total_charge = manu_round(total_charge);
                    bill_charge = total_charge;

                    break;
            }
        }
          
       
        sum_discount = cal_disc + bdisc + disc_voucher;
       
        var cmd = " update [T_ServiceCustomer] set [sum_voucher_disc]="+ sum_voucher_disc +",[sum_voucher]="+ sum_voucher +",[vat_voucher]="+ vat_voucher +",[voucher_before_vat]="+ voucher_before_vat +",SCPdisc=" + pdisc + ",[SCPdiscbaht]=" + cal_disc +"  ,[SCTotalDiscount]=" + sum_discount + ",[SCBVat]=" + sum_vat + ",[SCTotalCharge]=" + total_charge + ",[SCTotalAll]=0,[bill_charge]=" + bill_charge + ",[bill_round]= " + bill_round + " where tablecode='{tablecode}' and job_status='0' and SCstatus='0'";
        return cmd;
    }

    public double manu_round(double Vin)
    {
        if (Math.Round((Vin - Conversion.Int(Vin)), 2) >= 0.5)
            return Conversion.Int(Vin + 1);
        return Conversion.Int(Vin);
    }
}



