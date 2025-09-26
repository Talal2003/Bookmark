const bookmarkForm = document.querySelector(".bookmark-form");
const inputs = Array.from(document.querySelectorAll(".form-control"));
const sitesData = document.querySelector(".sites-data");
const addBtn = document.querySelector(".add-btn");
const updateBtn = document.querySelector(".update-btn");
const clearBtn = document.querySelector(".clear-btn");
const searchInput = document.querySelector(".search-input");
const textDanger = document.querySelectorAll(".text-danger");
let sites = JSON.parse(localStorage.getItem("sites") || "[]");
let currentIndex = 0;

const validateSiteName = ()=> {
    const regex = /^[A-Za-z0-9 ]{3,30}$/;
    if(!regex.test(inputs[0].value)) {
        inputs[0].classList.remove("is-valid");
        inputs[0].classList.add("is-invalid");
        textDanger[0].textContent="Site name must be 3–30 characters (letters, numbers, spaces)";
        return false;
    } else {
        inputs[0].classList.remove("is-invalid");
        inputs[0].classList.add("is-valid");
        textDanger[0].textContent="";
        return true;
    }
}
inputs[0].addEventListener("input",validateSiteName);

const validateSiteURL = ()=> {
    const regex = /^(?!\s*$).+/;
    if (!regex.test(inputs[1].value)) {
        inputs[1].classList.remove("is-valid");
        inputs[1].classList.add("is-invalid");
        textDanger[1].textContent = "Site URL cannot be empty";
        return false;
    } else {
        inputs[1].classList.remove("is-invalid");
        inputs[1].classList.add("is-valid");
        textDanger[1].textContent = "";
        return true;
    }
}
inputs[1].addEventListener("input",validateSiteURL);

const validateUserEmail = ()=> {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if(!regex.test(inputs[2].value)) {
        inputs[2].classList.remove("is-valid");
        inputs[2].classList.add("is-invalid");
        textDanger[2].textContent="Enter a valid email";
        return false;
    } else {
        inputs[2].classList.remove("is-invalid");
        inputs[2].classList.add("is-valid");
        textDanger[2].textContent="";
        return true;
    }
}
inputs[2].addEventListener("input",validateUserEmail);

const validateUserPassword = ()=> {
    const regex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if(!regex.test(inputs[3].value)) {
        inputs[3].classList.remove("is-valid");
        inputs[3].classList.add("is-invalid");
        textDanger[3].textContent = "Password must be at least 8 characters, include one uppercase letter and one number";
        return false;
    } else {
        inputs[3].classList.remove("is-invalid");
        inputs[3].classList.add("is-valid");
        textDanger[3].textContent="";
        return true;
    }
}
inputs[3].addEventListener("input",validateUserPassword);

const addToLocalStorage = ()=> {
    bookmarkForm.addEventListener("submit", (e)=>{
        e.preventDefault();

        let isValid = true;
        if (!validateSiteName() || !validateSiteURL() || !validateUserEmail() || !validateUserPassword()) {
            isValid = false;
        }
        if(isValid == false) return;

        const site = {
            siteName:inputs[0].value,
            siteURL:inputs[1].value,
            userEmail:inputs[2].value,
            userPassword:inputs[3].value,
        }

        sites.push(site);
        localStorage.setItem("sites",JSON.stringify(sites));
        bookmarkForm.reset();
        showData();
    });
}
addToLocalStorage();

const clearLocalStorage = ()=> {
    clearBtn.addEventListener("click", ()=> {
        localStorage.clear();
        sites = [];
        showData();
    });
}
clearLocalStorage();

const removeBookMark = (index) => {
    sites.splice(index,1);
    localStorage.setItem("sites",JSON.stringify(sites));
    showData();
}

const editBookMark = (index)=> {
    currentIndex = index;

    document.getElementById('siteName').value = sites[index].siteName;
    document.getElementById('siteURL').value = sites[index].siteURL;
    document.getElementById('userEmail').value = sites[index].userEmail;
    document.getElementById('userPassword').value = sites[index].userPassword;

    addBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");
}

const updateBookMark = ()=> {
    updateBtn.addEventListener("click", ()=>{
        let isValid = true;
        if (!validateSiteName() || !validateSiteURL() || !validateUserEmail() || !validateUserPassword()) {
            isValid = false;
        }
        if(isValid == false) return;

        const site = {
            siteName:inputs[0].value,
            siteURL:inputs[1].value,
            userEmail:inputs[2].value,
            userPassword:inputs[3].value,
        }
        sites.splice(currentIndex,1,site)
        localStorage.setItem("sites",JSON.stringify(sites));
        bookmarkForm.reset();
        showData();
        currentIndex = 0;
        addBtn.classList.remove("d-none");
        updateBtn.classList.add("d-none");
    })
}
updateBookMark();

const showData = ()=> {
    sitesData.innerHTML = sites.map((site, index)=>{
        return `<tr>
            <th scope="row">${index+1}</th>
            <td>${site.siteName}</td>
            <td>${site.siteURL}</td>
            <td>${site.userEmail}</td>
            <td>${site.userPassword}</td>
            <td>
                <div class="d-flex gap-3">
                    <button class="btn btn-outline-info" onclick='editBookMark(${index})'>Edit</button>
                    <button class="btn btn-outline-danger" onclick='removeBookMark(${index})'>Remove</button>
                </div>
            </td>
        </tr>`
    }).join(` `);
}
showData();

const searchSiteName = ()=> {
    searchInput.addEventListener("input",()=> {
        const filterText = searchInput.value.toLowerCase();
        const filteredSites = sites.filter((site)=>{
            return site.siteName.toLowerCase().includes(filterText);
        });
            sitesData.innerHTML = filteredSites.map((site, index)=>{
            return `<tr>
                <th scope="row">${index+1}</th>
                <td>${site.siteName}</td>
                <td>${site.siteURL}</td>
                <td>${site.userEmail}</td>
                <td>${site.userPassword}</td>
                <td>
                    <div class="d-flex gap-3">
                        <button class="btn btn-outline-info" onclick='editBookMark(${index})'>Edit</button>
                        <button class="btn btn-outline-danger" onclick='removeBookMark(${index})'>Remove</button>
                    </div>
                </td>
            </tr>`
        }).join(` `);
    });
}
searchSiteName();