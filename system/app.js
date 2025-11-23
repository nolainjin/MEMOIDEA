// E&C 센터 오픈 관리 시스템 - 메인 애플리케이션

// 전역 상태
let currentPhase = 1;
let notes = [];
let currentNoteId = null;

// 로컬 스토리지 키
const STORAGE_KEYS = {
    WORKFLOW: 'enc_workflow_data',
    NOTES: 'enc_notes',
    START_DATE: 'enc_start_date'
};

// 초기화
document.addEventListener('DOMContentLoaded', function() {
    loadData();
    initializeEventListeners();
    renderPhaseContent(currentPhase);
    updateOverallProgress();
    renderNotes();
});

// 이벤트 리스너 초기화
function initializeEventListeners() {
    // Phase 탭 클릭
    document.querySelectorAll('.phase-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const phaseId = parseInt(this.dataset.phase);
            switchPhase(phaseId);
        });
    });
}

// Phase 전환
function switchPhase(phaseId) {
    currentPhase = phaseId;

    // 탭 활성화 상태 변경
    document.querySelectorAll('.phase-tab').forEach(tab => {
        tab.classList.remove('active');
        if (parseInt(tab.dataset.phase) === phaseId) {
            tab.classList.add('active');
        }
    });

    // 컨텐츠 렌더링
    renderPhaseContent(phaseId);
}

// Phase 컨텐츠 렌더링
function renderPhaseContent(phaseId) {
    const phase = workflowData.phases.find(p => p.id === phaseId);
    if (!phase) return;

    const container = document.getElementById('phase-content');

    // Phase 진행률 계산
    const phaseProgress = calculatePhaseProgress(phase);

    let html = `
        <div class="phase-header">
            <div class="phase-info">
                <div class="phase-title">${phase.title}</div>
                <div class="phase-duration">예상 소요 기간: ${phase.duration}</div>
            </div>
            <div class="phase-progress">
                <div class="phase-percentage">${phaseProgress}%</div>
                <small>완료</small>
            </div>
        </div>
    `;

    // 주차별 섹션
    phase.weeks.forEach(week => {
        const weekProgress = calculateWeekProgress(week);

        html += `
            <div class="week-section fade-in">
                <div class="week-header">
                    <h3 class="week-title">${week.week}: ${week.title}</h3>
                    <span class="week-progress">${weekProgress}% 완료</span>
                </div>

                <ul class="checklist">
                    ${renderChecklistItems(week.checklist)}
                </ul>

                ${week.deliverables ? `
                    <div class="deliverables">
                        <h4>📦 산출물</h4>
                        <ul>
                            ${week.deliverables.map(d => `<li>${d}</li>`).join('')}
                        </ul>
                    </div>
                ` : ''}
            </div>
        `;
    });

    container.innerHTML = html;

    // 체크박스 이벤트 리스너 추가
    attachCheckboxListeners();
}

// 체크리스트 항목 렌더링
function renderChecklistItems(items, isSubItem = false) {
    return items.map(item => {
        const hasSubItems = item.subItems && item.subItems.length > 0;

        let html = `
            <li class="checklist-item ${item.completed ? 'completed' : ''} ${isSubItem ? 'sub-checklist-item' : ''}">
                <div class="checkbox-wrapper">
                    <input type="checkbox"
                           class="checkbox-input"
                           data-id="${item.id}"
                           ${item.completed ? 'checked' : ''}>
                </div>
                <span class="checklist-text">${item.text}</span>
            </li>
        `;

        if (hasSubItems) {
            html += `<ul class="sub-checklist">${renderChecklistItems(item.subItems, true)}</ul>`;
        }

        return html;
    }).join('');
}

// 체크박스 이벤트 리스너 추가
function attachCheckboxListeners() {
    document.querySelectorAll('.checkbox-input').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const itemId = this.dataset.id;
            const isChecked = this.checked;
            updateChecklistItem(itemId, isChecked);
        });
    });
}

// 체크리스트 항목 업데이트
function updateChecklistItem(itemId, isChecked) {
    // 데이터 업데이트
    workflowData.phases.forEach(phase => {
        phase.weeks.forEach(week => {
            updateItemRecursive(week.checklist, itemId, isChecked);
        });
    });

    // 저장 및 UI 업데이트
    saveData();
    renderPhaseContent(currentPhase);
    updateOverallProgress();
    updatePhaseTabStatus();
}

// 재귀적으로 항목 업데이트
function updateItemRecursive(items, itemId, isChecked) {
    items.forEach(item => {
        if (item.id === itemId) {
            item.completed = isChecked;
        }
        if (item.subItems) {
            updateItemRecursive(item.subItems, itemId, isChecked);
        }
    });
}

