Declare @fcode varchar(50)
select @fcode=fcode from   T_ServiceCustomerDetail_online where pdadesp='{ref}'
delete from   T_ServiceCustomerDetail_online where pdadesp='{ref}'

SELECT isnull(sum([SDQTY]),0) as qty ,@fcode as fcode   FROM [T_ServiceCustomerDetail_online] where Tablecode ='{Tablecode}' and fcode_set = '' and [guid_list] = '{guid}'