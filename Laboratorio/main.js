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

// Variables para almacenar los datos del nuevo contacto, introducidos por el usuario
let newName = window.prompt("¿Cuál es el nombre del contacto?", "Maisie Haley");
let newPhone = window.prompt("¿Cuál es el número de teléfono", "0913 531 3030");
let newEmail = window.prompt("¿Cuál es el correo electrónico?", "risus.Quisque@urna.ca");

let newContact = {
    name: newName,
    phone: newPhone,
    email: newEmail
};

contacts.push(newContact); // Se añade el nuevo contacto al arreglo

let lastContact = contacts.length - 1;

// Se muesta en consola el primer y último contacto de la lista
console.log(`${contacts[0].name} / ${contacts[0].phone} / ${contacts[0].email}`);
console.log(`${contacts[lastContact].name} / ${contacts[lastContact].phone} / ${contacts[lastContact].email}`);
