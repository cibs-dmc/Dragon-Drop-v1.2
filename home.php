<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="style.css">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Creepster&display=swap" rel="stylesheet">
    <title>Drag and Drop</title>
</head>
<body>
    <div id='wrapper'>
    <div class='logo'>Dragon</div>
    <form id='myForm' method="POST" name="myForm" enctype="multipart/form-data">
        <div class="drop-zone">
            <span class="drop-zone__prompt">Drop file here or click to upload</span>
            <!-- <div class="drop-zone__thumb" data-label="myfile.txt"></div> -->
            <input type='file' name='myFile' class='drop-zone__input'>
        </div>
        <button class="btn" name="submit">Evaluate New Data</button>
    </form>
    <div class='logo'>Drop</div>
    </div>
    <div id="card-wrapper">


    </div>


</body>
    <script src="https://code.jquery.com/jquery-3.6.0.min.js" integrity="sha256-/xUj+3OJU5yExlq6GSYGSHk7tPXikynS7ogEvDej/m4=" crossorigin="anonymous"></script>
    <script type="text/javascript" src="script.js"></script>
</html>