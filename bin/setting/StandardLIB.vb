Imports System.Data.SqlClient
Imports System.IO
Imports System.Net
Imports System.Text
Imports System.Transactions

Public Class StandardLIB
    Shared Function ConnectionSTR(tbl As String) As SqlConnection
        Dim connectstr As SqlClient.SqlConnection
        Dim objIp As StreamReader = File.OpenText(HttpContext.Current.Server.MapPath("\bin\setting\" & tbl))
        ' Dim value = "server=10.5.1.1;database=e-service;uid=eserviceSa;pwd=12Hon7l7_;" 'getconfig(tbl)
        Dim stringReader As String = objIp.ReadLine()
        connectstr = New SqlClient.SqlConnection(stringReader.ToString())
        Return connectstr
    End Function
    Shared Function getcmd(KEY As String) As String
        Dim objIp As StreamReader = File.OpenText(HttpContext.Current.Server.MapPath("\bin\sql\" + KEY))
        Dim stringReader As String = objIp.ReadLine()

        Dim value = stringReader
        Return value
    End Function
    Shared Function Query(Querys As String, key As String) As Data.DataTable
        Dim objDataSet As New DataSet()
        Dim cmd As New SqlCommand()
        Dim connectionString As SqlConnection = ConnectionSTR(key)
        Using connection As New SqlConnection(connectionString.ConnectionString)
            Using adapter As New SqlDataAdapter()
                cmd.Connection = connection
                cmd.CommandText = Querys
                cmd.CommandType = CommandType.Text
                cmd.CommandTimeout = 300000
                adapter.SelectCommand = cmd
                adapter.Fill(objDataSet, "header")
                objDataSet.Tables("header").AcceptChanges()
            End Using
        End Using
        Return objDataSet.Tables("header")
    End Function

    Shared Function Querydinamic(Querys As String, connectionStringval As SqlConnection) As Data.DataTable
        Dim objDataSet As New DataSet()
        Dim cmd As New SqlCommand()
        Using connection As New SqlConnection(connectionStringval.ConnectionString)
            Using adapter As New SqlDataAdapter()
                cmd.Connection = connection
                cmd.CommandText = Querys
                cmd.CommandType = CommandType.Text
                cmd.CommandTimeout = 300000
                adapter.SelectCommand = cmd
                adapter.Fill(objDataSet, "header")
                objDataSet.Tables("header").AcceptChanges()
            End Using
        End Using
        Return objDataSet.Tables("header")
    End Function
    Shared Function GetDateFromServer(ByVal connection As SqlConnection) As DateTime
        Try
            Return DateTime.Parse(New SqlCommand("SELECT GETDATE() As CurrentDateTime", connection).ExecuteScalar)
        Catch ex As Exception
            Return DateTime.Now
        End Try
    End Function
    Shared Sub cmddba(cmdsql As String, tblname As String)
        Dim cmd As New SqlClient.SqlCommand()
        Dim connectionString As SqlClient.SqlConnection = ConnectionSTR(tblname)
        Try
            Dim transactionOptions = New TransactionOptions()
            transactionOptions.IsolationLevel = IsolationLevel.ReadCommitted
            transactionOptions.Timeout = TimeSpan.MaxValue
            Using Scope As New TransactionScope(TransactionScopeOption.Required, transactionOptions)
                Using connection As New SqlClient.SqlConnection(connectionString.ConnectionString)
                    Using comm As New SqlClient.SqlCommand()
                        With comm
                            .Connection = connection
                            .CommandText = cmdsql
                            .CommandType = CommandType.Text
                            cmd.CommandTimeout = 300000
                        End With
                        Try
                            connection.Open()
                            comm.ExecuteNonQuery()
                            connection.Close()
                        Catch ex As Exception

                            Throw New Exception("Error " + Now + " :" + ex.ToString())
                        End Try
                    End Using
                End Using
                Scope.Complete()
            End Using
        Catch ex As Exception

            Throw New Exception("Error " + Now + " :" + ex.ToString())
            'Linealert("Error " + Now + " :" + ex.ToString())
        End Try
    End Sub
    Shared Function convertdate(datestr As String)

        Dim dateDATA = datestr.ToString().Split(CChar("-"))
        Dim year = dateDATA(2)
        Dim month = dateDATA(1)
        Dim day = dateDATA(0)
        Dim time = ""
        Dim lastdate = year & "-" & month & "-" & day & " " & time
        Return lastdate
    End Function
End Class
