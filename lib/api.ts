// API client for fetching data from the backend

/**
 * Server-side function to fetch all portfolio data at once
 * This is used for server-side rendering and SEO optimization
 */
export async function getPortfolioData() {
    try {
        const [profile, projects, experiences, skills, services] = await Promise.all([
            getProfile(),
            getProjects(),
            getExperiences(),
            getSkills(),
            getServices()
        ])

        return {
            profile,
            projects,
            experiences,
            skills,
            services
        }
    } catch (error) {
        console.error('Error fetching portfolio data:', error)
        // Return empty data structure on error
        return {
            profile: null,
            projects: [],
            experiences: [],
            skills: [],
            services: []
        }
    }
}

/**
 * Fetch profile data
 */
export async function getProfile() {
    const res = await fetch('/api/profile');
    if (!res.ok) {
        throw new Error('Failed to fetch profile');
    }
    return res.json();
}

/**
 * Fetch all projects
 */
export async function getProjects() {
    const res = await fetch('/api/projects');
    if (!res.ok) {
        throw new Error('Failed to fetch projects');
    }
    return res.json();
}

/**
 * Fetch a single project by ID
 */
export async function getProject(id: string) {
    const res = await fetch(`/api/projects/${id}`);
    if (!res.ok) {
        throw new Error('Failed to fetch project');
    }
    return res.json();
}

/**
 * Fetch all experiences
 */
export async function getExperiences() {
    const res = await fetch('/api/experiences');
    if (!res.ok) {
        throw new Error('Failed to fetch experiences');
    }
    return res.json();
}

/**
 * Fetch all skills
 */
export async function getSkills() {
    const res = await fetch('/api/skills');
    if (!res.ok) {
        throw new Error('Failed to fetch skills');
    }
    return res.json();
}

/**
 * Fetch all services
 */
export async function getServices() {
    const res = await fetch('/api/services');
    if (!res.ok) {
        throw new Error('Failed to fetch services');
    }
    return res.json();
}

/**
 * Send a contact message
 */
export async function sendMessage(data: any) {
    const res = await fetch('/api/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error('Failed to send message');
    }

    return res.json();
}

/**
 * Admin API functions
 */

/**
 * Fetch admin dashboard data
 */
export async function getAdminDashboard() {
    const res = await fetch('/api/admin');
    if (!res.ok) {
        throw new Error('Failed to fetch admin dashboard data');
    }
    return res.json();
}

/**
 * Update profile
 */
export async function updateProfile(data: any) {
    const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error('Failed to update profile');
    }
    return res.json();
}

/**
 * Create project
 */
export async function createProject(data: any) {
    const res = await fetch('/api/projects', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error('Failed to create project');
    }
    return res.json();
}

/**
 * Update project
 */
export async function updateProject(id: string, data: any) {
    const res = await fetch(`/api/projects/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error('Failed to update project');
    }
    return res.json();
}

/**
 * Delete project
 */
export async function deleteProject(id: string) {
    const res = await fetch(`/api/projects/${id}`, {
        method: 'DELETE',
    });

    if (!res.ok) {
        throw new Error('Failed to delete project');
    }
    return res.json();
}

/**
 * Create experience
 */
export async function createExperience(data: any) {
    const res = await fetch('/api/experiences', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error('Failed to create experience');
    }
    return res.json();
}

/**
 * Update experience
 */
export async function updateExperience(id: string, data: any) {
    const res = await fetch(`/api/experiences/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error('Failed to update experience');
    }
    return res.json();
}

/**
 * Delete experience
 */
export async function deleteExperience(id: string) {
    const res = await fetch(`/api/experiences/${id}`, {
        method: 'DELETE',
    });

    if (!res.ok) {
        throw new Error('Failed to delete experience');
    }
    return res.json();
}

/**
 * Create skill
 */
export async function createSkill(data: any) {
    const res = await fetch('/api/skills', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error('Failed to create skill');
    }
    return res.json();
}

/**
 * Update skill
 */
export async function updateSkill(id: string, data: any) {
    const res = await fetch(`/api/skills/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error('Failed to update skill');
    }
    return res.json();
}

/**
 * Delete skill
 */
export async function deleteSkill(id: string) {
    const res = await fetch(`/api/skills/${id}`, {
        method: 'DELETE',
    });

    if (!res.ok) {
        throw new Error('Failed to delete skill');
    }
    return res.json();
}

/**
 * Create service
 */
export async function createService(data: any) {
    const res = await fetch('/api/services', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error('Failed to create service');
    }
    return res.json();
}

/**
 * Update service
 */
export async function updateService(id: string, data: any) {
    const res = await fetch(`/api/services/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        throw new Error('Failed to update service');
    }
    return res.json();
}

/**
 * Delete service
 */
export async function deleteService(id: string) {
    const res = await fetch(`/api/services/${id}`, {
        method: 'DELETE',
    });

    if (!res.ok) {
        throw new Error('Failed to delete service');
    }
    return res.json();
}