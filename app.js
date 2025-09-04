/* Tarefas dos meninos - app.js
   Simple client-side app using localStorage. 
   - Shows tasks for the current weekday
   - Allows status change, add, edit, delete with options to apply to multiple days
*/

const WEEK_DAYS = ["Domingo","Segunda-feira","Terça-feira","Quarta-feira","Quinta-feira","Sexta-feira","Sábado"];
const STORAGE_KEY = "tarefas_meninos_data_v1";

const initialData = {
  "Daniel":{
    "Segunda-feira":["Arrumar a cama","Arrumar mochila","Arrumar lancheira","Para-casa","Lavar vasilhas","Organizar Sala/Quarto/Cozinha","Esvaziar lancheira"],
    "Terça-feira":["Arrumar a cama","Arrumar mochila","Arrumar mochila esporte","Arrumar lancheira","Para-casa","Lavar vasilhas","Organizar Sala/Quarto/Cozinha","Aspirar a casa","Esvaziar lancheira"],
    "Quarta-feira":["Arrumar a cama","Arrumar mochila","Arrumar lancheira","Para-casa","Lavar vasilhas","Organizar Sala/Quarto/Cozinha"],
    "Quinta-feira":["Arrumar a cama","Arrumar mochila","Arrumar mochila esporte","Arrumar lancheira","Para-casa","Lavar vasilhas","Organizar Sala/Quarto/Cozinha","Esvaziar lancheira"],
    "Sexta-feira":["Arrumar a cama","Arrumar mochila","Arrumar mochila esporte","Arrumar lancheira","Para-casa","Lavar vasilhas","Organizar Sala/Quarto/Cozinha","Esvaziar lancheira"],
    "Sábado":["Arrumar a cama","Arrumar mochila","Arrumar mochila esporte","Arrumar lancheira","Para-casa","Lavar vasilhas","Organizar Sala/Quarto/Cozinha","Ajudar colocar/tirar roupa do varal","Lavar tênis"],
    "Domingo":["Arrumar a cama","Arrumar mochila","Arrumar mochila esporte","Arrumar lancheira","Para-casa","Lavar vasilhas","Organizar Sala/Quarto/Cozinha","Ajudar colocar/tirar roupa do varal","Lavar tênis"]
  },
  "Lucas":{
    "Segunda-feira":["Arrumar a cama","Arrumar mochila","Arrumar lancheira","Para-casa","Lavar vasilhas","Organizar Sala/Quarto/Cozinha","Esvaziar lancheira"],
    "Terça-feira":["Arrumar a cama","Arrumar mochila","Arrumar mochila esporte","Arrumar lancheira","Para-casa","Lavar vasilhas","Organizar Sala/Quarto/Cozinha","Esvaziar lancheira"],
    "Quarta-feira":["Arrumar a cama","Arrumar mochila","Arrumar lancheira","Para-casa","Lavar vasilhas","Organizar Sala/Quarto/Cozinha"],
    "Quinta-feira":["Arrumar a cama","Arrumar mochila","Arrumar mochila esporte","Arrumar lancheira","Para-casa","Lavar vasilhas","Organizar Sala/Quarto/Cozinha","Esvaziar lancheira"],
    "Sexta-feira":["Arrumar a cama","Arrumar mochila","Arrumar mochila esporte","Arrumar lancheira","Para-casa","Lavar vasilhas","Organizar Sala/Quarto/Cozinha","Esvaziar lancheira"],
    "Sábado":["Arrumar a cama","Arrumar mochila","Arrumar mochila esporte","Arrumar lancheira","Para-casa","Lavar vasilhas","Organizar Sala/Quarto/Cozinha","Ajudar colocar/tirar roupa do varal","Lavar tênis"],
    "Domingo":["Arrumar a cama","Arrumar mochila","Arrumar mochila esporte","Arrumar lancheira","Para-casa","Lavar vasilhas","Organizar Sala/Quarto/Cozinha","Ajudar colocar/tirar roupa do varal","Lavar tênis"]
  }
};

// structure: { kid: { day: [ {id, title, status}] } }
let data = loadData();

