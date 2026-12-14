<?php
require_once("dbutils.php");

$miConexion = conectarDB();

var_export($miConexion);

$textoQuery = "SELECT * FROM JARDINEROS";

$datos = realizarQuery($miConexion,$textoQuery,null,true);

var_export($datos);

$textoQuery = "SELECT * FROM JARDINEROS WHERE EDAD > :EDAD";

$argumentosEdad = array (":EDAD" => 40);

$datos = realizarQuery($miConexion,$textoQuery,$argumentosEdad,true);

var_export($datos);





?>