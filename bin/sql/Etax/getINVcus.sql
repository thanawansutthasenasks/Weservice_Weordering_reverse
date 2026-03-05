SELECT top(1) 
[t_customer_tax_log].tax_reqid 
FROM [dbo].[t_customer_tax_log]  
where [status]=0 
and [t_customer_tax_log].[scinvoice] in ('{documentno}') 
order by [t_customer_tax_log].[tax_reqid] desc