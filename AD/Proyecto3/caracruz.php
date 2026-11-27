<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<?php
//var_export($_POST);
$pot="";
$moneda_tirada="";
if (isset($_POST["reiniciar"]))
{
    $pot = 100;
}
elseif (isset($_POST["apostar"]))
{
    $pot = (int)$_POST["pot"];
    if ($pot < (int)$_POST['dinero'])
    {
        echo "NO PUEDES APOSTAR MÁS DINERO QUE TU POT";
    }
    else
    {
        $moneda_tirada=(rand(0,1)==0)?"cara":"cruz";
        if ($_POST["mi_apuesta"]==$moneda_tirada)
        {
            $pot = $pot + (int)$_POST['dinero'];
        }
        else
        {
            $pot = $pot - (int)$_POST['dinero'];
        }
    }
}

?>
<body>
    <h1>CARA O CRUZ 2.0</h1>
    <form action="caracruz.php" method="post">
        <input type="hidden" name="pot" value="<?php echo $pot?>">
        <fieldset>
            <legend>MONEDA</legend>
            <input type="text" name="moneda" value="<?php echo $moneda_tirada?>">
        </fieldset>
        <fieldset>
            <legend>POSTURA</legend>
            <input type="submit" name="apostar" value="Apostar">
            <label>Dinero:</label>
        <input type="text" name="dinero">
        <label>Cara:</label>
        <input type="radio" name="mi_apuesta" value="cara">
        <label>Cruz:</label>
        <input type="radio" name="mi_apuesta" value="cruz">
        </fieldset>
        <fieldset>
            <legend>POT</legend>
            <label><?php echo $pot?></label>
            <input type="submit" name="reiniciar" value="Reiniciar">
        </fieldset>
    </form>
</body>
</html>