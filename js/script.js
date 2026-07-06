// Sample Data
let books = [];
let students = [];

// Add Book
function addBook() {
    const bookId = document.getElementById("bookId")?.value;
    const bookName = document.getElementById("bookName")?.value;
    const author = document.getElementById("author")?.value;
    const category = document.getElementById("category")?.value;
    const quantity = document.getElementById("quantity")?.value;

    if (!bookId || !bookName || !author || !category || !quantity) {
        alert("Please fill all book details.");
        return;
    }

    books.push({
        bookId,
        bookName,
        author,
        category,
        quantity
    });

    alert("Book Added Successfully!");

    console.log(books);
}

// Add Student
function addStudent() {

    const studentId = document.getElementById("studentId")?.value;
    const studentName = document.getElementById("studentName")?.value;
    const department = document.getElementById("department")?.value;
    const email = document.getElementById("email")?.value;

    if (!studentId || !studentName || !department || !email) {
        alert("Please fill all student details.");
        return;
    }

    students.push({
        studentId,
        studentName,
        department,
        email
    });

    alert("Student Added Successfully!");

    console.log(students);
}

// Issue Book
function issueBook() {
    alert("Book Issued Successfully!");
}

// Return Book
function returnBook() {
    alert("Book Returned Successfully!");
}

// Search Table
function searchTable(inputId, tableId) {

    let input = document.getElementById(inputId);
    let filter = input.value.toUpperCase();
    let table = document.getElementById(tableId);
    let tr = table.getElementsByTagName("tr");

    for (let i = 1; i < tr.length; i++) {

        let td = tr[i].getElementsByTagName("td")[1];

        if (td) {

            let txtValue = td.textContent || td.innerText;

            if (txtValue.toUpperCase().indexOf(filter) > -1) {

                tr[i].style.display = "";

            } else {

                tr[i].style.display = "none";
            }
        }
    }
}