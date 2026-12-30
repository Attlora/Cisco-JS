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

function addNewContact(contactList) {
    if (contactList instanceof Array) {
        // Variables para almacenar los datos del nuevo contacto, introducidos por el usuario
        let newName = window.prompt("¿Cuál es el nombre del contacto?");
        let newPhone = window.prompt("¿Cuál es el número de teléfono");
        let newEmail = window.prompt("¿Cuál es el correo electrónico?");
        if (newName && newPhone && newEmail) {
            contacts.push(// Se añade el nuevo contacto al arreglo
                {
                    name: newName,
                    phone: newPhone,
                    email: newEmail
                }
            );
        }
    }
}

let orderContacts = contactList => {
    let sorted;
    let value = Number(window.prompt(`Seleccione el ciriterio para ordenar:
        1) Nombre
        2) Teléfono
        3) Correo`));

    switch (value) {
        case 1: sorted = contactList.sort((a, b) => a.name < b.name ? -1 : 1); break;
        case 2: sorted = contactList.sort((a, b) => a.phone < b.phone ? -1 : 1); break;
        case 3: sorted = contactList.sort((a, b) => a.email < b.email ? -1 : 1); break;
        default: window.alert(`Error`);
    }
    return sorted;
}

while (!isTrue) {
    option = window.prompt(`¿Qué acción desea realizar?
        a) Mostrar el primer contacto
        b) Mostrar el último contacto
        c) Mostrar todos los contactos
        d) Agregar nuevo contacto
        e) Mostrar contacto
        f) Ordenar contactos
        g) Terminar el programa`);

    switch (option) {
        case "a":
        case "A": showContact(contacts, 0); break;
        case "b":
        case "B": showContact(contacts, contacts.length - 1); break;
        case "c":
        case "C": showAllContacts(contacts); break;
        case "d":
        case "D": addNewContact(contacts); break;
        case "e":
        case "E":
            {
                let index = window.prompt(`Ingrese el número del contacto ${contacts.length}:`);
                showContact(contacts, index - 1);
                break;
            }
        case "f":
        case "F": contacts = orderContacts(contacts); break;
        case "g":
        case "G":
        case null: isTrue = true; break;
        default: { window.alert("Opción no válida."); }
    }
}
