function postJob(){

const job={
work:document.getElementById("work").value,
laborers:document.getElementById("laborers").value,
location:document.getElementById("location").value
}

fetch("/postJob",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(job)
})

.then(res=>res.json())
.then(data=>{
alert(data.message)
})

}

function loadJobs(){

fetch("/jobs")
.then(res=>res.json())
.then(data=>{

let container=document.getElementById("jobs")

container.innerHTML=""

data.forEach(job=>{

let div=document.createElement("div")

div.innerHTML=`
<p>Work: ${job.work}</p>
<p>Laborers: ${job.laborers}</p>
<p>Location: ${job.location}</p>
<hr>
`

container.appendChild(div)

})

})

}