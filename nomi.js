// function addtask(){

//     const newtask = document.createElement('li')
//     const tasklist = document.getElementById('tasklist')
//     tasklist.appendChild(newtask)
//     newtask.textContent = document.getElementById('inputTask').value
//      document.getElementById('inputTask').value = ""
//      deleteTask(newTask)

// }


// function deleteTask(newTask)
// {

//     const deleteBtn  = document.createElement('button')
//     deleteBtn.textContent  = "Delete"

//     newtask.appendChild(deleteBtn)
//    deleteBtn.onclick = function (){
//     newTask.remove();
//    }
// }
function addtask() {
  const newtask = document.createElement('li');
  const tasklist = document.getElementById('tasklist');

  newtask.textContent = document.getElementById('inputTask').value;

  tasklist.appendChild(newtask);

  document.getElementById('inputTask').value = "";

  deleteTask(newtask); // ✅ bas yahan variable sahi pass karna hai
}

function deleteTask(newtask) {
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = "Delete";

  newtask.appendChild(deleteBtn);

  deleteBtn.onclick = function () {
    newtask.remove();
  }
}

