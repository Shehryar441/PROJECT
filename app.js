const btn=document.querySelector('.add');
const studentList=document.getElementById('studentList');
console.log(studentList);

btn.addEventListener('click',()=>{
 let name=document.getElementById('name').value;
  let roll=document.getElementById('roll').value;
   let dept=document.getElementById('dept').value;
    let mark=document.getElementById('mark').value;
    if(name==="" || roll ==="" || dept==="" || mark=== ""){
        alert('please enter all field');
        return;
    }
    let row=document.createElement('tr');
    row.innerHTML=`
    <td>${name}</td>
    <td>${roll}</td>
    <td>${dept}</td>
    <td>${mark}</td>
    <td>
    <button class="dlt">Delete</button>
    </td>
    `;
 studentList.appendChild(row);

    row.querySelector(".dlt").addEventListener("click", () => {
        row.remove();
    });

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("dept").value = "";
    document.getElementById("mark").value = "";
});