const recordsList = document.querySelector("#recordsList");
const submitBtn = document.querySelector("#submit");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const rollnoInput = document.querySelector("#rollno");
const marksInput = document.querySelector("#marks");
const branchInput = document.querySelector("#branch");

let editingCard = null;

function clearInputs() {
  nameInput.value = "";
  emailInput.value = "";
  rollnoInput.value = "";
  marksInput.value = "";
  branchInput.value = "";
}

submitBtn.addEventListener("click", function () {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const rollno = rollnoInput.value.trim();
  const marks = marksInput.value.trim();
  const branch = branchInput.value.trim();

  if (!name || !email || !rollno || !marks || !branch) {
    alert("Please fill in all fields.");
    return;
  }

  if (editingCard) {
    editingCard.dataset.name = name;
    editingCard.dataset.email = email;
    editingCard.dataset.rollno = rollno;
    editingCard.dataset.marks = marks;
    editingCard.dataset.branch = branch;

    editingCard.querySelector(".info").innerHTML = `
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Roll No:</strong> ${rollno}</p>
      <p><strong>Marks:</strong> ${marks}</p>
      <p><strong>Branch:</strong> ${branch}</p>
    `;

    editingCard = null;
    submitBtn.textContent = "Add Student";
    clearInputs();
    return;
  }

  const emptyMsg = document.querySelector("#emptyMsg");
  if (emptyMsg) {
    emptyMsg.remove();
  }

  const card = document.createElement("div");
  card.classList.add("record-card");
  card.dataset.name = name;
  card.dataset.email = email;
  card.dataset.rollno = rollno;
  card.dataset.marks = marks;
  card.dataset.branch = branch;

  card.innerHTML = `
    <div class="info">
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Roll No:</strong> ${rollno}</p>
      <p><strong>Marks:</strong> ${marks}</p>
      <p><strong>Branch:</strong> ${branch}</p>
    </div>
    <div class="card-actions">
      <button class="edit-btn" type="button">Edit</button>
      <button class="delete-btn" type="button">Delete</button>
    </div>
  `;

  card.querySelector(".edit-btn").addEventListener("click", function () {
    nameInput.value = card.dataset.name;
    emailInput.value = card.dataset.email;
    rollnoInput.value = card.dataset.rollno;
    marksInput.value = card.dataset.marks;
    branchInput.value = card.dataset.branch;

    editingCard = card;
    submitBtn.textContent = "Save Changes";
    nameInput.focus();
  });

  card.querySelector(".delete-btn").addEventListener("click", function () {
    if (editingCard === card) {
      editingCard = null;
      submitBtn.textContent = "Add Student";
      clearInputs();
    }
    card.remove();
  });

  recordsList.appendChild(card);
  clearInputs();
});