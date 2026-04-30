// ========== GESTION DES VUES ==========
function setActiveView(view) {
    currentView = view;
    currentPage = 1;
    const btnList = document.getElementById('btnListView');
    const btnCards = document.getElementById('btnCardsView');
    
    if (view === 'list') {
        if (btnList) {
            btnList.classList.remove('inactive-view-btn');
            btnList.classList.add('active-view-btn');
        }
        if (btnCards) {
            btnCards.classList.remove('active-view-btn');
            btnCards.classList.add('inactive-view-btn');
        }
    } else {
        if (btnCards) {
            btnCards.classList.remove('inactive-view-btn');
            btnCards.classList.add('active-view-btn');
        }
        if (btnList) {
            btnList.classList.remove('active-view-btn');
            btnList.classList.add('inactive-view-btn');
        }
    }
    renderAll();
}
