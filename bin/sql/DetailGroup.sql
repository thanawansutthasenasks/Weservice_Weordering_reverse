Declare 
@maxgroup as int
,@groupconfig as varchar(max)
,@obj_list as varchar(max)
set @maxgroup = (select max(set_group)    FROM            T_Outlet_Food
WHERE        (fcode ='{fcode}')  or (fcode_set = '{fcode}')
)

set @obj_list = (SELECT        
 vfcode
, Fcode
,CASE 
        WHEN '{language}'='EN' THEN FnameEn 
        ELSE FnameTh 
				END as product_name

--, FnameTh
--, FnameEn
, lang_myanmar
,format(FpriceSell,'00.00') as FpriceSell
, set_group
FROM            T_Outlet_Food
WHERE     (fcode ='{fcode}')  or (fcode_set = '{fcode}')
ORDER BY set_group
for json path )



set @groupconfig = (SELECT
concat('G',ROW_NUMBER() OVER (ORDER BY set_group ASC)) AS id
,set_group  asset_group
, set_min as set_min
, set_max as set_max
, set_allow_duplicate as set_allow_duplicate
FROM            T_Outlet_Food
WHERE        (fcode ='{fcode}')  or (fcode_set = '{fcode}')
group by 
set_group
, set_min
, set_max
, set_allow_duplicate
ORDER BY set_group
for json path )

select @maxgroup as maxgroup ,@obj_list as obj_list ,@groupconfig as groupconfig

