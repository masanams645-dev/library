
let books = JSON.parse(
    localStorage.getItem("books")
) || [

    {
        id: 1,
        title: "Atomic Habits",
        author: "James Clear",
        category: "Self Development",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f",
        favorite: true,
        read: false
    },

    {
        id: 2,
        title: "The Pragmatic Programmer",
        author: "David Thomas",
        category: "Technology",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1532012197267-da84d127e765",
        favorite: false,
        read: true
    },

    {
        id: 3,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        category: "Business",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1553729459-efe14ef6055d",
        favorite: true,
        read: true
    },

    {
        id: 4,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        category: "Fiction",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1512820790803-83ca734da794",
        favorite: false,
        read: false
    },

    


];




const bookContainer =
    document.getElementById("bookContainer");

const emptyMessage =
    document.getElementById("emptyMessage");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const statusFilter =
    document.getElementById("statusFilter");

const sortBooks =
    document.getElementById("sortBooks");

const modal =
    document.getElementById("bookModal");

const bookForm =
    document.getElementById("bookForm");



function saveBooks() {

    localStorage.setItem(
        "books",
        JSON.stringify(books)
    );

}



function displayBooks() {

    let filteredBooks = [...books];

    const search =searchInput.value.toLowerCase();

    const category = categoryFilter.value;

    const status =statusFilter.value;


    

    filteredBooks = filteredBooks.filter(book => book.title.toLowerCase().includes(search) ||
    book.author.toLowerCase().includes(search) );


   

    if (category !== "all") {

        filteredBooks =filteredBooks.filter(   book => book.category === category);

    }


    

    if (status === "read") {filteredBooks =filteredBooks.filter( book => book.read);

    }

    if (status === "unread") {filteredBooks =filteredBooks.filter(book => !book.read);

    }

    if (status === "favorite") {

        filteredBooks =
            filteredBooks.filter(
                book => book.favorite
            );

    }


   

    if (sortBooks.value === "title")
         { filteredBooks.sort((a,b) =>a.title.localeCompare(b.title));}

    if (sortBooks.value === "author")
         {filteredBooks.sort((a,b) =>  a.author.localeCompare(b.author) ); }

    if (sortBooks.value === "rating")
         {filteredBooks.sort((a,b) => b.rating - a.rating);}

bookContainer.innerHTML = "";


    if (filteredBooks.length === 0) {emptyMessage.style.display = "block";
  return;

    }

    emptyMessage.style.display = "none";


    filteredBooks.forEach(book => {

        const card =document.createElement("div");

        card.className = "book-card";
card.innerHTML = `

            <img
                class="book-cover"
                src="${book.image}"
                alt="${book.title}"
                onerror="this.src='https://via.placeholder.com/300x400?text=Book'"
            >

            <div class="book-info">

                <span class="category">
                    ${book.category}
                </span>

                <h3>
                    ${book.title}
                </h3>

                <p class="author">
                    by ${book.author}
                </p>

                <p class="rating">
                    ⭐ ${book.rating}/5
                </p>

                <p>
                    ${book.read
                        ? "✅ Read"
                        : "📖 Not Read Yet"}
                </p>

                <div class="book-actions">

                    <button
                        class="favorite"
                        onclick="toggleFavorite(${book.id})"
                    >
                        ${book.favorite ? "❤️" : "🤍"}
                    </button>

<button class="read-btn" onclick="toggleRead(${book.id})" > ${book.read? "Unread": "Mark Read"}
  </button>

<button class="edit-btn" onclick="editBook(${book.id})"> ✏️ </button>

 <button class="delete-btn" onclick="deleteBook(${book.id})">🗑️ </button>

                </div>

            </div> `;

bookContainer.appendChild(card); });
 updateStats();}


function updateStats() {

const total = books.length;
const favorites =books.filter(book => book.favorite).length;
const read =books.filter(book => book.read).length;
const unread = total - read;

document.getElementById("totalBooks").textContent = total;
document.getElementById( "favoriteBooks").textContent = favorites;
document.getElementById( "readBooks" ).textContent = read;
document.getElementById("unreadBooks").textContent = unread; }



function toggleFavorite(id) {

    const book =books.find(book => book.id === id);
    book.favorite =!book.favorite;
      saveBooks();
    displayBooks();

}

function toggleRead(id) {

    const book =books.find(book => book.id === id);
     book.read =!book.read;

    saveBooks();
    displayBooks();

}


function deleteBook(id) {

    const confirmDelete = confirm("Are you sure you want to delete this book?");

    if (!confirmDelete) return;
    books =books.filter(book => book.id !== id);

    saveBooks();
   displayBooks();

}
function editBook(id) {

    const book = books.find(book => book.id === id);

    document.getElementById( "bookId").value = book.id;

    document.getElementById("bookTitle").value = book.title;

    document.getElementById("bookAuthor").value = book.author;

    document.getElementById("bookCategory").value = book.category;

    document.getElementById("bookRating").value = book.rating;

    document.getElementById("bookImage").value = book.image;

    document.getElementById( "modalTitle").textContent = "Edit Book";
     modal.classList.add("active");}


bookForm.addEventListener( "submit",function(e) { e.preventDefault();
 const id = document.getElementById( "bookId"  ).value;


 const bookData = {

 title:
        document.getElementById( "bookTitle").value,
 author:
        document.getElementById("bookAuthor").value,
 category:
        document.getElementById("bookCategory").value,
rating:
      Number(document.getElementById("bookRating").value),
image:
    document.getElementById("bookImage").value ||
                "https://via.placeholder.com/300x400?text=Book"     };


        if (id) {

            const book =books.find(book => book.id == id);

book.title =bookData.title;
book.author =bookData.author;
book.category =bookData.category;
book.rating =bookData.rating;
book.image =bookData.image; }

        

else {

     books.push({id: Date.now(),
        ...bookData,
        favorite: false,
        read: false});}

saveBooks();
displayBooks();
closeModal();
bookForm.reset(); }
);


document.getElementById(
    "openModal"
).addEventListener(
    "click",
    () => {

        bookForm.reset();

        document.getElementById(
            "bookId"
        ).value = "";

        document.getElementById(
            "modalTitle"
        ).textContent = "Add New Book";
        modal.classList.add("active");});


document.getElementById("closeModal").addEventListener("click", closeModal);


function closeModal() {
 modal.classList.remove("active");}


searchInput.addEventListener("input",displayBooks);

categoryFilter.addEventListener("change",displayBooks);

statusFilter.addEventListener("change",displayBooks);

sortBooks.addEventListener( "change",displayBooks);




document.getElementById("themeBtn").addEventListener("click",function() {
 document.body.classList.toggle("dark");
 this.textContent =document.body.classList.contains("dark")
                ? "☀️"
                : "🌙"; });

displayBooks();
updateStats();