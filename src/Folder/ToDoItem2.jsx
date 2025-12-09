function ToDoItem2() {
  let ToDoName = "Do HomeWork";
  let ToDoDate = "12/9/2025";
  return (
    <div class="row kg-row">
      <div class="col-6">{ToDoName}</div>
      <div class="col-4">{ToDoDate}</div>
      <div class="col-2">
        <button type="button" class="btn btn-danger kg-button">
          Danger
        </button>
      </div>
    </div>
  );
}
export default ToDoItem2;
