Declare @THISID varchar(500)
,@PDAservice int


set @THISID =  cast((select newid()) as  varchar(500))
select @PDAservice =   PdaServiceID+1 from T_PdaSystem
update T_PdaSystem set PdaServiceID=PdaServiceID+1  ;

UPDATE       T_ServiceCustomerDetail_online
SET   
scprogramdate=( select  top 1 scprogramdate from T_System  ),
Fprop = T_Outlet_Food.Fprop,
FnameTh = T_Outlet_Food.FnameTh,
FnameOriginal = T_Outlet_Food.FnameOriginal,
FnameEn = T_Outlet_Food.FnameEn,
SDPrice = T_Outlet_Food.FPriceSell, 
price1 = T_Outlet_Food.price1, 
price2 = T_Outlet_Food.price2, 
price3 = T_Outlet_Food.price3, 
PrintCmd = 'Order', 
pdaid = 'online', 
SDstatus = '0', 
SDTakeout = '0', 
Fset = '1', 
sccode = '-1', 
fcode_set='',
promotion_code='',
promotion_name='',
empcode = 'online', 
Fsubcode = '', 
SDstarttime =getdate(), 
printer=T_Outlet_Food.fprinter,
guid_key=NEWID(),
guid=NEWID(),
food_guid=NEWID(),
active_status='1'


FROM            T_ServiceCustomerDetail_online INNER JOIN
                         T_Outlet_Food ON T_ServiceCustomerDetail_online.vFcode = T_Outlet_Food.vFcode
where 	tablecode='{tablecode}' and [guid_list] = '{guid}'	;		



INSERT INTO T_PdaService
(PdaID,
PdaPerson,
PdaServiceID,
outletcode,
PdaTableNo,
PdaCmdDesp,
Pdadesp,
PdaFinish
)

SELECT        'online' AS PdaID,
(select  top 1 TableSeat from  t_outlet_table  where tablecode='{tablecode}' ),
@PDAservice AS PdaServiceID,
'{outletcode}',
'{tablecode}',
'Order',
@THISID ,
'0'

FROM            T_PdaSystem






update T_ServiceCustomerDetail_online 
set  PdaServiceID= @PDAservice where  [guid_list] = '{guid}' ;






update T_ServiceCustomerDetail_online 
set sccode=( select  top 1 sccode from   T_ServiceCustomerDetailT where tablecode='{tablecode}' )
WHERE  Tablecode = '{tablecode}' AND sccode='-1' and [guid_list] = '{guid}';





update T_ServiceCustomerDetail_online 
set sccode='-1'
WHERE  Tablecode = '{tablecode}' AND sccode is null and [guid_list] = '{guid}';


update T_ServiceCustomerDetail_online 
set sccode=( select sccode+1 as sccode from   T_System ),
pdadesp=@THISID
WHERE  Tablecode = '{tablecode}' AND sccode='-1' and [guid_list] = '{guid}';



update T_System set sccode=sccode+1 where  (
select count(*) from  T_ServiceCustomerDetail_online where 
pdadesp=@THISID and [guid_list] = '{guid}'

) > 0 






insert into T_PrintManage select  * from  T_ServiceCustomerDetail_online where tablecode='{tablecode}' and [guid_list] = '{guid}'
--insert into T_kdsdetail select  * from  T_ServiceCustomerDetail_online where tablecode='{tablecode}' and [PdaServiceID] = @PDAservice


insert into T_ServiceCustomerDetailT(

OutletCode,
SCProgramDate,
SCcode,
Tablecode,
SDstatus,
SDstartTime,
SDendTime,
SDcancelTime,
SCRefNo,
Fsubcode,
Fprop,
Fset,
empcode,
empname,
vfcode,
Fcode,
FnameOriginal,
FnameTh,
FnameEn, 
SDQTY,
SDPrice,
SDTakeout,
SDOutside,
SDPointDR,
SDPointDRS,
SDPointTotal,
SDAmountTotal,
SDTip,
SDComment,
Printer,
PrinterT,
PrinterDef,
PrinterStatus,
PdaID,
PdaServiceID,
PrintCmd,
Pdadesp,
pmtgroupid, 
producttypeid,
price1,
price2,
price3,
price4, discp, discb, cancelcase, guid, invoice, guid_list, set_discount, set_servicecharge, set_vat, promotion_code, promotion_name, promotion_refcode, pdisc, pdiscb, bdisc, bill_pdisc, 
                         bill_pdiscb, bill_bdisc, voucher_disc, sum_discount, food_guid, fcode_set, guid_key, active_status, tier, sale_channel, sale_format, delivery_type, menu_header, menu_type )




 select  

OutletCode,
SCProgramDate,
SCcode,
Tablecode,
SDstatus,
SDstartTime,
SDendTime,
SDcancelTime,
SCRefNo,
Fsubcode,
Fprop,
Fset,
empcode,
empname,
vfcode,
Fcode,
FnameOriginal,
FnameTh,
FnameEn, 
SDQTY,
SDPrice,
SDTakeout,
SDOutside,
SDPointDR,
SDPointDRS,
SDPointTotal,
SDAmountTotal,
SDTip,
SDComment,
Printer,
PrinterT,
PrinterDef,
PrinterStatus,
PdaID,
@PDAservice,
PrintCmd,
Pdadesp,
pmtgroupid, 
producttypeid,
price1,
price2,
price3,
price4, discp, discb, cancelcase, guid, invoice, guid_list, set_discount, set_servicecharge, set_vat, promotion_code, promotion_name, promotion_refcode, pdisc, pdiscb, bdisc, bill_pdisc, 
                         bill_pdiscb, bill_bdisc, voucher_disc, sum_discount, food_guid, fcode_set, guid_key, active_status, tier, sale_channel, sale_format, delivery_type, menu_header, menu_type






from  T_ServiceCustomerDetail_online where tablecode='{tablecode}' and [guid_list] = '{guid}'



delete from T_ServiceCustomerDetail_online where tablecode='{tablecode}' and [guid_list] = '{guid}'


update  T_PdaService set pdafinish= (select case when v = 'true' then '1' else '0'  end as pdafinish from tconfig where k = 'Auto_print') where  Pdadesp=@THISID

insert into tprint_log(PdaServiceID) 
select PdaServiceID from T_PdaService where Pdadesp=@THISID





 





