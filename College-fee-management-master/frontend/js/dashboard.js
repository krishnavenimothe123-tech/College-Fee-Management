// ========================================
// CAMPUSPAY DASHBOARD
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    loadDashboard();

});


// ========================================
// LOAD DASHBOARD
// ========================================

function loadDashboard() {

    // Get students
    const students =
        JSON.parse(
            localStorage.getItem("campuspay_students")
        ) || [];


    // Get payments
    const payments =
        JSON.parse(
            localStorage.getItem("campuspay_payments")
        ) || [];


    // Get fees
    const fees =
        JSON.parse(
            localStorage.getItem("campuspay_fees")
        ) || [];


    // ========================================
    // TOTAL STUDENTS
    // ========================================

    const totalStudents =
        document.getElementById("totalStudents");

    if (totalStudents) {

        totalStudents.innerText =
            students.length;

    }


    // ========================================
    // TOTAL FEES
    // ========================================

    let totalFees = 0;

    fees.forEach(function (fee) {

        totalFees +=
            Number(fee.totalFee) || 0;

    });


    const totalFeesElement =
        document.getElementById("totalFees");

    if (totalFeesElement) {

        totalFeesElement.innerText =
            "₹" + totalFees.toLocaleString("en-IN");

    }


    // ========================================
    // TOTAL COLLECTION
    // ========================================

    let totalCollected = 0;

    payments.forEach(function (payment) {

        totalCollected +=
            Number(payment.amount) || 0;

    });


    const totalCollectedElement =
        document.getElementById("totalCollected");

    if (totalCollectedElement) {

        totalCollectedElement.innerText =
            "₹" +
            totalCollected.toLocaleString("en-IN");

    }


    // ========================================
    // PENDING FEES
    // ========================================

    const pendingFees =
        totalFees - totalCollected;


    const pendingFeesElement =
        document.getElementById("pendingFees");

    if (pendingFeesElement) {

        pendingFeesElement.innerText =
            "₹" +
            Math.max(
                pendingFees,
                0
            ).toLocaleString("en-IN");

    }


    // ========================================
    // RECENT PAYMENTS
    // ========================================

    displayRecentPayments(payments);


    // ========================================
    // RECENT STUDENTS
    // ========================================

    displayRecentStudents(students);

}


// ========================================
// RECENT PAYMENTS
// ========================================

function displayRecentPayments(payments) {

    const container =
        document.getElementById(
            "recentPayments"
        );


    if (!container) return;


    container.innerHTML = "";


    if (payments.length === 0) {

        container.innerHTML = `
            <div class="empty-dashboard">
                No payments recorded yet.
            </div>
        `;

        return;

    }


    const recentPayments =
        payments.slice(-5).reverse();


    recentPayments.forEach(function (payment) {

        const row =
            document.createElement("div");


        row.className =
            "recent-payment-row";


        row.innerHTML = `

            <div class="payment-info">

                <div class="payment-icon">

                    <i class="fa-solid fa-receipt"></i>

                </div>

                <div>

                    <strong>
                        ${payment.studentName || "Student"}
                    </strong>

                    <small>
                        ${payment.paymentDate || ""}
                    </small>

                </div>

            </div>


            <div class="payment-amount">

                ₹${Number(payment.amount || 0)
                    .toLocaleString("en-IN")}

            </div>

        `;


        container.appendChild(row);

    });

}


// ========================================
// RECENT STUDENTS
// ========================================

function displayRecentStudents(students) {

    const container =
        document.getElementById(
            "recentStudents"
        );


    if (!container) return;


    container.innerHTML = "";


    if (students.length === 0) {

        container.innerHTML = `
            <div class="empty-dashboard">
                No students added yet.
            </div>
        `;

        return;

    }


    const recentStudents =
        students.slice(-5).reverse();


    recentStudents.forEach(function (student) {

        const row =
            document.createElement("div");


        row.className =
            "recent-student-row";


        row.innerHTML = `

            <div class="student-avatar">

                ${student.name
                    ? student.name
                        .charAt(0)
                        .toUpperCase()
                    : "S"}

            </div>


            <div class="student-info">

                <strong>
                    ${student.name}
                </strong>

                <small>
                    ${student.roll}
                </small>

            </div>


            <div class="student-department">

                ${student.department}

            </div>

        `;


        container.appendChild(row);

    });

}