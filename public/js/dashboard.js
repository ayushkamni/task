document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');

    if (!token || !userStr) {
        window.location.href = '/login.html';
        return;
    }

    const user = JSON.parse(userStr);
    
    const welcomeMessage = document.getElementById('welcomeMessage');
    const logoutBtn = document.getElementById('logoutBtn');
    const createTaskBtn = document.getElementById('createTaskBtn');
    const taskList = document.getElementById('taskList');
    const taskModal = document.getElementById('taskModal');
    const closeModal = document.getElementById('closeModal');
    const createTaskForm = document.getElementById('createTaskForm');
    const taskAssignSelect = document.getElementById('taskAssign');

    welcomeMessage.textContent = `Welcome, ${user.name} (${user.role})`;

    if (user.role === 'Admin') {
        createTaskBtn.style.display = 'inline-block';
        fetchUsers();
    }

    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login.html';
    });

    createTaskBtn.addEventListener('click', () => {
        taskModal.style.display = 'block';
    });

    closeModal.addEventListener('click', () => {
        taskModal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target == taskModal) {
            taskModal.style.display = 'none';
        }
    });

    async function fetchUsers() {
        try {
            const res = await fetch('/api/auth/users', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (res.ok) {
                taskAssignSelect.innerHTML = '<option value="">Select User</option>';
                data.forEach(u => {
                    const option = document.createElement('option');
                    option.value = u._id;
                    option.textContent = `${u.name} (${u.email})`;
                    taskAssignSelect.appendChild(option);
                });
            }
        } catch (error) {
            console.error('Error fetching users:', error);
        }
    }

    async function fetchTasks() {
        try {
            const res = await fetch('/api/tasks', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            if (res.ok) {
                renderTasks(data);
            }
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    }

    function renderTasks(tasks) {
        taskList.innerHTML = '';
        if (tasks.length === 0) {
            taskList.innerHTML = '<p>No tasks found.</p>';
            return;
        }

        const now = new Date();

        tasks.forEach(task => {
            const dueDate = new Date(task.dueDate);
            const isOverdue = task.status !== 'Done' && dueDate < now;

            const card = document.createElement('div');
            card.className = `card ${isOverdue ? 'overdue' : ''}`;
            card.style.border = '1px solid var(--border-color)';
            card.style.padding = '15px';
            card.style.marginBottom = '10px';
            card.style.borderRadius = '5px';
            if (isOverdue) {
                card.style.borderLeft = '5px solid var(--danger-color)';
            }

            card.innerHTML = `
                <h3>${task.title} ${isOverdue ? '<span style="color:red;font-size:12px;">(Overdue)</span>' : ''}</h3>
                <p><strong>Description:</strong> ${task.description || 'N/A'}</p>
                <p><strong>Assigned To:</strong> ${task.assignedTo ? task.assignedTo.name : 'Unknown'}</p>
                <p><strong>Due:</strong> ${dueDate.toLocaleDateString()}</p>
                <div style="margin-top:10px;">
                    <label>Status: </label>
                    <select class="status-select" data-id="${task._id}">
                        <option value="Pending" ${task.status === 'Pending' ? 'selected' : ''}>Pending</option>
                        <option value="In Progress" ${task.status === 'In Progress' ? 'selected' : ''}>In Progress</option>
                        <option value="Done" ${task.status === 'Done' ? 'selected' : ''}>Done</option>
                    </select>
                    ${user.role === 'Admin' ? `<button class="btn btn-danger delete-btn" data-id="${task._id}" style="float:right; padding: 5px 10px;">Delete</button>` : ''}
                </div>
            `;
            taskList.appendChild(card);
        });

        // Add event listeners for status change
        document.querySelectorAll('.status-select').forEach(select => {
            select.addEventListener('change', async (e) => {
                const taskId = e.target.getAttribute('data-id');
                const newStatus = e.target.value;
                await updateTaskStatus(taskId, newStatus);
            });
        });

        // Add event listeners for delete
        if (user.role === 'Admin') {
            document.querySelectorAll('.delete-btn').forEach(btn => {
                btn.addEventListener('click', async (e) => {
                    if(confirm('Are you sure you want to delete this task?')) {
                        const taskId = e.target.getAttribute('data-id');
                        await deleteTask(taskId);
                    }
                });
            });
        }
    }

    async function updateTaskStatus(id, status) {
        try {
            const res = await fetch(`/api/tasks/${id}/status`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` 
                },
                body: JSON.stringify({ status })
            });
            if (!res.ok) {
                const data = await res.json();
                alert(data.message || 'Error updating status');
                fetchTasks(); // Reload to revert select
            }
        } catch (error) {
            console.error('Error updating status:', error);
        }
    }

    async function deleteTask(id) {
        try {
            const res = await fetch(`/api/tasks/${id}`, {
                method: 'DELETE',
                headers: { 
                    'Authorization': `Bearer ${token}` 
                }
            });
            if (res.ok) {
                fetchTasks();
            } else {
                const data = await res.json();
                alert(data.message || 'Error deleting task');
            }
        } catch (error) {
            console.error('Error deleting task:', error);
        }
    }

    if (createTaskForm) {
        createTaskForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const title = document.getElementById('taskTitle').value;
            const description = document.getElementById('taskDesc').value;
            const dueDate = document.getElementById('taskDue').value;
            const assignedTo = document.getElementById('taskAssign').value;

            try {
                const res = await fetch('/api/tasks', {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}` 
                    },
                    body: JSON.stringify({ title, description, dueDate, assignedTo })
                });

                if (res.ok) {
                    taskModal.style.display = 'none';
                    createTaskForm.reset();
                    fetchTasks();
                } else {
                    const data = await res.json();
                    alert(data.message || 'Error creating task');
                }
            } catch (error) {
                console.error('Error creating task:', error);
            }
        });
    }

    // Initial load
    fetchTasks();
});
