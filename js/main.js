let formData = {};

document.addEventListener("DOMContentLoaded", () => {
    formData.txtNombre = document.querySelector("#txtNombre");
    formData.txtComment = document.querySelector("#txtComment");
    formData.form = document.querySelector("form");

    formData.form.addEventListener("submit", validarFormulario);
});

const isEmptyRegex = /^\s*$/;

function validarFormulario(e) {
    e.preventDefault(); 

    let isValid = true;

    if (isEmptyRegex.test(formData.txtNombre.value)) {
        alert("Ingrese su nombre para poder enviar el formulario");
        isValid = false;
    }

    if (isEmptyRegex.test(formData.txtComment.value)) {
        alert("Ingrese su comentario para poder enviar el formulario");
        isValid = false;
    }
    if (isValid) {
        alert("Formulario enviado gracias por su colaboración");
        formData.form.submit(); 
    }
}