function loadData(){
  const raw = localStorage.getItem(STORAGE_KEY);
  if(raw){
    try{ return JSON.parse(raw); }catch(e){}
  }
  // Build structured data from initial lists
  const structured = {};
  for(const kid of Object.keys(initialData)){
    structured[kid] = {};
    for(const day of Object.keys(initialData[kid])){
      structured[kid][day] = initialData[kid][day].map((t,i)=>({id: `${kid}_${day}_${i}`, title:t, status:"Pendente"}));
    }
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(structured));
  return structured;
}

function saveData(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); }

const kidSelect = document.getElementById("kidSelect");
const tasksTbody = document.querySelector("#tasksTable tbody");
const dateLabel = document.getElementById("dateLabel");
const addTaskBtn = document.getElementById("addTaskBtn");
const resetBtn = document.getElementById("resetBtn");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const modalCancel = document.getElementById("modalCancel");
const modalConfirm = document.getElementById("modalConfirm");

let currentKid = kidSelect.value;
let currentWeekdayName = getWeekdayName(new Date());

function getWeekdayName(date){ return WEEK_DAYS[date.getDay()]; }

function updateDateLabel(){
  const now = new Date();
  dateLabel.textContent = `${currentWeekdayName} • ${now.toLocaleDateString()}`;
}

function render(){
  tasksTbody.innerHTML = "";
  updateDateLabel();
  const tasks = (data[currentKid] && data[currentKid][currentWeekdayName]) || [];
  tasks.forEach(task=>{
    const tr = document.createElement("tr");
    const tdTitle = document.createElement("td");
    tdTitle.className = "task-title";
    tdTitle.textContent = task.title;

    const tdStatus = document.createElement("td");
    tdStatus.className = "task-status";
    const span = document.createElement("span");
    span.className = "status-badge " + statusClass(task.status);
    span.textContent = task.status;
    tdStatus.appendChild(span);

    const tdActions = document.createElement("td");
    tdActions.className = "task-actions";

    const btnMenu = document.createElement("button");
    btnMenu.textContent = "Abrir";
    btnMenu.addEventListener("click", ()=>openActionMenu(task));
    tdActions.appendChild(btnMenu);

    tr.appendChild(tdTitle);
    tr.appendChild(tdStatus);
    tr.appendChild(tdActions);
    tasksTbody.appendChild(tr);
  });
}

function statusClass(status){
  if(status==="Pendente") return "status-pendente";
  if(status==="Concluída"||status==="Concluida") return "status-concluida";
  if(status==="Não realizada"||status==="Nao realizada"||status==="Não realizada") return "status-nao";
  return "status-pendente";
}

function openActionMenu(task){
  // build modal with options
  modalTitle.textContent = "Ações: " + task.title;
  modalBody.innerHTML = "";
  const options = [
    {k:"Concluída", t:"Marcar como Concluída"},
    {k:"Não realizada", t:"Marcar como Não realizada"},
    {k:"Pendente", t:"Marcar como Pendente"},
    {k:"Editar", t:"Editar tarefa"},
    {k:"Adicionar", t:"Adicionar nova tarefa neste dia"},
    {k:"Excluir", t:"Excluir tarefa"}
  ];
  options.forEach(opt=>{
    const b = document.createElement("button");
    b.textContent = opt.t;
    b.style.display="block";
    b.style.margin="6px 0";
    b.addEventListener("click", ()=>{
      if(opt.k==="Editar") openEditModal(task);
      else if(opt.k==="Adicionar") openAddModal();
      else if(opt.k==="Excluir") openDeleteModal(task);
      else { changeStatus(task, opt.k); closeModal(); }
    });
    modalBody.appendChild(b);
  });
  showModal(()=>{},()=>{closeModal()});
}

function changeStatus(task, newStatus){
  const tasks = data[currentKid][currentWeekdayName];
  const idx = tasks.findIndex(t=>t.id===task.id);
  if(idx>-1){ tasks[idx].status = newStatus; saveData(); render(); }
}

function openEditModal(task){
  modalTitle.textContent = "Editar tarefa";
  modalBody.innerHTML = `<label>Descrição</label><input id="editInput" type="text" value="${escapeHtml(task.title)}" />`;
  showModal(closeModal, ()=>{
    const v = document.getElementById("editInput").value.trim();
    if(!v) return alert("Descrição não pode ser vazia");
    const tasks = data[currentKid][currentWeekdayName];
    const idx = tasks.findIndex(t=>t.id===task.id);
    if(idx>-1){ tasks[idx].title = v; saveData(); render(); }
    closeModal();
  });
}

