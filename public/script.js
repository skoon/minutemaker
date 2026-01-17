document.addEventListener('DOMContentLoaded', () => {
    // State
    const state = {
        members: [],
        agendaItems: [],
        actionItems: []
    };

    // DOM Elements
    const elements = {
        memberInput: document.getElementById('member-input'),
        memberFieldInput: document.getElementById('member-field-input'),
        addMemberBtn: document.getElementById('add-member-btn'),
        membersList: document.getElementById('members-list'),

        agendaInput: document.getElementById('agenda-input'),
        agendaFieldInput: document.getElementById('agenda-field-input'),
        addAgendaBtn: document.getElementById('add-agenda-btn'),
        agendaList: document.getElementById('agenda-list'),

        actionInput: document.getElementById('action-input'),
        actionFieldInput: document.getElementById('action-field-input'),
        addActionBtn: document.getElementById('add-action-btn'),
        actionList: document.getElementById('action-list'),

        saveBtn: document.getElementById('save-btn'),
        statusMessage: document.getElementById('status-message')
    };

    // Helper Functions
    const createListItem = (item, onDelete) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div style="display: flex; flex-direction: column;">
                <span>${item.text}</span>
                <span style="font-size: 0.8em; color: var(--text-secondary);">${item.fieldName || 'No Field'}</span>
            </div>
            <button class="remove-item">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
        `;
        li.querySelector('.remove-item').addEventListener('click', onDelete);
        return li;
    };

    const createTag = (item, onDelete) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div style="display: flex; align-items: center; gap: 0.5rem;">
                ${item.text} 
                <span style="font-size: 0.7em; opacity: 0.7;">(${item.fieldName || '-'})</span>
            </div>
            <span class="remove">×</span>
        `;
        li.querySelector('.remove').addEventListener('click', onDelete);
        return li;
    };

    const renderMembers = () => {
        elements.membersList.innerHTML = '';
        state.members.forEach((member, index) => {
            const tag = createTag(member, () => {
                state.members.splice(index, 1);
                renderMembers();
            });
            elements.membersList.appendChild(tag);
        });
    };

    const renderAgenda = () => {
        elements.agendaList.innerHTML = '';
        state.agendaItems.forEach((item, index) => {
            const li = createListItem(item, () => {
                state.agendaItems.splice(index, 1);
                renderAgenda();
            });
            elements.agendaList.appendChild(li);
        });
    };

    const renderActions = () => {
        elements.actionList.innerHTML = '';
        state.actionItems.forEach((item, index) => {
            const li = createListItem(item, () => {
                state.actionItems.splice(index, 1);
                renderActions();
            });
            elements.actionList.appendChild(li);
        });
    };

    const showStatus = (message, type) => {
        elements.statusMessage.textContent = message;
        elements.statusMessage.className = `status-message ${type} show`;
        setTimeout(() => {
            elements.statusMessage.classList.remove('show');
        }, 3000);
    };

    // handlers
    const addMember = () => {
        const text = elements.memberInput.value.trim();
        const fieldName = elements.memberFieldInput.value.trim();

        if (text) {
            state.members.push({ text, fieldName });
            elements.memberInput.value = '';
            elements.memberFieldInput.value = '';
            elements.memberInput.focus();
            renderMembers();
        }
    };

    const addAgenda = () => {
        const text = elements.agendaInput.value.trim();
        const fieldName = elements.agendaFieldInput.value.trim();

        if (text) {
            state.agendaItems.push({ text, fieldName });
            elements.agendaInput.value = '';
            elements.agendaFieldInput.value = '';
            elements.agendaInput.focus();
            renderAgenda();
        }
    };

    const addAction = () => {
        const text = elements.actionInput.value.trim();
        const fieldName = elements.actionFieldInput.value.trim();

        if (text) {
            state.actionItems.push({ text, fieldName });
            elements.actionInput.value = '';
            elements.actionFieldInput.value = '';
            elements.actionInput.focus();
            renderActions();
        }
    };

    const saveData = async () => {
        elements.saveBtn.textContent = 'Saving...';
        elements.saveBtn.disabled = true;

        try {
            const response = await fetch('/api/save', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(state)
            });

            const result = await response.json();

            if (result.status === 'success') {
                showStatus(result.message, 'success');
            } else {
                showStatus('Error saving data', 'error');
            }
        } catch (error) {
            showStatus('Network error', 'error');
            console.error(error);
        } finally {
            elements.saveBtn.textContent = 'Save Minutes';
            elements.saveBtn.disabled = false;
        }
    };

    // Event Listeners
    elements.addMemberBtn.addEventListener('click', addMember);
    const handleEnter = (handler) => (e) => { if (e.key === 'Enter') handler(); };

    elements.memberInput.addEventListener('keydown', handleEnter(addMember));
    elements.memberFieldInput.addEventListener('keydown', handleEnter(addMember));

    elements.addAgendaBtn.addEventListener('click', addAgenda);
    elements.agendaInput.addEventListener('keydown', handleEnter(addAgenda));
    elements.agendaFieldInput.addEventListener('keydown', handleEnter(addAgenda));

    elements.addActionBtn.addEventListener('click', addAction);
    elements.actionInput.addEventListener('keydown', handleEnter(addAction));
    elements.actionFieldInput.addEventListener('keydown', handleEnter(addAction));

    elements.saveBtn.addEventListener('click', saveData);
});
