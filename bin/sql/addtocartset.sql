Declare 
@Pdadesp varchar(500)
,@VFcode varchar(50)
,@paramVFcode varchar(max)
,@paramqty varchar(max)
,@menutype varchar(1)
, @cutdepart int
 ,@nump int = 1

DECLARE @tblparam table(id int,vfcode NVARCHAR(50),qty NVARCHAR(50))
set @paramVFcode = '{paramVFcode}'
set @Pdadesp='{thisid}'

insert into @tblparam   SELECT 
   ROW_NUMBER() OVER (ORDER BY value ASC) as id,
   PARSENAME(REPLACE(value, '|', '.'), 2) AS GUID,   -- First part (GUID)
    PARSENAME(REPLACE(value, '|', '.'), 1) AS Number 
	FROM STRING_SPLIT(@paramVFcode, ',')

set @cutdepart = (select count(id) from @tblparam)-1
WHILE (@cutdepart >=0)
	BEGIN
	insert into T_ServiceCustomerDetail_online (OutletCode,Tablecode,vfcode,Fcode,FnameTh,SDQTY,SDPrice,Pdadesp,fcode_set,[guid])  select '{OutletCode}' as OutletCode,'{Tablecode}' as Tablecode,vfcode,Fcode,FnameTh,(select qty from @tblparam where id =@nump),FPriceSell,@Pdadesp,fcode_set,'{guid}' as [guid]  from T_Outlet_Food where Vfcode in(select vfcode from @tblparam where id =@nump)
	set @nump = @nump + 1
	SET @cutdepart = @cutdepart-1
	END
select @VFcode = VFcode from T_Outlet_Food where vfcode in (select vfcode from  @tblparam) and fcode_set =''
   select @Pdadesp as Fcode
   ,CASE 
        WHEN '{language}'='EN' THEN FnameEn 
        ELSE FnameTh 
				END as product_name
  ,FpriceSell
   ,menu_type
   ,Fcode as FFcode 
   from T_Outlet_Food  where vfcode=@VFcode