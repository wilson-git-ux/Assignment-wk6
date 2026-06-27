let contactBook = [];

function addContact(name, phone, email){
  const contact = {
    name: name,
    phone: phone,
    email: email
  };
  contactBook.push(contact);
  console.log(`${name} added successfully.`);
}

function searchContact(name) {
    const contact = contactBook.find(
        contact => contact.name.toLowerCase() === name.toLowerCase()
    );

    if (contact) {
        console.log("Contact Found:");
        console.log(contact);
        return contact;
    } else {
        console.log("Contact not found.");
        return null;
    }
}

function listContacts() {
    const sortedContacts = [...contactBook].sort((a, b) =>
        a.name.localeCompare(b.name)
    );

    console.log("\nAll Contacts (Alphabetical Order):");

    sortedContacts.forEach(contact => {
        console.log(
            `Name: ${contact.name}, Phone: ${contact.phone}, Email: ${contact.email}`
        );
    });
}

addContact("Wilson", "08012345678", "wilson@email.com");
addContact("Alice", "08023456789", "alice@email.com");
addContact("David", "08034567890", "david@email.com");
addContact("Grace", "08045678901", "grace@email.com");
addContact("John", "08056789012", "john@email.com");

listContacts();

searchContact("Grace");

addContact("Mary", "08067890123", "mary@email.com");

listContacts();