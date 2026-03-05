Declare @scprogramdate date
,@Tablecode as varchar(10)
SELECT  @scprogramdate=[SCProgramdate],@Tablecode = Tablecode FROM T_System inner join [T_Outlet_Table] 
on [T_Outlet_Table].[OutletCode] = [T_System].[OutletCode]
where T_Outlet_Table.outletcode='{outletcode}'and Tablecode ='{Tablecode}'

;
--set @Tablecode = '{Tablecode}'


UPDATE       T_ServiceCustomer
SET          

outletcode='{outletcode}',
scprogramdate=@scprogramdate,
SCTotalPrice = t.SCTotalPrice,
price_for_serv = t.price_for_serv,
price_for_disc = t.price_for_disc

FROM     (

SELECT      Tablecode,
SUM(active_status*SDQTY * SDPrice) AS SCTotalPrice,
SUM(CASE WHEN fprop LIKE '%D%' THEN active_status*SDQTY * SDPrice ELSE 0 END) AS price_for_disc, 
SUM(CASE WHEN fprop LIKE '%S%' and sdtakeout='0'  THEN active_status*SDQTY * SDPrice ELSE 0 END) AS price_for_serv
FROM            T_ServiceCustomerDetailT
where tablecode=@Tablecode
GROUP BY Tablecode) AS t INNER JOIN
T_ServiceCustomer ON t.Tablecode = T_ServiceCustomer.Tablecode
WHERE  T_ServiceCustomer.tablecode=@Tablecode  and T_ServiceCustomer.job_status = '0'




UPDATE       T_ServiceCustomer
SET    
pdisc = t2.pdisc,
bdisc = t2.bdisc,
SCPdisc=t2.pdisc,
SCBdisc=t2.bdisc

FROM            (SELECT     
tablecode,
SUM(pdisc) AS pdisc,
SUM(bdisc) AS bdisc
FROM     tdiscount_log where tablecode=@Tablecode and   discount_type <> 'voucher'
GROUP BY tablecode) AS t2 INNER JOIN
T_ServiceCustomer ON t2.tablecode = T_ServiceCustomer.Tablecode
where T_ServiceCustomer.tablecode=@Tablecode 





UPDATE       T_ServiceCustomer
SET   
SCBVat = T_ServiceCustomer.SCTotalCharge * 7 / 107,
SCPchargebaht = ROUND(SCPcharge * price_for_serv / 100, 0), 
SCPdiscbaht = ROUND(SCPdisc * price_for_disc / 100, 0),
SCTotalServiceCharge = SCPchargebaht + SCBcharge, 
SCTotalDiscount = isnull(SCPdiscbaht,0) + isnull(SCBdisc,0)+isnull(sum_voucher_disc,0)
FROM            T_ServiceCustomer 
WHERE   tablecode =@Tablecode and job_status='0'
select
*
,@Tablecode as tablecode
,SCPcharge as pserv
,SCPdisc as pdisc
,SCPVat as pvat 
,price_for_serv as fprice_for_serv
,price_for_disc as  fprice_for_discb
,price_for_vat as  fprice_for_vat
,SCTotalPrice as fsum_price  
,SCBcharge as bserv
,bdisc as bdisc
,(select Sum(SDQTY) from T_ServiceCustomerDetailT where tablecode=@Tablecode and SDstatus='0' ) as fsum_qty
,SCTotalPrice+SCTotalServiceCharge-SCTotalDiscount as cal_checkbill from T_ServiceCustomer where tablecode=@Tablecode and job_status='0' and SCstatus='0'


--select *,SCTotalPrice+SCTotalServiceCharge-SCTotalDiscount as cal_checkbill from T_ServiceCustomer where tablecode=@Tablecode and job_status='0'






