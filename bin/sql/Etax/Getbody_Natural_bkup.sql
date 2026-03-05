SELECT  
[SCInvoice]
,[line_item_id]
,[line_item_name]
,[line_item_subject]
,[line_item_content]
,sum([line_item_quantity]) as line_item_quantity
,[line_item_unit]
,sum([line_item_unit_price]) as line_item_unit_price
,[line_item_Indicator_pu]
,[line_item_reason_discount_pu]
,[line_item_amount_discount_pu]
,sum([line_item_total_after_discount_pu]) as line_item_total_after_discount_pu
,[line_item_Indicator_pl],[line_item_reason_discount_pl]
,[line_item_amount_discount_pl]
,sum([line_item_total_after_discount_pl]) as line_item_total_after_discount_pl
,sum([line_item_tax_base]) as line_item_tax_base
,[line_item_vat_type]
,[line_item_percent_vat]
,sum([line_item_vat_amount]) as line_item_vat_amount
,sum([line_item_total_in_vat]) as line_item_total_in_vat
,sum([line_item_display_unitprice]) AS line_item_display_unitprice
,sum([line_item_display_amount]) as line_item_display_amount 
FROM [dbo].[smartTAX_Detail_View{ISDB}] 
where scinvoice = '{documentno}' 
group by
[SCInvoice]
,[line_item_id]
,[line_item_name]
,[line_item_subject]
,[line_item_content]
,[line_item_unit]
,[line_item_Indicator_pu]
,[line_item_reason_discount_pu]
,[line_item_amount_discount_pu]
,[line_item_Indicator_pl]
,[line_item_reason_discount_pl]
,[line_item_amount_discount_pl]
,[line_item_vat_type]
,[line_item_percent_vat]  