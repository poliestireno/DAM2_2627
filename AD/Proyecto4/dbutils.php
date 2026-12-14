<?php

function conectarDB()
{
    try
    {
        $cadenaConexion = "mysql:host=localhost;dbname=BD_PLANTAS";
        $usuario = "root";
        $clave = "";
        $db = new PDO($cadenaConexion,$usuario,$clave);
        $db->setAttribute(PDO::ATTR_ERRMODE,PDO::ERRMODE_EXCEPTION);
        return $db;
    }
    catch (PDOException $ex)
    {
        echo "Error en conectarDB: ". $ex->getMessage();
    }
}

function realizarQuery($conexion, $texto, $argumentos = null, $isfetch=false )
{
    try
    {
        $comando = $conexion->prepare($texto);
        $comando->execute($argumentos);
        if ($isfetch) return $comando->fetchAll();
    }
    catch (PDOException $ex)
    {
        echo "Error en realizarQuery: ". $ex->getMessage();
    }
}

?>