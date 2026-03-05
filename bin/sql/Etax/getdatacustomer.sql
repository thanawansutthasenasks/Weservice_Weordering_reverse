SELECT 
[t_customer_tax_log].[scinvoice]
,[t_customer_tax_log].[tax_reqid]
,[t_customer_tax].[company_name]
,[t_customer_tax].branch_name
,[t_customer_tax].tax_rowid
,[t_customer_tax].branch_id as buyer_schemeid
,[t_customer_tax].[branch_id]
,[t_customer_tax_log].[customer_id]
,[t_customer_tax].company_id
,[t_customer_tax].[address]
,[t_customer_tax].subdistrict
,[t_customer_tax].district
,[t_customer_tax].province
,[t_customer_tax].zipcode
,[t_customer_tax_log].[outletcode]
,trim(RIGHT([t_customer_tax].[address], 6)) as Postcode 
,isnull([void_caseid],'') as remark 
,isnull([t_customer_tax].email,'') as mail 
FROM [dbo].[t_customer_tax_log] inner join 
[dbo].[t_customer_tax] 
on [t_customer_tax_log].[customer_id] = [t_customer_tax].tax_rowid 
where [status] = 1 
AND [t_customer_tax_log].[scinvoice] in ('{documentno}') 
or [t_customer_tax_log].[tax_reqid] in ('{documentno}')   
order by [t_customer_tax_log].[tax_reqid] desc