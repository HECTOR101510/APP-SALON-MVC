<?php 
use Model\ActiveRecord;
require __DIR__ . '/../vendor/autoload.php';
$dotenv = Dotenv\Dotenv::createImmutable(__DIR__);// Carga el archivo .env y lo hace disponible en $_ENV
$dotenv->safeLoad();// Carga el archivo .env y lo hace disponible en $_ENV
require 'funciones.php';
require 'database.php';

// Conectarnos a la base de datos
ActiveRecord::setDB($db);