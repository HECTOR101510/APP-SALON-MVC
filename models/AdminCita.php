<?php
namespace Model;
use Model\ActiveRecord;

class AdminCita extends ActiveRecord{
    protected static $tabla ='citasServicios';
    protected static $columnasDB = ['id','cliente', 'email', 
    'telefono','hora','servicio','precio'];

    public $id;
    public $cliente;
    public $email;
    public $telefono;
    public $hora;
    public $servicio;
    public $precio;

    public function __construct($args = []){
        $this->id = $args['id'] ?? null;
        $this->cliente = $args['cliente'] ?? '';
        $this->email = $args['email'] ?? '';
        $this->telefono = $args['telefono'] ?? '';
        $this->servicio = $args['servicio'] ?? '';
        $this->precio = $args['precio'] ?? '';
    }

}