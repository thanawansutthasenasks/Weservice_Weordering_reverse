select * from (select 'All' as [tag_FTcode]
,CASE 
        WHEN '{language}'='EN' THEN 'All Menu' 
        ELSE 'เมนูทั้งหมด'
				END as product_type
 ,'0' as[tag_FTseq]
  ,'1' as [displaystatus]
  ,'*' as [tag]
  union all
SELECT  [tag_FTcode]
,CASE 
        WHEN '{language}'='EN' THEN [tag_FTEN] 
        ELSE [tag_FTTH] 
				END as product_type
      ,[tag_FTseq]
      ,[displaystatus]
      ,[tag]
  FROM [T_tag_foodtype]
  where [displaystatus]='1' and  (tag LIKE N'%{table_tag}%')
    ) as t
  order by t.tag_FTseq,t.product_type