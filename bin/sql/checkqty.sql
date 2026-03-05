Declare @countfcode int
,@QTY int
,@QTYFcode int
,@sref varchar(500)
,@Maxorder int


set @Maxorder = {Maxorder}
SELECT 
      @countfcode = count(Fcode)
      ,@QTY = sum(SDQTY)
	  ,@sref = [Pdadesp]
  FROM [T_ServiceCustomerDetail_online]
  where [Tablecode]='{Tablecode}' and Fcode ='{Fcode}'and [guid_list] = '{guid}' 
  group by [Pdadesp]
  if @countfcode > 0 
   begin
        if @Maxorder <> @QTY
		begin
			update [T_ServiceCustomerDetail_online] set [SDQTY] = @QTY+1 where Pdadesp=@sref
		end
		--else
		--begin
		--	update [T_ServiceCustomerDetail_online] set [SDQTY] = @QTY+1 where Pdadesp=@sref
		--end
   end
     SELECT @QTY = isnull(sum([SDQTY]),0)  FROM [T_ServiceCustomerDetail_online] where Tablecode ='{Tablecode}' and fcode_set = '' and [guid_list] = '{guid}' 
	   SELECT @QTYFcode = isnull(sum([SDQTY]),0) FROM [T_ServiceCustomerDetail_online] where Tablecode ='{Tablecode}' and fcode_set = '' and [guid_list] = '{guid}' and fcode = '{Fcode}'
   select @sref as Fcode,@QTY as QTY,'{Fcode}' as FFcode,@QTYFcode as QTYFcode