SELECT        'https://sukishi.bifrost.asia/full-tax-invoice/request?abbno=' + SCInvoice + '&amount=' +  REPLACE( CONVERT(DECIMAL(10,2),bill_charge) ,'.','') + '&abbdate='+ format(SCProgramdate,'ddMMyyyy') +'&taxid='+ concat(T_Outlet.outlet_taxid,T_Outlet.outlet_seq) AS qrcode
FROM            T_ServiceCustomer{Isdb} inner join T_Outlet on T_ServiceCustomer{Isdb}.outletcode = T_Outlet.Outletcode

where scinvoice='{select_invoice}'