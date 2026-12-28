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

let lastContact;
let isTrue = false;
let option;

while (!isTrue) {
    option = window.prompt(`¿Qué acción desea realizar?
        a) Mostrar el primer contacto
        b) Mostrar el último contacto
        c) Mostrar todos los contactos
        d) Agregar nuevo contacto
        e) Terminar el programa`);

    switch (option) {
        case "a":
        case "A":
            {
                window.alert(`${contacts[0].name} / ${contacts[0].phone} / ${contacts[0].email}`);
                break;
            }
        case "b":
        case "B":
            {
                lastContact = contacts.length - 1;
                window.alert(`${contacts[lastContact].name} / ${contacts[lastContact].phone} / ${contacts[lastContact].email}`);
                break;
            }
        case "c":
        case "C":
            {
                for (let person of contacts) {  // Ciclo que recopila todos los usuarios presentes en el arreglo de contactos
                    console.log("************************");
                    for (let values in person) {    //Ciclo que recupera los datos de los usuarios
                        console.log(person[values]);
                    }
                }
                window.alert("Los datos de todos los contactos se muestran en consola.");
                break;
            }
        case "d":
        case "D":
            {    // Variables para almacenar los datos del nuevo contacto, introducidos por el usuario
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
                    lastContact = contacts.length - 1;
                    window.alert(`Información del nuevo contacto agregado:
                    ${contacts[lastContact].name} / ${contacts[lastContact].phone} / ${contacts[lastContact].email}`);
                } else {
                    window.alert("Es necesario llenar todos los campos con la información del nuevo contacto a agregar.");
                }
                break;
            }
        case "e":
        case "E": {
            isTrue = true;
            window.alert("Se terminará el programa.");
            break;
        }
        default: { window.alert("Opción no válida."); }
    }
}

