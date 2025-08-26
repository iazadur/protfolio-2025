// API client for fetching data from the backend

// Helper function to get the base URL for API calls
function getBaseUrl() {
    if (typeof window !== 'undefined') {
        // Client-side: use relative URL
        return ''
    } else {
        // Server-side: use absolute URL
        return process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'
    }
}

/**
 * Server-side function to fetch all portfolio data at once
 * This is used for server-side rendering and SEO optimization
 */
export async function getPortfolioData() {
    try {
        const [profile, projects, experiences, skills, services] = await Promise.allSettled([
            getProfile(),
            getProjects(),
            getExperiences(),
            getSkills(),
            getServices()
        ])

        return {
            profile: profile.status === 'fulfilled' ? profile.value : null,
            projects: projects.status === 'fulfilled' ? projects.value : [],
            experiences: experiences.status === 'fulfilled' ? experiences.value : [],
            skills: skills.status === 'fulfilled' ? skills.value : [],
            services: services.status === 'fulfilled' ? services.value : []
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
    try {
        const baseUrl = getBaseUrl()
        const res = await fetch(`${baseUrl}/api/profile`);
        if (!res.ok) {
            console.warn('Profile API returned non-OK status:', res.status)
            return null
        }
        return res.json();
    } catch (error) {
        console.error('Error fetching profile:', error)
        return null
    }
}

/**
 * Fetch all projects
 */
export async function getProjects() {
    try {
        const baseUrl = getBaseUrl()
        const res = await fetch(`${baseUrl}/api/projects`);
        if (!res.ok) {
            console.warn('Projects API returned non-OK status:', res.status)
            return []
        }
        const result = await res.json();

        // Handle the new API response structure
        if (result.success && result.data && Array.isArray(result.data)) {
            return result.data
        } else if (Array.isArray(result)) {
            // Fallback for old API format
            return result
        } else {
            console.warn('Unexpected projects API response format:', result)
            return []
        }
    } catch (error) {
        console.error('Error fetching projects:', error)
        return []
    }
}

/**
 * Fetch a single project by ID
 */
export async function getProject(id: string) {
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/projects/${id}`);
    if (!res.ok) {
        throw new Error('Failed to fetch project');
    }
    return res.json();
}

/**
 * Fetch all experiences
 */
export async function getExperiences() {
    try {
        const baseUrl = getBaseUrl()
        const res = await fetch(`${baseUrl}/api/experiences`);
        if (!res.ok) {
            console.warn('Experiences API returned non-OK status:', res.status)
            return []
        }
        const result = await res.json();

        // Handle the new API response structure
        if (result.success && result.data && Array.isArray(result.data)) {
            return result.data
        } else if (Array.isArray(result)) {
            // Fallback for old API format
            return result
        } else {
            console.warn('Unexpected experiences API response format:', result)
            return []
        }
    } catch (error) {
        console.error('Error fetching experiences:', error)
        return []
    }
}

/**
 * Fetch all skills
 */
export async function getSkills() {
    try {
        const baseUrl = getBaseUrl()
        const res = await fetch(`${baseUrl}/api/skills`);
        if (!res.ok) {
            console.warn('Skills API returned non-OK status:', res.status)
            return []
        }
        const result = await res.json();

        // Handle the new API response structure
        if (result.success && result.data && Array.isArray(result.data)) {
            return result.data
        } else if (Array.isArray(result)) {
            // Fallback for old API format
            return result
        } else {
            console.warn('Unexpected skills API response format:', result)
            return []
        }
    } catch (error) {
        console.error('Error fetching skills:', error)
        return []
    }
}

/**
 * Fetch all services
 */
export async function getServices() {
    try {
        const baseUrl = getBaseUrl()
        const res = await fetch(`${baseUrl}/api/services`);
        if (!res.ok) {
            console.warn('Services API returned non-OK status:', res.status)
            return []
        }
        const result = await res.json();

        // Handle the new API response structure
        if (result.success && result.data && Array.isArray(result.data)) {
            return result.data
        } else if (Array.isArray(result)) {
            // Fallback for old API format
            return result
        } else {
            console.warn('Unexpected services API response format:', result)
            return []
        }
    } catch (error) {
        console.error('Error fetching services:', error)
        return []
    }
}

/**
 * Send a contact message
 */
export async function sendMessage(data: any) {
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/messages`, {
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
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/admin`);
    if (!res.ok) {
        throw new Error('Failed to fetch admin dashboard data');
    }
    return res.json();
}

/**
 * Update profile
 */
export async function updateProfile(data: any) {
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/profile`, {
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
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/projects`, {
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
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/projects/${id}`, {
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
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/projects/${id}`, {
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
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/experiences`, {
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
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/experiences/${id}`, {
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
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/experiences/${id}`, {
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
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/skills`, {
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
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/skills/${id}`, {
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
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/skills/${id}`, {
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
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/services`, {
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
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/services/${id}`, {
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
    const baseUrl = getBaseUrl()
    const res = await fetch(`${baseUrl}/api/services/${id}`, {
        method: 'DELETE',
    });

    if (!res.ok) {
        throw new Error('Failed to delete service');
    }
    return res.json();
}