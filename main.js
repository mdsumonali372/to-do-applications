let count = 0;

document.getElementById("add-task").addEventListener("click", function () {
  count++;
  const inputFieldValue = document.getElementById("input-field").value;
  document.getElementById("input-field").value = "";
  const contentContainerList = document.getElementById("content-container");

  const tr = document.createElement("tr");

  tr.innerHTML = ` 

<th>${count}</th>
<td>${inputFieldValue}</td>
<td><button class="btn btn-primary deleteBtn">Delete</button></td>

`;
  contentContainerList.appendChild(tr);

  const deleteBtn = document.getElementsByClassName("deleteBtn");

  for (const deleteElement of deleteBtn) {
    deleteElement.addEventListener("click", function (event) {
      event.target.parentNode.parentNode.style.display = "none";
    });
  }
});
