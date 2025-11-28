const cl = console.log;


const postform = document.getElementById('postform')
const addbtn = document.getElementById('addbtn')
const updatebtn = document.getElementById('updatebtn')
const userId = document.getElementById('userId')
const content = document.getElementById('content')
const title = document.getElementById('title')
const postcontainer = document.getElementById('postcontainer')


let BASE_URL = `https://jsonplaceholder.typicode.com`;
let POST_URL = `${BASE_URL}/posts`

function snackBar(title, icon) {
    swal.fire({
        title,
        icon,
        timer: 2500
    })
}

function templating(arr) {

    let result = ""

    arr.forEach(post => {
        result += ` <div class="card mb-4" id="${post.id}">
                    <div class="card-header">
                        <h3>${post.title}</h3>
                    </div>
                    <div class="card-body">
                        <p>${post.body}</p>
                    </div>
                    <div class="card-footer d-flex justify-content-between">
                        <button class="btn btn-sm btn-outline-primary" onclick="onedit(this)">edit</button>
                        <button class="btn btn-sm btn-outline-danger" onclick="onremove(this)">remove</button>
                    </div>
                </div>`
    });

    postcontainer.innerHTML = result
}




function fetchallpost() {

    let xhr = new XMLHttpRequest();
    xhr.open("GET", POST_URL)

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            let res = JSON.parse(xhr.response)
            templating(res)
        }
    }
    xhr.send(null)
}
fetchallpost()



function onsubmitpost(eve) {
    eve.preventDefault();
    let postobj = {
        title: title.value,
        content: content.value,
        userId: userId.value,
    }
    cl(postobj)
    this.reset()
    let xhr = new XMLHttpRequest();
    xhr.open("POST", POST_URL)

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            let data = JSON.parse(xhr.response)

            let card = document.createElement('div');
            card.className = 'card shadow p-3 mb-5 bg-white rounded';
            card.id = data.id;

            card.innerHTML = `
                <div class="card-header">
                    <h3>${postobj.title}</h3>
                </div>
                <div class="card-body">
                    <p>${postobj.content}</p>  
                </div>
                <div class="card-footer d-flex justify-content-between">
                    <button class="btn btn-sm btn-outline-primary" onclick="onedit(this)">edit</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="onremove(this)">remove</button>
                </div>`
            postcontainer.append(card)
            snackBar("post Added!!", "success")
        }
    }
    xhr.send(JSON.stringify(postobj))
}




function onedit(ele) {
    let editedid = ele.closest('.card').id;
    localStorage.setItem("editedid", editedid)

    let EDITED_URL = `${POST_URL}/${editedid}`
    let xhr = new XMLHttpRequest();
    xhr.open("GET", EDITED_URL)

    xhr.onload = function () {

        if (xhr.status >= 200 && xhr.status < 300) {

            let res = JSON.parse(xhr.response)
            title.value = res.title;
            content.value = res.body;
            userId.value = res.userId;

            addbtn.classList.add("d-none")
            updatebtn.classList.remove("d-none")
        }
    }
    xhr.send(null)
}

function onremove(ele) {
    let removeid = ele.closest(".card").id;

    let REMOVE_URL = `${POST_URL}/${removeid}`

    let xhr = new XMLHttpRequest()

    xhr.open("DELETE", REMOVE_URL)

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            ele.closest(".card").remove()
            snackBar("Your card update succesfully", "SUCCESS")
        }
    }
    xhr.send(null)
}



function onupdate() {
   let  updateid = localStorage.getItem("editedid")
    let UPDATE_URL = `${POST_URL}/${updateid}`

    let updatedobj = {
        title: title.value,
        content: content.value,
        userId: userId.value,
    }

    let xhr = new XMLHttpRequest();
    xhr.open("PUT", UPDATE_URL)

    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            let res = JSON.parse(xhr.response)
            let card = document.getElementById(updateid);
            card.querySelector('.card-header h3').innerHTML = updatedobj.title;

            card.querySelector('.card-body p').innerHTML = updatedobj.body;

            addbtn.classList.remove('d-none');
            updatebtn.classList.add('d-none');

            snackBar("post is Removed successfully!!!", "success")
        }
    }

    xhr.send(JSON.stringify(updatedobj))
}
updatebtn.addEventListener("click", onupdate)
postform.addEventListener("submit", onsubmitpost)





