SELECT 
       case when [SDstatus] = 0 and [KDstatus] = 0  then 'Preparing'  
	  when [SDstatus] = 0 and [KDstatus] = 2  then 'Finished'
		  when [SDstatus] = 1 and [KDstatus] = 0 then 'Canceled'  
		   when [SDstatus] = 1 and [KDstatus] = 2 then 'Canceled'  
		   when [SDstatus] = 2 and [KDstatus] = 0  then 'Finished'
		      when [SDstatus] = 2 and [KDstatus] = 2  then 'Finished'
	  else 'Finished' end  as Orderstatus
      ,CASE 
        WHEN '{language}'='EN' THEN FnameEn 
        ELSE FnameTh 
				END as product_name
      ,[SDQTY]
      ,[SDPrice]    
	   ,concat(DATENAME(HH,SDFinnichTime) ,':',FORMAT(DATENAME(MINUTE,SDFinnichTime)%60,'00')) as SDFinnichTime
	   ,*
  FROM [T_kdsdetail]
  where  Tablecode ='{Tablecode}'
 order by [T_kdsdetail].SDFinnichTime desc