// Phase 진행률 계산
function calculatePhaseProgress(phase) {
    let totalItems = 0;
    let completedItems = 0;

    phase.weeks.forEach(week => {
        const counts = countItems(week.checklist);
        totalItems += counts.total;
        completedItems += counts.completed;
    });

    return totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
}

// Week 진행률 계산
function calculateWeekProgress(week) {
    const counts = countItems(week.checklist);
    return counts.total > 0 ? Math.round((counts.completed / counts.total) * 100) : 0;
}

// 항목 카운트 (재귀)
function countItems(items) {
    let total = 0;
    let completed = 0;

    items.forEach(item => {
        total++;
        if (item.completed) completed++;

        if (item.subItems) {
            const subCounts = countItems(item.subItems);
            total += subCounts.total;
            completed += subCounts.completed;
        }
    });

    return { total, completed };
}

// 전체 진행률 업데이트
function updateOverallProgress() {
    let totalItems = 0;
    let completedItems = 0;

    workflowData.phases.forEach(phase => {
        phase.weeks.forEach(week => {
            const counts = countItems(week.checklist);
            totalItems += counts.total;
            completedItems += counts.completed;
        });
    });

    const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

    // UI 업데이트
    document.getElementById('overall-percentage').textContent = percentage + '%';
    document.getElementById('completed-tasks').textContent = `${completedItems}/${totalItems}`;
    document.getElementById('overall-progress-bar').style.width = percentage + '%';

    // 예상 완료일 계산
    updateEstimatedDate(percentage);
}

// 예상 완료일 계산
function updateEstimatedDate(percentage) {
    const startDate = getStartDate();
    const totalWeeks = 25; // 전체 예상 기간

    if (percentage === 0) {
        document.getElementById('estimated-date').textContent = '-';
        return;
    }

    const weeksRemaining = Math.ceil((totalWeeks * (100 - percentage)) / 100);
    const estimatedDate = new Date(startDate);
    estimatedDate.setDate(estimatedDate.getDate() + (weeksRemaining * 7));

    const dateString = estimatedDate.toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    document.getElementById('estimated-date').textContent = dateString;
}

// 시작 날짜 가져오기/설정
function getStartDate() {
    let startDate = localStorage.getItem(STORAGE_KEYS.START_DATE);
    if (!startDate) {
        startDate = new Date().toISOString();
        localStorage.setItem(STORAGE_KEYS.START_DATE, startDate);
    }
    return new Date(startDate);
}

// Phase 탭 상태 업데이트
function updatePhaseTabStatus() {
    workflowData.phases.forEach(phase => {
        const progress = calculatePhaseProgress(phase);
        const tab = document.querySelector(`.phase-tab[data-phase="${phase.id}"]`);

        if (tab) {
            if (progress === 100) {
                tab.classList.add('completed');
            } else {
                tab.classList.remove('completed');
            }
        }
    });
}

// ============================================
// 메모 관리
// ============================================

