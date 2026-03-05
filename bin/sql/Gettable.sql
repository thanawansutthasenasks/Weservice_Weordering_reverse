 Declare @CustomerID varchar(500)
 ,@customer_ref varchar(500)
 ,@countCustomerID int
 DECLARE @tblparam table(temp_CustomerID NVARCHAR(50))
 set @countCustomerID = 0
 select @CustomerID = isnull(CustomerID,''),@customer_ref = isnull(customer_ref,'') from T_ServiceCustomer where SCstatus	='0' and Tablecode= ( SELECT  [TableCode]  FROM [T_Outlet_Table] where  reqid='{reqid}')
  insert into @tblparam SELECT value AS temp_CustomerID FROM STRING_SPLIT(@customer_ref, '|')
  if '{CustomerID}' <> ''
  begin
   if @CustomerID = '' and @customer_ref =''
 begin
  update T_ServiceCustomer set CustomerID = '{CustomerID}',customer_ref='{CustomerID}' where SCstatus	='0' and Tablecode= ( SELECT  [TableCode]  FROM [T_Outlet_Table] where  reqid='{reqid}')
 end
 else if @CustomerID <> '' and @customer_ref ='' and @CustomerID = '{CustomerID}'
 begin
  update T_ServiceCustomer set CustomerID = '{CustomerID}',customer_ref='{CustomerID}' where SCstatus	='0' and Tablecode= ( SELECT  [TableCode]  FROM [T_Outlet_Table] where  reqid='{reqid}')
 end
 else if @CustomerID <> '' and @customer_ref <>'' and @CustomerID <> '{CustomerID}'
 begin
   select @countCustomerID = count(temp_CustomerID) from @tblparam where temp_CustomerID = '{CustomerID}'
   if @countCustomerID = 0
	   begin
		update T_ServiceCustomer set customer_ref= concat(@customer_ref,'|','{CustomerID}') where SCstatus	='0' and Tablecode= ( SELECT  [TableCode]  FROM [T_Outlet_Table] where  reqid='{reqid}')
	   end
 end

   end

Declare @Tablestatus varchar(1)
SELECT  [T_Outlet].[OutletCode]
      ,[T_Outlet_Table].[TableCode]
	        ,format([TablestartTime],'HH:mm:ss') as startTime
      ,format(DATEADD(MI,[T_Outlet_Table].[table_timeout],[TablestartTime]),'HH:mm:ss') as Endtime
	   ,DATEDIFF(Mi,GETDATE(),DATEADD(MI,[T_Outlet_Table].[table_timeout],[TablestartTime]))  as [time]
      ,[Tablestatus]
      ,[table_tag]
	  ,reqid
	  ,[ttable_option].[name]
	    ,isnull([max_order_qty],100) as Maxorder
      ,isnull([max_order_row],100) as Maxroworder
	  ,concat('User_',newid()) as [guid]
	  ,format([bill_charge] - [bill_round],'00.00') as AmountNet
  FROM [T_Outlet_Table] inner join [dbo].[ttable_option]
  on [table_tag] = [ttable_option].tag
  inner join T_Outlet   
  on [T_Outlet_Table].[OutletCode] = [T_Outlet].[OutletCode]
  inner join T_ServiceCustomer on [T_Outlet_Table].[OutletCode] = T_ServiceCustomer.outletcode and [T_Outlet_Table].TableCode = T_ServiceCustomer.Tablecode
  where  reqid='{reqid}'and T_ServiceCustomer.SCstatus='0'
  select @Tablestatus = Tablestatus from T_Outlet_Table  where  reqid='{reqid}'
 



 