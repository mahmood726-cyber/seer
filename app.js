document.addEventListener('DOMContentLoaded', () => {
    // Attempt to load the generated gaps.json file
    fetch('gaps.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Could not load gaps.json. Run the python pipeline first.');
            }
            return response.json();
        })
        .then(data => renderDashboard(data))
        .catch(error => {
            console.error('Error loading data:', error);
            // Render mock data if offline/pipeline not run yet
            const mockData = {
                metadata: { total_projects: 3, timestamp: new Date().toISOString() },
                projects: [
                    { name: "PortfolioCatalog", truthcert: false, oa: true, gaps: ["Missing TruthCert evidence hash"] },
                    { name: "rapid-meta", truthcert: true, oa: true, gaps: [] },
                    { name: "closed-project-x", truthcert: false, oa: false, gaps: ["Paywall detected", "No TruthCert"] }
                ]
            };
            renderDashboard(mockData);
        });
});

function renderDashboard(data) {
    let missingTruthcertCount = 0;
    let nonOACount = 0;

    const tbody = document.getElementById('gap-body');
    tbody.innerHTML = '';

    data.projects.forEach(proj => {
        if (!proj.truthcert) missingTruthcertCount++;
        if (!proj.oa) nonOACount++;

        const tr = document.createElement('tr');
        
        const nameTd = document.createElement('td');
        nameTd.textContent = proj.name;
        
        const truthcertTd = document.createElement('td');
        truthcertTd.textContent = proj.truthcert ? 'Compliant' : 'Missing';
        truthcertTd.className = proj.truthcert ? 'status-pass' : 'status-fail';

        const oaTd = document.createElement('td');
        oaTd.textContent = proj.oa ? 'Open Access' : 'Paywall/Closed';
        oaTd.className = proj.oa ? 'status-pass' : 'status-fail';

        const gapsTd = document.createElement('td');
        gapsTd.textContent = proj.gaps.length > 0 ? proj.gaps.join(', ') : 'None';

        tr.appendChild(nameTd);
        tr.appendChild(truthcertTd);
        tr.appendChild(oaTd);
        tr.appendChild(gapsTd);
        
        tbody.appendChild(tr);
    });

    document.getElementById('total-projects').textContent = data.projects.length;
    document.getElementById('missing-truthcert').textContent = missingTruthcertCount;
    document.getElementById('non-oa').textContent = nonOACount;
}