// 메모 렌더링
function renderNotes() {
    const container = document.getElementById('notes-list');

    if (notes.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📝</div>
                <div class="empty-state-text">아직 메모가 없습니다.<br>새 메모를 추가해보세요!</div>
            </div>
        `;
        return;
    }

    const html = notes.map(note => `
        <div class="note-card fade-in">
            <div class="note-header">
                <h3 class="note-title">${escapeHtml(note.title)}</h3>
                <div class="note-actions">
                    <button class="note-btn" onclick="editNote('${note.id}')" title="수정">✏️</button>
                    <button class="note-btn" onclick="deleteNote('${note.id}')" title="삭제">🗑️</button>
                </div>
            </div>
            <div class="note-meta">
                ${new Date(note.createdAt).toLocaleDateString('ko-KR')}
            </div>
            <div class="note-content">${escapeHtml(note.content)}</div>
            ${note.phase ? `<span class="note-phase-badge">Phase ${note.phase}</span>` : ''}
        </div>
    `).join('');

    container.innerHTML = html;
}

// 새 메모 추가 모달 열기
function addNote() {
    currentNoteId = null;
    document.getElementById('modal-title').textContent = '새 메모 추가';
    document.getElementById('note-title').value = '';
    document.getElementById('note-content').value = '';
    document.getElementById('note-phase').value = '';

    document.getElementById('note-modal').classList.add('active');
}

// 메모 수정 모달 열기
function editNote(noteId) {
    const note = notes.find(n => n.id === noteId);
    if (!note) return;

    currentNoteId = noteId;
    document.getElementById('modal-title').textContent = '메모 수정';
    document.getElementById('note-title').value = note.title;
    document.getElementById('note-content').value = note.content;
    document.getElementById('note-phase').value = note.phase || '';

    document.getElementById('note-modal').classList.add('active');
}

// 메모 저장
function saveNote() {
    const title = document.getElementById('note-title').value.trim();
    const content = document.getElementById('note-content').value.trim();
    const phase = document.getElementById('note-phase').value;

    if (!title || !content) {
        alert('제목과 내용을 모두 입력해주세요.');
        return;
    }

    if (currentNoteId) {
        // 수정
        const note = notes.find(n => n.id === currentNoteId);
        if (note) {
            note.title = title;
            note.content = content;
            note.phase = phase;
            note.updatedAt = new Date().toISOString();
        }
    } else {
        // 새 메모
        notes.push({
            id: generateId(),
            title,
            content,
            phase,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });
    }

    saveNotesToStorage();
    renderNotes();
    closeNoteModal();
}

// 메모 삭제
function deleteNote(noteId) {
    if (!confirm('이 메모를 삭제하시겠습니까?')) return;

    notes = notes.filter(n => n.id !== noteId);
    saveNotesToStorage();
    renderNotes();
}

// 모달 닫기
function closeNoteModal() {
    document.getElementById('note-modal').classList.remove('active');
}

// ============================================
// 데이터 관리
// ============================================

// 데이터 저장
function saveData() {
    localStorage.setItem(STORAGE_KEYS.WORKFLOW, JSON.stringify(workflowData));
}

// 메모 저장
function saveNotesToStorage() {
    localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
}

// 데이터 로드
function loadData() {
    // 워크플로우 데이터 로드
    const savedWorkflow = localStorage.getItem(STORAGE_KEYS.WORKFLOW);
    if (savedWorkflow) {
        try {
            const parsed = JSON.parse(savedWorkflow);
            // 기존 데이터 구조 유지하면서 완료 상태만 복원
            mergeWorkflowData(parsed);
        } catch (e) {
            console.error('워크플로우 데이터 로드 실패:', e);
        }
    }

    // 메모 로드
    const savedNotes = localStorage.getItem(STORAGE_KEYS.NOTES);
    if (savedNotes) {
        try {
            notes = JSON.parse(savedNotes);
        } catch (e) {
            console.error('메모 데이터 로드 실패:', e);
            notes = [];
        }
    }
}

// 워크플로우 데이터 병합 (완료 상태만 복원)
function mergeWorkflowData(savedData) {
    savedData.phases.forEach(savedPhase => {
        const currentPhase = workflowData.phases.find(p => p.id === savedPhase.id);
        if (!currentPhase) return;

        savedPhase.weeks.forEach((savedWeek, weekIndex) => {
            if (weekIndex >= currentPhase.weeks.length) return;
            const currentWeek = currentPhase.weeks[weekIndex];

            mergeChecklistData(savedWeek.checklist, currentWeek.checklist);
        });
    });
}

// 체크리스트 데이터 병합
function mergeChecklistData(savedItems, currentItems) {
    savedItems.forEach(savedItem => {
        const currentItem = currentItems.find(item => item.id === savedItem.id);
        if (currentItem) {
            currentItem.completed = savedItem.completed;

            if (savedItem.subItems && currentItem.subItems) {
                mergeChecklistData(savedItem.subItems, currentItem.subItems);
            }
        }
    });
}

// 데이터 내보내기
function exportData() {
    const exportData = {
        workflow: workflowData,
        notes: notes,
        startDate: localStorage.getItem(STORAGE_KEYS.START_DATE),
        exportedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });

    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `enc-center-data-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
}

// 데이터 가져오기
function importData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';

    input.onchange = function(e) {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const importData = JSON.parse(e.target.result);

                if (!confirm('데이터를 가져오면 현재 데이터가 모두 대체됩니다. 계속하시겠습니까?')) {
                    return;
                }

                // 데이터 복원
                if (importData.workflow) {
                    mergeWorkflowData(importData.workflow);
                    saveData();
                }

                if (importData.notes) {
                    notes = importData.notes;
                    saveNotesToStorage();
                }

                if (importData.startDate) {
                    localStorage.setItem(STORAGE_KEYS.START_DATE, importData.startDate);
                }

                // UI 업데이트
                renderPhaseContent(currentPhase);
                updateOverallProgress();
                updatePhaseTabStatus();
                renderNotes();

                alert('데이터를 성공적으로 가져왔습니다!');
            } catch (err) {
                alert('데이터 가져오기 실패: ' + err.message);
            }
        };
        reader.readAsText(file);
    };

    input.click();
}

// ============================================
// 유틸리티 함수
// ============================================

// ID 생성
function generateId() {
    return 'note_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// HTML 이스케이프
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 모달 외부 클릭 시 닫기
document.addEventListener('click', function(e) {
    const modal = document.getElementById('note-modal');
    if (e.target === modal) {
        closeNoteModal();
    }
});
