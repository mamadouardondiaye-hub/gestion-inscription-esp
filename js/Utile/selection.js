// ========== GESTION DE LA SÉLECTION ==========
function updateSelectionUI() {
    const selCount = selectedIds.size;
    const selCountEl = document.getElementById('selCount');
    const deleteSelBtn = document.getElementById('deleteSelBtn');
    const selectAllChk = document.getElementById('selectAllChk');
    
    if (selCountEl) selCountEl.textContent = selCount;
    if (deleteSelBtn) deleteSelBtn.disabled = selCount < 3;
    
    const filtered = getFilteredStudents();
    const currentIds = getPageSlice(filtered).map(s => s.id);
    const allSelected = currentIds.length > 0 && currentIds.every(id => selectedIds.has(id));
    if (selectAllChk) selectAllChk.checked = allSelected;
}
