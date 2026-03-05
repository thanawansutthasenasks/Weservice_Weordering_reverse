Declare 
@Pdadesp varchar(500)
,@Fcode varchar(50)
,@menutype varchar(1)
,@TableReserve varchar(1)
,@Tablestatus varchar(1)
select @Pdadesp=NEWID(),@Fcode = Fcode,@menutype = menu_type from T_Outlet_Food where vfcode='{vfcode}' 
select @TableReserve=[TableReserve],@Tablestatus=Tablestatus  FROM [T_Outlet_Table] where Tablecode = '{Tablecode}'
IF @menutype  =  '1'
    BEGIN
	insert into T_ServiceCustomerDetail_online (OutletCode,SDstartTime,Tablecode,vfcode,Fcode,FnameTh,SDQTY,SDPrice,Pdadesp,fcode_set,[guid_list])  select '{OutletCode}' as OutletCode,GETdate(),'{Tablecode}' as Tablecode,vfcode,Fcode,FnameTh,1,FPriceSell,@Pdadesp,fcode_set,'{guid}' as [guid] from T_Outlet_Food where Vfcode='{vfcode}' 
select @Pdadesp as Fcode
,CASE 
        WHEN '{language}'='EN' THEN FnameEn 
        ELSE FnameTh 
				END as product_name
--,FnameTh
,format(FpriceSell,'00.00') as FpriceSell
,menu_type
,Fcode as FFcode 
,@TableReserve as TableReserve
,@Tablestatus as Tablestatus
from T_Outlet_Food  where vfcode='{vfcode}'
END
IF @menutype  =  '2'
    BEGIN
	--select Fcode,FnameTh,FpriceSell,menu_type from T_Outlet_Food  where Fcode_set=@Fcode
	insert into T_ServiceCustomerDetail_online (OutletCode,SDstartTime,Tablecode,vfcode,Fcode,FnameTh,SDQTY,SDPrice,Pdadesp,fcode_set,[guid_list])  select '{OutletCode}' as OutletCode,GETdate(),'{Tablecode}' as Tablecode,vfcode,Fcode,FnameTh,1,FPriceSell,@Pdadesp,fcode_set,'{guid}' as [guid]  from T_Outlet_Food where Vfcode='{vfcode}' 
	insert into T_ServiceCustomerDetail_online (OutletCode,SDstartTime,Tablecode,vfcode,Fcode,FnameTh,SDQTY,SDPrice,Pdadesp,fcode_set,[guid_list])  select '{OutletCode}' as OutletCode,GETdate(),'{Tablecode}' as Tablecode,vfcode,Fcode,FnameTh,1,FPriceSell,@Pdadesp,fcode_set,'{guid}' as [guid]  from T_Outlet_Food where Fcode_set=@Fcode 
   select @Pdadesp as Fcode
   ,CASE 
        WHEN '{language}'='EN' THEN FnameEn 
        ELSE FnameTh 
				END as product_name
   --,FnameTh
,format(FpriceSell,'00.00') as FpriceSell
   ,menu_type
   ,Fcode as FFcode 
   ,@Tablestatus as Tablestatus
   ,@TableReserve as TableReserve
   from T_Outlet_Food  where vfcode='{vfcode}'
   
END
IF @menutype  =  '3'
    BEGIN
	--insert into T_ServiceCustomerDetail_online (OutletCode,Tablecode,vfcode,Fcode,FnameTh,SDQTY,SDPrice,Pdadesp,fcode_set)  select '{OutletCode}' as OutletCode,'{Tablecode}' as Tablecode,vfcode,Fcode,FnameTh,1,FPriceSell,@Pdadesp,fcode_set from T_Outlet_Food where Vfcode='{vfcode}' 
select 
@Pdadesp as Fcode
,CASE 
        WHEN '{language}'='EN' THEN FnameEn 
        ELSE FnameTh 
				END as product_name
--,FnameTh
,format(FpriceSell,'00.00') as FpriceSell
,menu_type
,Fcode as FFcode 
,@TableReserve as TableReserve
,@Tablestatus as Tablestatus
from T_Outlet_Food  where vfcode='{vfcode}'
END

