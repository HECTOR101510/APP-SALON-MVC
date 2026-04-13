<?php   
namespace Classes;//Esto namespace me sirve para organizar mi código y evitar conflictos de nombres entre clases. En este caso, estoy definiendo la clase Email dentro del namespace Classes.
use PHPMailer\PHPMailer\PHPMailer;//Aquí estoy importando la clase PHPMailer de la biblioteca PHPMailer para poder usarla en mi clase Email.

class Email{
    //Atributos de la clase Email
    public $email;
    public $nombre;
    public $token;

    public function __construct($email, $nombre, $token){//Nuestro constructor
        $this->email = $email;
        $this->nombre = $nombre;
        $this->token = $token;
    }

    public function enviarConfirmacion(){
        //Crear el objeto de email
        $mail=new PHPMailer();
        $mail->isSMTP();//Indica que se va a usar SMTP para enviar el email
        $mail->Host = $_ENV['EMAIL_HOST'];//Aquí se especifica el servidor SMTP que se va a usar para enviar el email. En este caso, se está usando Mailtrap, que es un servicio de pruebas de correo electrónico.
        $mail->SMTPAuth = true;//Indica que se va a usar autenticación SMTP para enviar el email.
        $mail->Port = $_ENV['EMAIL_PORT'];//Aquí se especifica el puerto que se va a usar para conectarse al servidor SMTP.
        $mail->Username = $_ENV['EMAIL_USER'];
        $mail->Password = $_ENV['EMAIL_PASS'];
        $mail->setFrom('cuentas@appsalon.com');//es quién envía el email
        $mail->addAddress('cuentas@appsalon.com', 'AppSalon.com');//es quién recibe el email
        $mail->Subject = 'Confirma tu cuenta';//Asunto del email

        $mail->isHTML(true);//Indica que el contenido del email es HTML
        $mail->CharSet = 'UTF-8';//Indica que el conjunto de caracteres del email es UTF-8

        $contenido = "<html>";
        $contenido .= "<p><strong>Hola " . $this->nombre . "</strong> Has creado tu cuenta en AppSalon, 
        solo debes confirmarla presionando el siguiente enlace</p>";
        $contenido .= "<p>Presiona aquí: <a href='" . $_ENV['APP_URL'] . "/confirmar?token=" 
         . $this->token . "'>Confirmar Cuenta</a></p>";
        $contenido .= "<p>Si tu no solicitaste esta cuenta, puedes ignorar este mensaje</p>";
        $contenido .= "</html>";

        $mail->Body = $contenido;//Aquí se asigna el contenido del email al cuerpo del mensaje.
        //Enviar el email
        $mail->send();
    }

    public function enviarInstrucciones(){
        //Crear el objeto de email
        $mail=new PHPMailer();
        $mail->isSMTP();//Indica que se va a usar SMTP para enviar el email
        $mail->Host = $_ENV['EMAIL_HOST'];//Aquí se especifica el servidor SMTP que se va a usar para enviar el email. En este caso, se está usando Mailtrap, que es un servicio de pruebas de correo electrónico.
        $mail->SMTPAuth = true;//Indica que se va a usar autenticación SMTP para enviar el email.
        $mail->Port = $_ENV['EMAIL_PORT'];//Aquí se especifica el puerto que se va a usar para conectarse al servidor SMTP.
        $mail->Username = $_ENV['EMAIL_USER'];
        $mail->Password = $_ENV['EMAIL_PASS'];
        $mail->setFrom('cuentas@appsalon.com');//es quién envía el email
        $mail->addAddress('cuentas@appsalon.com', 'AppSalon.com');//es quién recibe el email
        $mail->Subject = 'Reestablece tu Password';//Asunto del email

        $mail->isHTML(true);//Indica que el contenido del email es HTML
        $mail->CharSet = 'UTF-8';//Indica que el conjunto de caracteres del email es UTF-8

        $contenido = "<html>";
        $contenido .= "<p><strong>Hola " . $this->nombre . "</strong> Has solicitado 
        reestablecer tu contraseña, el siguiente enlace te permitirá hacerlo</p>";
        $contenido .= "<p>Presiona aquí: <a href='" . $_ENV['APP_URL'] . "/recuperar?token=" 
         . $this->token . "'>Restablecer Password</a></p>";
        $contenido .= "<p>Si tu no solicitaste esta cuenta, puedes ignorar este mensaje</p>";
        $contenido .= "</html>";

        $mail->Body = $contenido;//Aquí se asigna el contenido del email al cuerpo del mensaje.
        //Enviar el email
        $mail->send();
    }
}