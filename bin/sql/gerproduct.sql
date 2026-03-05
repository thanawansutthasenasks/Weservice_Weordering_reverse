Declare @member  varchar(500)
  
  select @member=isnull(CustomerID,'') from  T_ServiceCustomer  where SCstatus	='0' and Tablecode= ( SELECT  [TableCode]  FROM [T_Outlet_Table] where  reqid='{reqid}')

if @member = ''
begin



SELECT        
vfcode
, Fcode
, fcode_set
, Fseq
, FDcode
, FTcode
, FSet
,CASE 
        WHEN '{language}'='EN' THEN FnameEn 
        ELSE FnameTh 
				END as product_name

, format(FPriceSell,'00.00') as FPriceSell
,tag_foodtype
,remark
FROM            T_Outlet_Food
WHERE        (tag LIKE N'%{table_tag}%') AND (show_ordering = '1') AND (FstatusDisplay = '1') and FComment like '%,{OutletCode},%' and fcode_set ='' and for_member is null and Startdate <=CONVERT(date,getdate()) and Enddate >=CONVERT(date,getdate()) 
order by Fseq ,FnameOriginal
end
else
begin

SELECT        
vfcode
, Fcode
, fcode_set
, Fseq
, FDcode
, FTcode
, FSet
,CASE 
        WHEN '{language}'='EN' THEN FnameEn 
        ELSE FnameTh 
				END as product_name

, format(FPriceSell,'00.00') as FPriceSell
,tag_foodtype
,remark
FROM            T_Outlet_Food
WHERE        (tag LIKE N'%{table_tag}%') AND (show_ordering = '1') AND (FstatusDisplay = '1') and FComment like '%,{OutletCode},%' and fcode_set =''  and Startdate <=CONVERT(date,getdate()) and Enddate >=CONVERT(date,getdate()) 
order by Fseq ,FnameOriginal

end