Declare @VFcode varchar(50)
,@menu_type int
,@mode int
SELECT
    @VFcode = vfcode
    
  FROM [T_ServiceCustomerDetail_online]
  where Pdadesp = '{ref}' and fcode_set =''

  select @menu_type=menu_type from T_Outlet_Food where vfcode=@VFcode
  set @mode = {mode}
  if @menu_type > 1
  begin
  if @mode = 1
   begin
     update [T_ServiceCustomerDetail_online] set [SDQTY] ='{totalqty}' where Pdadesp='{ref}'and fcode_set = ''
	 update [T_ServiceCustomerDetail_online] set [SDQTY] = [SDQTY] * ({totalqty}) where Pdadesp='{ref}' and fcode_set <> ''
     SELECT  isnull(sum([SDQTY]),0) as qty,fcode FROM [T_ServiceCustomerDetail_online] where Tablecode ='{Tablecode}' and fcode_set = '' and [guid_list] = '{guid}' group by fcode
    end
	else
  begin
      update [T_ServiceCustomerDetail_online] set [SDQTY] ='{totalqty}' where Pdadesp='{ref}'and fcode_set = ''
	 update [T_ServiceCustomerDetail_online] set [SDQTY] = (select [SDQTY] from  [T_ServiceCustomerDetail_online] where Pdadesp='{ref}'and fcode_set = '') * ({totalqty}) where Pdadesp='{ref}' and fcode_set <> ''
     SELECT  isnull(sum([SDQTY]),0) as qty,fcode FROM [T_ServiceCustomerDetail_online] where Tablecode ='{Tablecode}' and fcode_set = '' and [guid_list] = '{guid}' group by fcode
   end
  end
  else
  begin
  update [T_ServiceCustomerDetail_online] set [SDQTY] ='{totalqty}' where Pdadesp='{ref}'

  SELECT  isnull(sum([SDQTY]),0) as qty,fcode FROM [T_ServiceCustomerDetail_online] where Tablecode ='{Tablecode}' and fcode_set = '' and [guid_list] = '{guid}' group by fcode
  end