SELECT isnull(sum([SDQTY]),0) as qty
      
  FROM [T_ServiceCustomerDetail_online]
  where Tablecode ='{Tablecode}' and fcode_set = '' and [guid_list] = '{guid}'
