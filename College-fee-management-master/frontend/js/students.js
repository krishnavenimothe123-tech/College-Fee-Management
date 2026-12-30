// ========================================
// CAMPUSPAY STUDENTS MANAGEMENT
// ========================================

// Get students from localStorage
let students = JSON.parse(
    localStorage.getItem("campuspay_students")
) || [];


// Save students to localStorage
function saveStudents() {

    localStorage.setItem(
        "campuspay_students",
        JSON.stringify(students)
    );

}


// ========================================
// DISPLAY STUDENTS
// ========================================

function displayStudents() {

    const tableBody =
        document.getElementById("studentTableBody");

    if (!tableBody) return;

    tableBody.innerHTML = "";

    if (students.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align:center;padding:30px;">
                    No students found
                </td>
            </tr>
        `;

        return;
    }


    students.forEach(function(student, index) {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>
                ${student.id}
            </td>

            <td>
                <strong>${student.name}</strong>
            </td>

            <td>
                ${student.roll}
            </td>

            <td>
                ${student.email}
            </td>

            <td>
                ${student.phone}
            </td>

            <td>
                ${student.department}
            </td>

            <td>
                ${student.year}
            </td>

            <td>

                <button
                    onclick="editStudent(${index})"
                    class="action-btn">

                    <i class="fa-solid fa-pen"></i>

                </button>


                <button
                    onclick="deleteStudent(${index})"
                    class="delete-btn">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>
        `;

        tableBody.appendChild(row);

    });

}


// ========================================
// ADD STUDENT
// ========================================

function addStudent() {

    const name =
        document.getElementById("studentName").value.trim();

    const roll =
        document.getElementById("rollNumber").value.trim();

    const email =
        document.getElementById("studentEmail").value.trim();

    const phone =
        document.getElementById("studentPhone").value.trim();

    const department =
        document.getElementById("studentDepartment").value;

    const year =
        document.getElementById("studentYear").value;


    // Validation

    if (
        name === "" ||
        roll === "" ||
        email === "" ||
        phone === "" ||
        department === "" ||
        year === ""
    ) {

        alert("Please fill all student details.");

        return;

    }


    // Check duplicate roll number

    const duplicate =
        students.some(function(student) {

            return student.roll === roll;

        });


    if (duplicate) {

        alert(
            "A student with this roll number already exists."
        );

        return;

    }


    // Generate student ID

    const studentNumber =
        String(students.length + 1).padStart(3, "0");


    const student = {

        id: "STU" + studentNumber,

        name: name,

        roll: roll,

        email: email,

        phone: phone,

        department: department,

        year: year

    };


    students.push(student);

    saveStudents();

    displayStudents();

    closeStudentModal();

    clearStudentForm();


    alert(
        "Student added successfully!"
    );

}


// ========================================
// DELETE STUDENT
// ========================================

function deleteStudent(index) {

    const student =
        students[index];


    const confirmDelete =
        confirm(
            `Are you sure you want to delete ${student.name}?`
        );


    if (!confirmDelete) {

        return;

    }


    students.splice(index, 1);

    saveStudents();

    displayStudents();


    alert(
        "Student deleted successfully."
    );

}


// ========================================
// EDIT STUDENT
// ========================================

function editStudent(index) {

    const student =
        students[index];


    document.getElementById("studentName").value =
        student.name;

    document.getElementById("rollNumber").value =
        student.roll;

    document.getElementById("studentEmail").value =
        student.email;

    document.getElementById("studentPhone").value =
        student.phone;

    document.getElementById("studentDepartment").value =
        student.department;

    document.getElementById("studentYear").value =
        student.year;


    document.getElementById("studentModal").style.display =
        "flex";


    document.getElementById("saveStudentButton").onclick =
        function() {

            updateStudent(index);

        };

}


// ========================================
// UPDATE STUDENT
// ========================================

function updateStudent(index) {

    const name =
        document.getElementById("studentName").value.trim();

    const roll =
        document.getElementById("rollNumber").value.trim();

    const email =
        document.getElementById("studentEmail").value.trim();

    const phone =
        document.getElementById("studentPhone").value.trim();

    const department =
        document.getElementById("studentDepartment").value;

    const year =
        document.getElementById("studentYear").value;


    if (
        name === "" ||
        roll === "" ||
        email === "" ||
        phone === "" ||
        department === "" ||
        year === ""
    ) {

        alert(
            "Please fill all student details."
        );

        return;

    }


    students[index].name =
        name;

    students[index].roll =
        roll;

    students[index].email =
        email;

    students[index].phone =
        phone;

    students[index].department =
        department;

    students[index].year =
        year;


    saveStudents();

    displayStudents();

    closeStudentModal();

    clearStudentForm();


    document.getElementById("saveStudentButton").onclick =
        addStudent;


    alert(
        "Student updated successfully!"
    );

}


// ========================================
// MODAL
// ========================================

function openStudentModal() {

    clearStudentForm();

    document.getElementById("studentModal").style.display =
        "flex";


    document.getElementById("saveStudentButton").onclick =
        addStudent;

}


function closeStudentModal() {

    document.getElementById("studentModal").style.display =
        "none";

}


// ========================================
// CLEAR FORM
// ========================================

function clearStudentForm() {

    document.getElementById("studentName").value = "";

    document.getElementById("rollNumber").value = "";

    document.getElementById("studentEmail").value = "";

    document.getElementById("studentPhone").value = "";

    document.getElementById("studentDepartment").value = "";

    document.getElementById("studentYear").value = "";

}


// ========================================
// SEARCH STUDENTS
// ========================================

function searchStudents() {

    const searchValue =
        document
            .getElementById("studentSearch")
            .value
            .toLowerCase();


    const rows =
        document.querySelectorAll(
            "#studentTableBody tr"
        );


    rows.forEach(function(row) {

        const text =
            row.innerText.toLowerCase();


        if (text.includes(searchValue)) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

}


// ========================================
// LOAD STUDENTS
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        displayStudents();

    }
);