function openAddModal(){
  modalTitle.textContent = "Adicionar nova tarefa";
  modalBody.innerHTML = `<label>Descrição</label><input id="newTaskInput" type="text" placeholder="Ex: Limpar mesa" /><label>Adicionar também para:</label><div id="daysChecks" class="days-grid"></div>`;
  // add day checkboxes
  WEEK_DAYS.forEach(d=>{
    const div = document.createElement("div");
    div.className="day-checkbox";
    const cb = document.createElement("input");
    cb.type="checkbox";
    cb.value=d;
    if(d===currentWeekdayName) cb.checked = true;
    const lbl = document.createElement("label");
    lbl.textContent = d;
    div.appendChild(cb); div.appendChild(lbl);
    document.getElementById("daysChecks").appendChild(div);
  });
  showModal(closeModal, ()=>{
    const v = document.getElementById("newTaskInput").value.trim();
    if(!v) return alert("Descrição não pode ser vazia");
    const checked = Array.from(document.querySelectorAll("#daysChecks input[type=checkbox]:checked")).map(c=>c.value);
    if(checked.length===0) return alert("Selecione ao menos um dia");
    // create entries for selected days for current kid
    checked.forEach(day=>{
      if(!data[currentKid][day]) data[currentKid][day]=[];
      const id = `${currentKid}_${day}_${Date.now()}_${Math.random().toString(36).slice(2,7)}`;
      data[currentKid][day].push({id, title:v, status:"Pendente"});
    });
    saveData(); render(); closeModal();
  });
}

function openDeleteModal(task){
  modalTitle.textContent = "Excluir tarefa";
  modalBody.innerHTML = `<p>Deseja excluir <strong>${escapeHtml(task.title)}</strong> deste dia?</p>
  <p>Remover permanentemente também para outros dias?</p>
  <div id="deleteDays" class="days-grid"></div>`;
  WEEK_DAYS.forEach(d=>{
    const div = document.createElement("div");
    div.className="day-checkbox";
    const cb = document.createElement("input");
    cb.type="checkbox";
    cb.value=d;
    if(d===currentWeekdayName) cb.checked = false;
    const lbl = document.createElement("label");
    lbl.textContent = d;
    div.appendChild(cb); div.appendChild(lbl);
    document.getElementById("deleteDays").appendChild(div);
  });
  showModal(closeModal, ()=>{
    // Always remove from current day occurrence
    let tasks = data[currentKid][currentWeekdayName];
    data[currentKid][currentWeekdayName] = tasks.filter(t=>t.id!==task.id);
    // also remove from selected days permanently
    const checked = Array.from(document.querySelectorAll("#deleteDays input[type=checkbox]:checked")).map(c=>c.value);
    checked.forEach(day=>{
      if(!data[currentKid][day]) return;
      data[currentKid][day] = data[currentKid][day].filter(t=>t.title !== task.title);
    });
    saveData(); render(); closeModal();
  });
}

function escapeHtml(s){ return s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"); }

function showModal(onCancel, onConfirm){
  modal.classList.remove("hidden");
  modalCancel.onclick = ()=>{ onCancel(); closeModal(); };
  modalConfirm.onclick = ()=>{ onConfirm(); };
}

function closeModal(){ modal.classList.add("hidden"); modalBody.innerHTML=""; modalTitle.textContent=""; modalCancel.onclick = null; modalConfirm.onclick = null; }

kidSelect.addEventListener("change", ()=>{
  currentKid = kidSelect.value;
  render();
});

addTaskBtn.addEventListener("click", openAddModal);
resetBtn.addEventListener("click", ()=>{
  if(confirm("Deseja resetar os dados locais para o estado inicial? Isso sobrescreverá as alterações locais.")){
    localStorage.removeItem(STORAGE_KEY);
    data = loadData();
    render();
  }
});

// auto-update when day changes (simple check every minute)
setInterval(()=>{
  const newDay = getWeekdayName(new Date());
  if(newDay !== currentWeekdayName){
    currentWeekdayName = newDay;
    render();
  }
}, 60*1000);

updateDateLabel();
render();
