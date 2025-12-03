function validarFormularioRegistro(evento) {
    const nombre = document.getElementById('nombre').value;
    const apellido = document.getElementById('apellido').value;
    const dni = document.getElementById('dni').value;
    const telefono = document.getElementById('telefono').value;
    const email = document.getElementById('correo').value;
    const password = document.getElementById('password').value;
    const terminos = document.getElementById('terminos').checked;

    let esValido = true;
    let mensajeError = "";

    
    const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/; 
    
    const regexDNI = /^\d{8}$/;
    
    const regexTelefono = /^\+?[\d\s]{9,}$/;
    
    const regexemail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    
    const regexPassword = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;


    if (!regexLetras.test(nombre)) {
        mensajeError += "El Nombre solo debe contener letras y espacios. Los números no están permitidos.\n";
        esValido = false;
    }

    if (!regexLetras.test(apellido)) {
        mensajeError += "El Apellido solo debe contener letras y espacios. Los números no están permitidos.\n";
        esValido = false;
    }
    
    if (!regexDNI.test(dni)) {
        mensajeError += "El DNI debe ser exactamente 8 dígitos numéricos.\n";
        esValido = false;
    }

if (!regexTelefono.test(telefono.replace(/\s/g, ''))) {
        mensajeError += "El Teléfono solo puede contener números, espacios y el signo '+' al inicio (opcional), y debe tener al menos 9 dígitos.\n";
        esValido = false;
    }
    
    if (!regexemail.test(email)) {
        mensajeError += "El formato del email electrónico no es válido.\n";
        esValido = false;
    }

    if (!regexPassword.test(password)) {
        mensajeError += "La Contraseña debe tener al menos 8 caracteres, incluyendo una mayúscula, una minúscula y un número.\n";
        esValido = false;
    }

    if (!terminos) {
        mensajeError += "Debes aceptar los términos y condiciones.\n";
        esValido = false;
    }

    if (!esValido) {
        evento.preventDefault();
        alert("¡Error en el formulario!\n\n" + mensajeError);
        return false;
    } else {
        alert("¡Registro exitoso!");
        return true;
    }
}

function validarFormularioLogin(evento) {
    evento.preventDefault(); 

    const USUARIO_VALIDO = "test@correo.com"; 
    const CLAVE_VALIDA = "123456";         

    const emailInput = document.getElementById("email").value;
    const passwordInput = document.getElementById("password").value;

    if (emailInput === USUARIO_VALIDO && passwordInput === CLAVE_VALIDA) {

        alert("¡Inicio de sesión exitoso! Bienvenido/a a ForMen.");
        
        document.querySelector(".login-form").reset();
    } else {
        alert("Error de inicio de sesión. El correo/DNI o la contraseña son incorrectos. Usa 'test@correo.com' y '123456' para probar.");
        
        document.getElementById("password").value = "";
    }
}

function validarFormularioContactanos(evento){

    const email = document.getElementById("email").value.trim();
    const nombre = document.getElementById('nombre').value.trim();
    
    const mensaje = document.querySelector('textarea').value.trim(); 

    let esValido = true;
    let mensajeError = "";

    const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/; 
    const regexemail = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;


    if (nombre.length === 0 || !regexLetras.test(nombre)) {
        mensajeError += "El Nombre solo debe contener letras y espacios, y no debe estar vacío.\n";
        esValido = false;
    }

    if (!regexemail.test(email)) {
        mensajeError += "El formato del email electrónico no es válido.\n";
        esValido = false;
    }

    if (mensaje.length === 0) {
        mensajeError += "El campo Mensaje no puede estar vacío.\n";
        esValido = false;

    } else if (mensaje.length > 200) {
        mensajeError += "El Mensaje no puede exceder los 200 caracteres. (Actual: " + mensaje.length + ")\n";
        esValido = false;
    }

    if (!esValido) {
        evento.preventDefault(); 
        alert("¡Error en el formulario!\n\n" + mensajeError);
        return false;
    } else {
        alert("¡Mensaje enviado con éxito! Espera nuestra pronta respuesta.");
        
        return true; 
    }
}