const usersDiv = document.getElementById("users");
const loading = document.getElementById("loading");
const error = document.getElementById("error");
const search = document.getElementById("search");

let users = [];

async function fetchUsers() {

    loading.style.display = "block";
    error.textContent = "";

    try {

        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        if(!response.ok){
            throw new Error("Failed to fetch data");
        }

        users = await response.json();

        displayUsers(users);

    } catch(err){

        error.textContent = err.message;

    } finally{

        loading.style.display = "none";

    }
}

function displayUsers(data){

    usersDiv.innerHTML = "";

    data.forEach(user=>{

        usersDiv.innerHTML += `
        <div class="card">
            <h3>${user.name}</h3>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>City:</strong> ${user.address.city}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
        </div>
        `;

    });

}

search.addEventListener("keyup", ()=>{

    const value = search.value.toLowerCase();

    const filtered = users.filter(user =>
        user.name.toLowerCase().includes(value)
    );

    displayUsers(filtered);

});

fetchUsers();