let photo = "";

navigator.mediaDevices.getUserMedia({ video:true })
.then(stream=>{
    document.getElementById("video").srcObject = stream;
});

function capture(){

    let video = document.getElementById("video");
    let canvas = document.getElementById("canvas");

    canvas.width = 200;
    canvas.height = 150;

    let ctx = canvas.getContext("2d");
    ctx.drawImage(video,0,0,200,150);

    photo = canvas.toDataURL("image/png");

    alert("Photo captured");
}

function add(){

    let name = document.getElementById("name").value;

    fetch("/add",{
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ name, photo })
    }).then(()=>load());
}

function load(){

    fetch("/users")
    .then(res=>res.json())
    .then(data=>{

        let table = document.getElementById("table");
        table.innerHTML="";

        data.forEach(u=>{

            table.innerHTML += `
            <tr>
                <td>${u.name}</td>
                <td><img src="${u.photo}"></td>
                <td>${u.checkin || "-"}</td>
                <td>${u.checkout || "-"}</td>
                <td>
                    <button onclick="checkin(${u.id})">In</button>
                    <button onclick="checkout(${u.id})">Out</button>
                    <button onclick="del(${u.id})">Delete</button>
                </td>
            </tr>
            `;
        });

    });
}

function checkin(id){
    fetch("/checkin",{
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ id, time:new Date().toLocaleString() })
    }).then(()=>load());
}

function checkout(id){
    fetch("/checkout",{
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ id, time:new Date().toLocaleString() })
    }).then(()=>load());
}

function del(id){
    fetch("/delete/"+id,{ method:"DELETE" })
    .then(()=>load());
}

load();