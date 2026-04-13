<div class="barra">
    <p>Hola <?php echo $_SESSION['nombre']; ?></p>
    <a href="/logout" class="boton">Cerrar Sesión</a>
</div>

<?php if(isset($_SESSION['admin']) && $_SESSION['admin'] == 1){?>
    <div class="barra-servicios">
        <a href="/admin" class="boton">Ver Citas</a>
        <a href="/servicios" class="boton">Ver servicios</a>
        <a href="/servicios/crear" class="boton">Crear servicio</a>
    </div>
<?php }?>