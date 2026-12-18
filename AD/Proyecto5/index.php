<?php
//var_export($_POST);
// Se va a logar
if (isset($_POST["boton"]))
{
    require_once("dbutils.php");
    $miConexion = conectarDB();
    if (existeUsuario($miConexion,$_POST["usuario"],md5($_POST['password'])))
    {
        echo "<script>document.location = 'app1.php' </script>";
    }
    else
    {
        echo "<script>alert('Datos erroneos')</script>";
    }

}

trabajar la sesión!

function existeUsuario($conexion,$usu,$pass)
{
    $sentencia = "SELECT USUARIO FROM USUARIOS WHERE USUARIO=:USUARIO AND PASSWORD=:PASSWORD";
    $argumentos = array (":USUARIO"=> $usu,":PASSWORD"=> $pass);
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
    <form action="index.php" method="post">
        <div>
            <h2>LOGIN:</h2>
            <div>Usuario: <input type="text" name="usuario"/></div>
            <div>Password: <input type="password" name="password"/></div>
            <div><input type="submit" name="boton" value="Inciar sesión"/></div>
        </div>
    </form>
    <div><a href="register.php">Registrate aquí</a></div>
</body>
</html>