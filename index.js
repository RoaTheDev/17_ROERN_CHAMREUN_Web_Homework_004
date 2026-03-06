const addDia = document.getElementById("add-dia");
const taskList = document.getElementById("tasks");

let tasks = [];

const priorityColors = {
    High: {on: "bg-red-500 border-red-500 text-white", off: "border-red-400 text-red-400"},
    Medium: {on: "bg-yellow-400 border-yellow-400 text-white", off: "border-yellow-400 text-yellow-400"},
    Low: {on: "bg-green-400 border-green-400 text-white", off: "border-green-400 text-green-400"},
};
const priorityColorsDisplay = {
    High: "text-red-500  ",
    Medium: "text-yellow-400  ",
    Low: "text-green-400 ",
};

const statusColors = {
    on: "bg-cyan-400 text-white",
    off: "text-cyan-500",
};

const closeDialog = () => {
    addDia.close();
    renderTasks();
}

const renderTasks = () => {
    taskList.innerHTML = "";
    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.className = "mt-3 bg-white w-full font-bold h-24 flex text-xl items-center px-10 rounded-tl-2xl rounded-br-2xl";
        li.innerHTML = `
      <span class="flex-2">${task.name}</span>
      <span class="flex-1 ${task.priority ? priorityColorsDisplay[task.priority] : ''}" >${task.priority}</span>
      <span class="flex-1">${task.status}</span>
      <div class="flex flex-1 items-center gap-5">
        <i class="size-8 text-indigo-600 cursor-pointer edit-btn" data-id="${task.id}"  data-lucide="pen-box"></i>
        <i class="size-8 text-red-500 cursor-pointer delete-btn" data-id="${task.id}" data-lucide="trash-2"></i>
      </div>`;
        taskList.appendChild(li);
    });
    lucide.createIcons();

    taskList.querySelectorAll(".edit-btn").forEach((btn) =>
        btn.addEventListener("click", () => openTaskDialog(Number(btn.dataset.id)))
    );
    taskList.querySelectorAll(".delete-btn").forEach((btn) =>
        btn.addEventListener("click", () => openDeleteDialog(Number(btn.dataset.id)))
    );
}

const openTaskDialog = (id = null) => {
    const task = id ? tasks.find((t) => t.id === id) : null;
    const isEdit = task !== null;

    addDia.innerHTML = `
    <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl shadow-2xl p-10 w-[520px]">

        <div class="flex justify-between items-center mb-8">
          <h2 class="font-bold text-2xl">${isEdit ? "Edit Task" : "Add Task"}</h2>
        
         ${!isEdit ? `<button class=" hover:text-red-600 " id="btn-close">
         <i data-lucide="x"></i>  
         </button>` : ""}

        </div>

        <div class="mb-6">
          <label class="block font-bold text-lg mb-2">Task</label>
          <input id="task-input" type="text" ${isEdit ? task.name : ""}
            placeholder="IDK"
            value="IDK" class="w-full border-2 border-cyan-400 rounded-xl px-4 py-3 text-base outline-none focus:border-cyan-500" />
        </div>

        <div class="mb-6">
          <label class="block font-bold text-lg mb-3">Priority</label>
          <div class="flex gap-3">
            ${Object.keys(priorityColors).map((p) => {
        const active = p === (isEdit ? task.priority : "High");
        return `<button data-priority="${p}" class="priority-btn border-2 px-6 py-2 rounded-2xl font-semibold  ${active ? priorityColors[p].on : priorityColors[p].off}">${p}</button>`;
    }).join("")}
          </div>
        </div>

        <div class="mb-10">
          <label class="block font-bold text-lg mb-3">Status</label>
          <div class="flex gap-3">
            ${["To Do", "Progress", "Done"].map((s) => {
        const active = s === (isEdit ? task.status : "To Do");
        return `<button data-status="${s}" class="status-btn border-2 border-cyan-400 px-5 py-2 rounded-2xl font-semibold  ${active ? statusColors.on : statusColors.off}">${s}</button>`;
    }).join("")}
          </div>
        </div>

        <div class="flex justify-end gap-5">
        ${
        isEdit ?
            `<button id="btn-close" class="bg-red-500 text-white font-bold px-16 py-3 rounded-2xl text-lg hover:bg-red-600 ">Close</button>` : ""
    }
          <button id="btn-submit" class="bg-violet-500 text-white font-bold px-16 py-3 rounded-2xl text-lg hover:bg-violet-600 ">${isEdit ? "Update" : "Add"}</button>
        </div>
      </div>
    </div>`

    addDia.showModal();

    let selectedPriority = isEdit ? task.priority : "High";
    let selectedStatus = isEdit ? task.status : "To Do";

    addDia.querySelectorAll(".priority-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            selectedPriority = btn.dataset.priority;
            addDia.querySelectorAll(".priority-btn").forEach((b) => {
                const p = b.dataset.priority;
                b.className = `priority-btn border-2 px-6 py-2 rounded-2xl font-semibold  ${b === btn ? priorityColors[p].on : priorityColors[p].off}`;
            });
        });
    });

    addDia.querySelectorAll(".status-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            selectedStatus = btn.dataset.status;
            addDia.querySelectorAll(".status-btn").forEach((b) => {
                b.className = `status-btn border-2 border-cyan-400 px-5 py-2 rounded-2xl font-semibold  ${b === btn ? statusColors.on : statusColors.off}`;
            });
        });
    });

    document.getElementById("btn-close").addEventListener("click", closeDialog);

    document.getElementById("btn-submit").addEventListener("click", () => {
        const name = document.getElementById("task-input").value.trim();
        if (!name) return;
        if (isEdit) {
            tasks = tasks.map((t) => t.id === id ? {
                ...t,
                name,
                priority: selectedPriority,
                status: selectedStatus
            } : t);
        } else {
            tasks.push({id: Date.now(), name, priority: selectedPriority, status: selectedStatus});
        }
        closeDialog();
        renderTasks();
    });
    lucide.createIcons();

}

function openDeleteDialog(id) {
    addDia.innerHTML = `
    <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl shadow-2xl p-12 w-[420px] flex flex-col items-center gap-6">
        <p class="text-red-500 font-bold text-2xl">Are you sure ?</p>
       <i data-lucide="triangle-alert"  class="size-10 text-red-500"></i>  
        <div class="flex gap-4">
          <button id="btn-yes" class="bg-red-500 text-white font-bold px-10 py-3 rounded-full">Yes</button>
          <button id="btn-no"  class="bg-blue-500 text-white font-bold px-10 py-3 rounded-full">No</button>
        </div>
      </div>
    </div>`

    addDia.showModal();
    document.getElementById("btn-yes").addEventListener("click", () => {
        tasks = tasks.filter((t) => t.id !== id);
        closeDialog();
        renderTasks();
    });
    document.getElementById("btn-no").addEventListener("click", closeDialog);
    lucide.createIcons();
}

document.getElementById("dia-add-btn").addEventListener("click", () => openTaskDialog());
renderTasks();