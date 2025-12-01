// Session Storage key
const STORAGE_KEY = 'storedProjects';

// Load projects when page loads
window.addEventListener('load', loadProjects);

// Form submit handler
document.getElementById('projectForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const subject = document.getElementById('subject').value;
    const description = document.getElementById('description').value;
    const userTypes = document.getElementById('userTypes').value;
    const technology = document.getElementById('technology').value;
    
    // Create project object
    const project = {
        id: Date.now(),
        subject: subject,
        description: description,
        userTypes: userTypes.split(',').map(item => item.trim()),
        technology: technology.split(',').map(item => item.trim())
    };
    
    // Get existing projects from sessionStorage
    let projects = [];
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
        projects = JSON.parse(stored);
    }
    
    // Add new project
    projects.push(project);
    
    // Save to sessionStorage
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    
    // Update display
    loadProjects();
    
    // Clear form
    document.getElementById('projectForm').reset();
});

// Clear all projects
document.getElementById('clearBtn').addEventListener('click', function() {
    sessionStorage.removeItem(STORAGE_KEY);
    loadProjects();
});

// Load and display projects
function loadProjects() {
    const container = document.getElementById('projectsContainer');
    const stored = sessionStorage.getItem(STORAGE_KEY);
    
    if (!stored || JSON.parse(stored).length === 0) {
        container.innerHTML = '<p>No projects stored yet.</p>';
        return;
    }
    
    const projects = JSON.parse(stored);
    let html = '';
    
    projects.forEach(project => {
        html += `
            <div style="border:1px solid #ccc; margin:10px 0; padding:10px;">
                <h3>${project.subject}</h3>
                <p><strong>Description:</strong> ${project.description}</p>
                <p><strong>User Types:</strong> ${project.userTypes.join(', ')}</p>
                <p><strong>Technology:</strong> ${project.technology.join(', ')}</p>
                <button onclick="deleteProject(${project.id})">Delete</button>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Delete single project
function deleteProject(id) {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (!stored) return;
    
    let projects = JSON.parse(stored);
    projects = projects.filter(project => project.id !== id);
    
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    loadProjects();
}