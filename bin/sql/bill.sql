Declare 
@TableReserve varchar(1)
,@Tablestatus varchar(1)
,@obj_listHeader as varchar(max)
,@obj_listDetail as varchar(max)
,@obj_listDiscount as varchar(max)
,@cartCount as int
,@Tablecode as varchar(10)
select @TableReserve=[TableReserve],@Tablecode = Tablecode,@Tablestatus = Tablestatus  FROM [T_Outlet_Table] where [Tablecode] ='{Tablecode}'
if @TableReserve = '0' or @Tablestatus <>'0'
BEGIN
set @obj_listDetail = (select distinct *,isnull((select distinct 
           case when [T_kdsdetail].[SDstatus] = 0 and [T_kdsdetail].[KDstatus] = 0  then 'Preorder'  
	            when [T_kdsdetail].[SDstatus] = 0 and [T_kdsdetail].[KDstatus] = 2  then 'Preparing'
		        when [T_kdsdetail].[SDstatus] = 1 and [T_kdsdetail].[KDstatus] = 0 then 'Canceled'  
		        when [T_kdsdetail].[SDstatus] = 1 and [T_kdsdetail].[KDstatus] = 2 then 'Canceled'  
		        when [T_kdsdetail].[SDstatus] = 2 and [T_kdsdetail].[KDstatus] = 2  then 'Finished'
				when [T_kdsdetail].[SDstatus] = 2 and [T_kdsdetail].[KDstatus] = 0  then 'Finished'
	            else 'Finished' end  as Orderstatus from [T_kdsdetail] where  [T_kdsdetail].vfcode = t.vfcode and [T_kdsdetail].food_guid = t.food_guid and [T_kdsdetail].Tablecode = t.Tablecode ),'Finished')as Orderstatus from (SELECT 
      
      [T_ServiceCustomerDetailT].outletcode
      ,[T_ServiceCustomerDetailT].[Tablecode]
      ,[T_Outlet_Food].[vfcode]
      ,[T_Outlet_Food].[Fcode]
	  ,[T_ServiceCustomerDetailT].SDstartTime
      ,CASE 
        WHEN '{language}'='EN' THEN [T_Outlet_Food].FnameEn 
        ELSE [T_Outlet_Food].FnameTh 
				END as product_name
      ,[T_ServiceCustomerDetailT].[SDQTY]
      ,format([T_ServiceCustomerDetailT].[SDPrice]* [T_ServiceCustomerDetailT].[SDQTY],'00.00') as [SDPrice]
	  ,[T_ServiceCustomerDetailT].food_guid
  FROM [T_ServiceCustomerDetailT] 
    inner join [dbo].[T_Outlet_Food] on [T_Outlet_Food].vFcode = [T_ServiceCustomerDetailt].vFcode
  where [T_ServiceCustomerDetailT].Tablecode =@Tablecode 
  and [T_ServiceCustomerDetailT].SDstatus='0'
  and T_Outlet_Food.show_orderbill='1'
  {replace_CMD_Here} ) as t
order by t.SDstartTime desc    for json path)

SELECT 
      @cartCount = count([T_ServiceCustomerDetailT].outletcode)
   
  FROM [T_ServiceCustomerDetailT]
    inner join [dbo].[T_Outlet_Food] on [T_Outlet_Food].vFcode = [T_ServiceCustomerDetailt].vFcode
  where Tablecode =@Tablecode  and SDstatus ='0'


set @obj_listHeader = (SELECT 
		Tablecode
        ,SCPcharge as pserv
		,SCPdisc as pdisc
		,SCPVat as pvat 
       ,format([SCTotalPrice],'00.00') as [SCTotalPrice]
	  ,format(SCTotalServiceCharge,'00.00') as SCTotalServiceCharge
	  ,format([SCTotalCharge],'00.00') as total
	  ,format(SCTotalDiscount,'00.00') as SCTotalDiscount
	  , format(getdate(),'ddMMyyyyHHmmss') as [timeStamp]
	  , format(SCPdiscbaht,'00.00') as SCPdiscbaht
	  ,CASE 
    WHEN [bill_round] < 0 THEN format( ([bill_charge]-([bill_round]*(-1)))-SCBVat,'00.00')
    ELSE format( ([bill_charge]-[bill_round])-SCBVat,'00.00')
END 
	   as beforevat
	   ,format(SCTotalDiscount - SCPdiscbaht,'00.00') as SCBdisc
	     ,format(SCBVat,'00.00') as SCBVat
	   ,format([bill_round],'00.00') as [bill_round]
	   ,CASE 
    WHEN [bill_round] < 0 THEN format([bill_charge] - ([bill_round] * -1),'00.00')
    ELSE format([bill_charge] - [bill_round],'00.00')
END AS AmountNet
  FROM [T_ServiceCustomer]
   where Tablecode =@Tablecode and Scstatus ='0'for json path )

   set @obj_listDiscount = (SELECT concat(disc_name,' (',disc_code,')') as disc_name FROM [tdiscount_log] where tablecode ='{Tablecode}' for json path)


   select 'true' as status ,@obj_listHeader as H,@cartCount as qty ,@obj_listDetail as D,@obj_listDiscount as discount
  END
  else
  BEGIN
  select 'false' as status ,'' as H,@cartCount as qty ,'' as D
   END