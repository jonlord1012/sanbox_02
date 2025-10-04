<?php

$myServer = "127.0.0.1";
$myUser = "sa_public";
$myPass = "Univ3rs3";
$myDB = "PABEAN_PEMI";

//connection to the database
//serverName\instanceName, portNumber (default is 1433)
$connectionInfo = array("Database" => "PABEAN_PEMI", "UID" => "sa_public", "PWD" => "Univ3rs3");

#$dbhandle = mssql_connect($myServer, $myUser, $myPass)
$dbhandle = sqlsrv_connect($myServer, $connectionInfo)
    or die(print_r(sqlsrv_errors(), true));

//declare the SQL statement that will query the database
$query = "SELECT TOP 1000 *
  FROM [PABEAN_PEMI].[dbo].[a_menu] ";


//execute the SQL query and return records
$result = sqlsrv_query($dbhandle, $query, array(), array("Scrollable" => SQLSRV_CURSOR_KEYSET)) or die(print_r(sqlsrv_errors(), true));

$numRows = sqlsrv_num_rows($result);
echo "<h1>" . $numRows . " Row" . ($numRows == 1 ? "" : "s") . " Returned </h1>";

//display the results
while ($row = sqlsrv_fetch_array($result, SQLSRV_FETCH_ASSOC)) {
    echo "<li>" . $row["MENU_NAME"] . "  ::  " .  $row["MENU_MODULE"] . "</li>";
}
//close the connection

// $tgl = (isset($_GET['tgl']) && !empty($_GET['tgl']))?$_GET['tgl']:die('{"sts":"ERROR","desc":" Param Tidak Ditemukan"}');
// $query = " 
// 	update [DB_PEMI].[dbo].[tbl_closed_period] set tgl_closed='$tgl',periode='201501201504'
//  ";
// $result = sqlsrv_query($query);
sqlsrv_close($dbhandle);