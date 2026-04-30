// ========== UTILITAIRES DE PAGINATION ==========
function getFilteredStudents() {
    const searchInput = document.getElementById('searchInput');
    const formationFilter = document.getElementById('formationFilter');
    const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
    const formationValue = formationFilter ? formationFilter.value : 'all';
    
    return etudiants.filter(etud => {
        const matchSearch = etud.nom.toLowerCase().includes(searchTerm) || 
                            etud.prenom.toLowerCase().includes(searchTerm) || 
                            etud.email.toLowerCase().includes(searchTerm);
        const matchFormation = (formationValue === "all") || (etud.formation === formationValue);
        return matchSearch && matchFormation;
    });
}

function getTotalPages(filtered) {
    return Math.max(1, Math.ceil(filtered.length / PER_PAGE));
}

function getPageSlice(filtered) {
    const start = (currentPage - 1) * PER_PAGE;
    return filtered.slice(start, start + PER_PAGE);
}
