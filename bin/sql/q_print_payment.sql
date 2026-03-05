
SELECT      SPName AS l, '' AS c,   format(SPAmount, '#,##0.00')  AS r,'' c2,'{print_lang}' as lang
FROM            T_ServiceCustomerPay{Isdb} where scinvoice='{invoice}'
