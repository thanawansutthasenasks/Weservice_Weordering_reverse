SELECT 
      [TableCode]
      ,isnull([TableReserve],'0') as TableReserve
	  ,isnull(Tablestatus,'0') as Tablestatus
  FROM [T_Outlet_Table]
  where TableCode ='{Tablecode}'
