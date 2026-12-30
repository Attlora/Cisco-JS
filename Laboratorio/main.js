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

function showContact(contactList, i) {
    if (contactList instanceof Array && contactList[i]) {
        window.alert(`${contactList[i].name} / ${contactList[i].phone} / ${contactList[i].email}`);
    }
}

function showAllContacts(contactList) {
    if (contactList instanceof Array) {
        for (let contact of contactList) {
            console.log(`${contact.name} / ${contact.phone} / ${contact.email}`);
        }
        window.alert("Los contactos se muestran en consola.");
    }
}

let addNewContact = function (contactList, newName, newPhone, newEmail) {
    if (contactList instanceof Array && newName && newPhone && newEmail) {
        contacts.push(
            {
                name: newName,
                phone: newPhone,
                email: newEmail
            }
        ); // Se añade el nuevo contacto al arreglo
    }
}

while (!isTrue) {
    option = window.prompt(`¿Qué acción desea realizar?
        a) Mostrar el primer contacto
        b) Mostrar el último contacto
        c) Mostrar todos los contactos
        d) Agregar nuevo contacto
        e) Mostrar contacto
        f) Terminar el programa`);

    switch (option) {
        case "a":
        case "A": showContact(contacts, 0); break;
        case "b":
        case "B": showContact(contacts, contacts.length - 1); break;
        case "c":
        case "C": showAllContacts(contacts); break;
        case "d":
        case "D":
            {
                // Variables para almacenar los datos del nuevo contacto, introducidos por el usuario
                let newName = window.prompt("¿Cuál es el nombre del contacto?");
                let newPhone = window.prompt("¿Cuál es el número de teléfono");
                let newEmail = window.prompt("¿Cuál es el correo electrónico?");

                addNewContact(contacts, newName, newPhone, newEmail);
                break;
            }
        case "e":
        case "E":
            {
                let index = window.prompt(`Ingrese el número del contacto ${contacts.length}:`);
                showContact(contacts, index - 1);
                break;
            }
        case "f":
        case "F":
        case null: isTrue = true; break;
        default: { window.alert("Opción no válida."); }
    }
}
