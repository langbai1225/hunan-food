function addRow() {
    var table = document.getElementById("table");
    var length = table.rows.length;
    var newRow = table.insertRow(length);
    console.log(newRow);
    newRow.innerHTML = "<td>新姓名</td><td>新联系方式</td><td><button onclick='deleteRow(this)'>删除</button></td>";
}