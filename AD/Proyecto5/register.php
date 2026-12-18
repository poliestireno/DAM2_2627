<?php
//var_export($_POST);
// Se va a registrar
if (isset($_POST["boton"]))
{
    require_once("dbutils.php");
    $miConexion = conectarDB();
    if (!existeUsuario($miConexion,$_POST["usuario"]))
    {
        $senteciaInsert = "INSERT INTO USUARIOS(USUARIO, PASSWORD) VALUES (:USUARIO,:PASSWORD)";
        $argumentosInsert = array (":USUARIO"=> $_POST["usuario"],":PASSWORD"=> md5($_POST["password"]));
        realizarQuery($miConexion,$senteciaInsert,$argumentosInsert);
        echo "<script>alert('Usuario ".$_POST["usuario"]." registrado correctamente!!!')</script>";
        echo "<script>document.location = 'index.php' </script>";
    }
    else
    {
        echo "<script>alert('No registrado, el usuario ".$_POST["usuario"]." ya existe')</script>";
    }

}

function existeUsuario($conexion,$usu)
{
    $sentencia = "SELECT USUARIO FROM USUARIOS WHERE USUARIO=:USUARIO";
    $argumentos = array (":USUARIO"=> $usu);
    $arrayFilas = realizarQuery($conexion,$sentencia,$argumentos,true);
    return Count($arrayFilas)>0;
}

?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <form action="register.php" method="post">
        <div>
            <h2>REGISTRO:</h2>
            <div>Usuario: <input type="text" name="usuario"/></div>
            <div>Password: <input type="password" name="password"/></div>
            <div><input type="submit" name="boton" value="Registrar"/></div>
        </div>
    </form>
</body>
</html>