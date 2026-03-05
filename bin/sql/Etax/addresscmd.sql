SELECT  
[province] 
FROM [dbo].[taddress] 
where zipcode = '{zipcode}' 
and [province] like 'กรุง%' group by [province]