const dialog = document.getElementById("dialog");
const openButton = document.getElementById("openDialog");
const closeButton = document.getElementById("close");
const list = document.getElementById("bookList");
const addButton = document.getElementById("add");
const inputs = {
    name: document.getElementById("bookName"),
    author: document.getElementById("bookAuthor"),
    pages: document.getElementById("bookPages"),
    read: document.getElementById("bookRead")
}

openButton.addEventListener("click", () => {
  dialog.showModal();
});

closeButton.addEventListener("click", () => {
    dialog.close();
});

addButton.addEventListener("click", addBook);




const bookList = [
    {
        name: "Naruto",
        author: "John Author",
        nop: 100,
        read: false,
        id: 0
    },
    {
        name: "King Max",
        author: "Max Kolo",
        nop: 532,
        read: true,
        id: 1
    }
];
renderBookList();

function renderBookList(){

    list.innerHTML = "";

    bookList.forEach((book, index) => {
        const li = document.createElement("li");
        li.textContent = `${book.name} by ${book.author}, ${book.nop} Pages`;

        const del = document.createElement("span");
        del.textContent = "X";

        const label = document.createElement("Label");
        label.id = "lbl"
        label.textContent = "Read";

        const read = document.createElement("input");
        read.type = "checkbox";
        if(book.read){
            read.checked = true;
        }


        del.addEventListener("click", () => {
    
            bookList.splice(index, 1);
            renderBookList();
        })

        list.appendChild(li);
        li.appendChild(del);
        li.appendChild(label);
        li.appendChild(read);
    });
}

function addBook() {
    const newBook = {
        name: inputs.name.value.trim(),
        author: inputs.author.value.trim(),
        nop: Number(inputs.pages.value),
        read: inputs.read.checked,
        id: bookList.length + 1
    };

    if (!newBook.name || !newBook.author || !newBook.nop) {
        alert("Please fill out all fields");
        return;
    }

    bookList.push(newBook);
    renderBookList();

    inputs.name.value = "";
    inputs.author.value = "";
    inputs.pages.value = "";
    inputs.read.checked = false;

    dialog.close();

}