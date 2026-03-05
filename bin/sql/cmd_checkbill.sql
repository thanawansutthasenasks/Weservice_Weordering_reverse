
Declare @tier nvarchar(20) 
,@invoice nvarchar(50)
,@scprogramdate date
,@OutletCode nvarchar(50)
,@parampayment varchar(max)
,@posid nvarchar(50)
,@SPName nvarchar(20) 
,@SPAmount float
,@SPCardNo nvarchar(50)
,@cashier_id nvarchar(10)
,@fromedc varchar(max)
DECLARE @tblparam table(outletcode NVARCHAR(50),scinvoice NVARCHAR(50),sccode NVARCHAR(50),SCProgramdate date,SPName NVARCHAR(50),SPAmount float,SPCardNo NVARCHAR(16),fromedc NVARCHAR(50))
--set @parampayment = 'CASH|1043||'
set @SPName = '{SPName}'
set @SPAmount = {SPAmount}
set @SPCardNo = '{SPCardNo}'
set @fromedc = '{fromedc}'

select @cashier_id = isnull(cashier_id,'1') from T_Outlet_Table where TableCode = '{tablecode}'
update T_System 
set  SCInvoice=OutletCode+ @cashier_id +   FORMAT(SCProgramdate, 'yyMM') + format(CONVERT(INT, RIGHT(SCInvoice, 6)) + 1, '000000'); 
SELECT        @invoice=SCInvoice,@scprogramdate=[SCProgramdate],@OutletCode = UPPER(OutletCode) FROM            T_System;
select @posid = pos_id from T_Outlet where OutletCode = @OutletCode
insert into @tblparam   SELECT 
   @OutletCode as outletcode,
   @invoice as scinvoice,
   '{sccode}' as sccode,
   @scprogramdate as SCProgramdate,
   @SPName AS SPName,
   @SPAmount  AS SPAmount,
    case when @SPName ='CASH'then '' else @SPCardNo end AS SPCardNo,
    case when @SPName ='CASH'then '' else @fromedc end AS fromedc 

update T_ServiceCustomerDetailT set invoice=@invoice,sccode='{sccode}',SDendTime=getdate() where tablecode='{tablecode}' ;

update T_ServiceCustomerDetailT set sdstatus='2' where tablecode='{tablecode}'  and sdstatus='0';

update T_ServiceCustomerDetailT set sdstatus='1' where tablecode='{tablecode}'  and cancelcase <> '' ;


select @tier   =   tag_filter  from t_outlet_table  where tablecode='{tablecode}'
 

UPDATE     T_ServiceCustomerDetailT
SET    
sale_channel= T_Outlet_Food.sale_channel,
sale_format=T_Outlet_Food.sale_format,
tier=@tier
FROM            T_ServiceCustomerDetailT INNER JOIN
 T_Outlet_Food ON T_ServiceCustomerDetailT.vfcode = T_Outlet_Food.vfcode
 where T_ServiceCustomerDetailT.tablecode='{tablecode}'



update tdiscount_log 
set invoice=@invoice,
scprogramdate=@scprogramdate,
systemdate=getdate()
where tablecode='{tablecode}' ;
insert into T_ServiceCustomerDetail select  * from  T_ServiceCustomerDetailT where tablecode='{tablecode}' ;
insert into T_ServiceCustomerDetail_log  select  * from  T_ServiceCustomerDetailT where tablecode='{tablecode}' ;

delete from  T_ServiceCustomerDetailT where tablecode='{tablecode}' ;
delete from  T_ServiceCustomerDetail_online where tablecode='{tablecode}' ;

update T_ServiceCustomer set 


SCPcharge='{pserv}',
SCPdisc='{pdisc}',
SCBdisc='{bdisc}',
SCPVat='{pvat}',
price_for_serv='{price_for_serv}',
price_for_disc='{price_for_disc}',
price_for_vat='{price_for_vat}',
SCPchargebaht='{cal_serv}',
SCPdiscbaht='{cal_disc}',
SCBcharge='{bserv}',
SCTotalAll=SCTotalPrice,
scstatus='2',
SCEndTime=getdate(),
scinvoice=@invoice,
sctotalcharge='{total_charge}' ,
sctotalcash='{pay_cash}', 
sctotalcard='{pay_card}', 
sctotalreturn=({pay_cash}+{pay_card})-{total_charge},
empcode='{login_id}',
tier=@tier,
pay_vat='{pay_vat}',
scbvat='{pay_vat}',
bill_charge={pay_charge_no_round},
bill_round={pay_round},
credit_charge_percen='{pay_charge_percen}',	
credit_charge_amount='{pay_charge_amount}',
credit_charge_before_vat='{pay_charge_before_vat}',
credit_charge_vat='{pay_charge_vat}',
pay_before_vat='{pay_before_vat}',
pos_id=@posid,
sum_voucher_disc='{disc_voucher}',
price_charge=bill_charge,
price_round = bill_round,
 [vat2] ='0',
 [voucher_round]='0',
 [sum_voucher]='0'
where tablecode='{tablecode}'
and job_status='0' ;


update T_ServiceCustomer set 
job_status='1',
vat_voucher='{vat_voucher}',
voucher_before_vat='{voucher_before_vat}'
where tablecode='{tablecode}'
and job_status='0' ;


update T_Outlet_Table set 
tablestatus='0',
TableSeat='0',
table_timeout='0',
table_tag='',
table_text='',
tag_filter='',
reqid='',
empcode=''

where tablecode='{tablecode}' ;

INSERT INTO T_ServiceCustomerPay ( [OutletCode],[SCInvoice],[SCcode],[SCProgramdate],[SPName],[SPAmount],[SPCardNo],[fromedc]) select [OutletCode],[SCInvoice],[SCcode],[SCProgramdate],concat('Gateway_',[SPName])  as [SPName],[SPAmount],[SPCardNo],[fromedc] from @tblparam

insert into tdiscount_logdb  select * from tdiscount_log where tablecode='{tablecode}' ;
delete from tdiscount_log where tablecode='{tablecode}' ;
delete from t_outlet_table where tablecode='{tablecode}' and tabletype='1'; 

insert into T_kdsdetaildb select * from T_kdsdetail where tablecode='{tablecode}';
delete  T_kdsdetail where tablecode='{tablecode}';
update [dbo].[T_Outlet_Table] set [TableReserve]='0' where TableCode ='{tablecode}'
select @invoice as invoice
