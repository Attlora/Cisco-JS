// Lista inicial de contactos
let contacts = [
    {
        name: "Maxwell Wright",
        phone: "(0191) 719 6495",
        email: "Curabitur.egestas.nunc@nonummyac.co.uk"
    },
    {
        name: "Raja Villareal",
        phone: "0866 398 2895",
        email: "posuere.vulputate@sed.com"
    },
    {
        name: "Helen Richards",
        phone: "0800 1111",
        email: "libero@convallis.edu"
    }
];

let opcion = window.prompt("¿Qué acción desea realizar?\na) Mostrar el primer contacto\nb) Mostrar el último contacto\nc) Agregar nuevo contacto");

if (opcion != null) {
    switch (opcion) {
        case "a":
            window.alert(`${contacts[0].name} / ${contacts[0].phone} / ${contacts[0].email}`);
            break;
        case "b":
            let lastContact = contacts.length - 1;
            window.alert(`${contacts[lastContact].name} / ${contacts[lastContact].phone} / ${contacts[lastContact].email}`);
            break;
        case "c":
            // Variables para almacenar los datos del nuevo contacto, introducidos por el usuario
            let newName = window.prompt("¿Cuál es el nombre del contacto?");
            let newPhone = window.prompt("¿Cuál es el número de teléfono");
            let newEmail = window.prompt("¿Cuál es el correo electrónico?");

            // Condición agregará el nuevo contacto solo en caso de que todos los campos se hayan ingresado. No se valida que el formato sea el apropiado
            if ((newName != null && newName != "") && (newPhone != null && newPhone != "") && (newEmail != null && newEmail != "")) {
                let newContact = {
                    name: newName,
                    phone: newPhone,
                    email: newEmail
                };
                contacts.push(newContact); // Se añade el nuevo contacto al arreglo

                // Se muestra el nuevo contacto, para cofirmar su correcto listado
                let lastContact = contacts.length - 1;
                window.alert(`Información del nuevo contacto agregado:
                    ${contacts[lastContact].name} / ${contacts[lastContact].phone} / ${contacts[lastContact].email}`);
            } else {
                window.alert("Es necesario llenar todos los campos con la información del nuevo contacto a agregar.");
            }
            break;
        default: window.alert("Opción no válida.");
    }
} else {
    window.alert("Operación cancelada.")
}
