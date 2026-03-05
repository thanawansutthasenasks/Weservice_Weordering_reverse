SELECT  
CAST(T_ServiceCustomerDetail{Isdb}.SDQTY AS nvarchar(20)) as l,
CASE WHEN T_ServiceCustomerDetail{Isdb}.SDTakeout = '1' THEN ' (Box)' ELSE '' END+
CASE WHEN T_ServiceCustomerDetail{Isdb}.SDStatus = '1' THEN  '(ยกเลิก)' ELSE '' END+
 + ' ' + 
CASE WHEN '{print_lang}' = 'en' THEN  T_ServiceCustomerDetail{Isdb}.FnameEn    ELSE  T_ServiceCustomerDetail{Isdb}.FnameTh END+' '+
T_ServiceCustomerDetail{Isdb}.promotion_name+
CASE WHEN T_ServiceCustomerDetail{Isdb}.promotion_refcode IS NULL or  T_ServiceCustomerDetail{Isdb}.promotion_refcode=''  THEN ' ' ELSE ' ref : ' END
 +isnull(T_ServiceCustomerDetail{Isdb}.promotion_refcode,'') AS c,
 format(T_ServiceCustomerDetail{Isdb}.SDQTY * T_ServiceCustomerDetail{Isdb}.SDPrice*T_ServiceCustomerDetail{Isdb}.active_status, '#,##0.00') 



AS r,
'' as c2

FROM            T_ServiceCustomerDetail{Isdb} INNER JOIN
                         T_Outlet_Food ON T_ServiceCustomerDetail{Isdb}.vfcode = T_Outlet_Food.vfcode


WHERE        T_ServiceCustomerDetail{Isdb}.invoice = '{invoice}'
AND T_Outlet_Food.show_invoice='1' order by T_ServiceCustomerDetail{Isdb}.active_status desc,T_ServiceCustomerDetail{Isdb}.fseq







