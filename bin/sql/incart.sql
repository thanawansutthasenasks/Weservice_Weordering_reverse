SELECT        T_ServiceCustomerDetail_online.SDQTY as product_qty,T_ServiceCustomerDetail_online.Pdadesp,   CASE 
        WHEN '{language}'='EN' THEN T_Outlet_Food.FnameEn 
        ELSE T_Outlet_Food.FnameTh 
				END as product_name,T_Outlet_Food.fcode
FROM            T_ServiceCustomerDetail_online INNER JOIN
                         T_Outlet_Food ON T_ServiceCustomerDetail_online.vFcode = T_Outlet_Food.vFcode  where T_ServiceCustomerDetail_online.tablecode='{tablecode}' and  T_ServiceCustomerDetail_online.fcode_set = '' and [guid_list] = '{guid}'
						 order by T_ServiceCustomerDetail_online.SDstartTime desc