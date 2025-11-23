document.addEventListener('DOMContentLoaded', function() {
    const githubProjectsDiv = document.getElementById('github-projects');
    const username = 'arpit356'; // Your GitHub username

    fetch(`https://api.github.com/users/${username}/repos`)
        .then(response => response.json())
        .then(repos => {
            githubProjectsDiv.innerHTML = ''; // Clear the loading message
            if (repos.length === 0) {
                githubProjectsDiv.innerHTML = '<p>No public repositories found.</p>';
                return;
            }

            repos.forEach(repo => {
                const projectCard = document.createElement('div');
                projectCard.classList.add('project-card');

                const projectTitle = document.createElement('h3');
                projectTitle.textContent = repo.name;

                const projectDescription = document.createElement('p');
                projectDescription.textContent = repo.description || 'No description provided.';

                const projectLinks = document.createElement('div');
                projectLinks.classList.add('project-links');

                const githubLink = document.createElement('a');
                githubLink.href = repo.html_url;
                githubLink.target = '_blank';
                githubLink.innerHTML = '<i class="fab fa-github"></i>';
                projectLinks.appendChild(githubLink);

                // You can add a live demo link here if you have a convention for it
                // For example, if your repo description contains a URL for the demo
                // const demoLink = document.createElement('a');
                // demoLink.href = 'YOUR_DEMO_URL'; // You'd need to parse this from repo.description or another source
                // demoLink.target = '_blank';
                // demoLink.innerHTML = '<i class="fas fa-external-link-alt"></i>';
                // projectLinks.appendChild(demoLink);

                projectCard.appendChild(projectTitle);
                projectCard.appendChild(projectDescription);
                projectCard.appendChild(projectLinks);

                githubProjectsDiv.appendChild(projectCard);
            });
        })
        .catch(error => {
            console.error('Error fetching GitHub repositories:', error);
            githubProjectsDiv.innerHTML = '<p>Failed to load projects. Please try again later.</p>';
        });
});