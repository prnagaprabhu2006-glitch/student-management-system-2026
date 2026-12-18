const SUPABASE_URL = "https://dayibftbucwklllvxhob.supabase.co";
const SUPABASE_KEY = "sb_publishable_PwL6CbKXU4CjC_dZ5MOkhA_3ORUf62h";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

const form = document.getElementById("studentForm");
const list = document.getElementById("studentList");
const search = document.getElementById("search");
const message = document.getElementById("message");

let students = [];

async function loadStudents() {
    const { data, error } = await db
        .from("students")
        .select("*")
        .order("id", { ascending: false });

    if (error) {
        message.textContent = error.message;
        return;
    }

    students = data;
    displayStudents(students);
}

function displayStudents(data) {
    list.innerHTML = "";

    data.forEach(s => {
        const row = document.createElement("tr");

        [s.id, s.name, s.register_no,
         s.department, s.email].forEach(value => {
            const td = document.createElement("td");
            td.textContent = value || "";
            row.appendChild(td);
        });

        const action = document.createElement("td");

        const del = document.createElement("button");
        del.textContent = "Delete";

        del.onclick = async () => {
            if (!confirm("Delete this student?")) return;

            const { error } = await db
                .from("students")
                .delete()
                .eq("id", s.id);

            if (error) {
                message.textContent = error.message;
                return;
            }

            message.textContent = "Student deleted!";
            loadStudents();
        };

        action.appendChild(del);
        row.appendChild(action);
        list.appendChild(row);
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        register_no: document.getElementById("register_no").value.trim(),
        department: document.getElementById("department").value.trim(),
        email: document.getElementById("email").value.trim()
    };

    const { error } = await db
        .from("students")
        .insert([student]);

    if (error) {
        message.textContent = error.message;
        return;
    }

    message.textContent = "Student added successfully!";
    form.reset();
    loadStudents();
});

search.addEventListener("input", () => {
    const value = search.value.toLowerCase();

    displayStudents(students.filter(s =>
        s.name.toLowerCase().includes(value) ||
        s.register_no.toLowerCase().includes(value)
    ));
});

loadStudents();
