// UUID generator
const uuid = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = Math.random() * 16 | 0
        const v = c === 'x' ? r : (r & 0x3 | 0x8)
        return v.toString(16)
    })
}


let studentArr = []


const form = document.getElementById('form')
const fname = document.getElementById('fname')
const lname = document.getElementById('lname')
const email = document.getElementById('email')
const contact = document.getElementById('contact')
const container1 = document.getElementById('container11')
const updateBtn = document.getElementById('updtbtn')


let editid = null


function onsubmit(e){
    e.preventDefault()

    let obj = {
        fname: fname.value,
        lname: lname.value,
        email: email.value,
        contact: contact.value,
        id: uuid()
    }

    studentArr.push(obj)
    templating()
    form.reset()
}



function templating(){
    let result = ''

    studentArr.forEach(a=>{
        result += `
        <tr id="${a.id}">
            <td>${a.fname}</td>
            <td>${a.lname}</td>
            <td>${a.email}</td>
            <td>${a.contact}</td>
            <td><button class="btn btn-sm btn-primary" onclick="onedit(this)">Edit</button></td>
            <td><button class="btn btn-sm btn-danger"   onclick="onremove(this)">Remove</button></td>
        </tr>`
    })

    container1.innerHTML = result
}



function onremove(ele){
    let id = ele.closest('tr').id

    let index = studentArr.findIndex(a => a.id === id)
    studentArr.splice(index,1)

    templating()
}


function onedit(ele){
    editid = ele.closest('tr').id

    let obj = studentArr.find(a => a.id === editid)

    fname.value = obj.fname
    lname.value = obj.lname
    email.value = obj.email
    contact.value = obj.contact
}


function onupdate(){
    let index = studentArr.findIndex(a => a.id === editid)

    studentArr[index] = {
        fname: fname.value,
        lname: lname.value,
        email: email.value,
        contact: contact.value,
        id: editid
    }

    templating()
    form.reset()
    editid = null
}



form.addEventListener('submit', onsubmit)
updateBtn.addEventListener('click', onupdate)