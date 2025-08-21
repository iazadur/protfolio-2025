'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useSession } from 'next-auth/react'
import {
    Save,
    Eye,
    Mail,
    Bell,
    Shield,
    Palette,
    Database,
    Globe,
    CheckCircle,
    AlertCircle
} from 'lucide-react'

interface Settings {
    profileVisibility: 'public' | 'private'
    contactFormEnabled: boolean
    emailNotifications: boolean
    newMessageAlerts: boolean
    portfolioViewUpdates: boolean
    analyticsEnabled: boolean
    seoEnabled: boolean
    maintenanceMode: boolean
    customDomain?: string
    backupFrequency: 'daily' | 'weekly' | 'monthly'
}

export default function SettingsManager() {
    const [settings, setSettings] = useState<Settings>({
        profileVisibility: 'public',
        contactFormEnabled: true,
        emailNotifications: true,
        newMessageAlerts: true,
        portfolioViewUpdates: true,
        analyticsEnabled: true,
        seoEnabled: true,
        maintenanceMode: false,
        customDomain: '',
        backupFrequency: 'weekly'
    })
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<string | null>(null)
    const { data: session } = useSession()

    // Fetch settings from API
    useEffect(() => {
        fetchSettings()
    }, [])

    const fetchSettings = async () => {
        try {
            setLoading(true)
            const response = await fetch('/api/admin')
            if (!response.ok) {
                throw new Error('Failed to fetch settings')
            }
            const data = await response.json()
            if (data.settings) {
                setSettings({
                    profileVisibility: data.settings.profileVisibility || 'public',
                    contactFormEnabled: data.settings.contactFormEnabled !== undefined ? data.settings.contactFormEnabled : true,
                    emailNotifications: true,
                    newMessageAlerts: true,
                    portfolioViewUpdates: true,
                    analyticsEnabled: true,
                    seoEnabled: true,
                    maintenanceMode: false,
                    customDomain: '',
                    backupFrequency: 'weekly'
                })
            }
            setError(null)
        } catch (err) {
            console.error('Error fetching settings:', err)
            setError(err instanceof Error ? err.message : 'Failed to fetch settings')
        } finally {
            setLoading(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        setError(null)
        setSuccess(null)

        try {
            const response = await fetch('/api/admin', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    type: 'settings',
                    data: {
                        profileVisibility: settings.profileVisibility,
                        contactFormEnabled: settings.contactFormEnabled,
                        updatedAt: new Date()
                    }
                })
            })

            if (!response.ok) {
                throw new Error('Failed to update settings')
            }

            setSuccess('Settings updated successfully!')
            setTimeout(() => setSuccess(null), 3000)
        } catch (err) {
            console.error('Error updating settings:', err)
            setError(err instanceof Error ? err.message : 'Failed to update settings')
        } finally {
            setSaving(false)
        }
    }

    const handleInputChange = (field: keyof Settings, value: any) => {
        setSettings(prev => ({ ...prev, [field]: value }))
    }

    if (!session) {
        return (
            <div className="text-center py-12">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-slate-100 mb-4">
                    Access Denied
                </h2>
                <p className="text-gray-600 dark:text-slate-400">
                    Please log in to access this page.
                </p>
            </div>
        )
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-gray-600 dark:text-slate-400">Loading settings...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            {/* Success/Error Messages */}
            {success && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-200 px-4 py-3 rounded-md"
                >
                    {success}
                </motion.div>
            )}

            {error && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 px-4 py-3 rounded-md"
                >
                    {error}
                </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Profile Settings */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Eye className="h-5 w-5" />
                            <span>Profile Settings</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div>
                            <Label htmlFor="profileVisibility">Profile Visibility</Label>
                            <select
                                id="profileVisibility"
                                value={settings.profileVisibility}
                                onChange={(e) => handleInputChange('profileVisibility', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100"
                            >
                                <option value="public">Public - Anyone can view your portfolio</option>
                                <option value="private">Private - Only you can view your portfolio</option>
                            </select>
                        </div>

                        <div className="flex items-center space-x-2">
                            <input
                                type="checkbox"
                                id="contactFormEnabled"
                                checked={settings.contactFormEnabled}
                                onChange={(e) => handleInputChange('contactFormEnabled', e.target.checked)}
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                            <Label htmlFor="contactFormEnabled">Enable Contact Form</Label>
                        </div>
                    </CardContent>
                </Card>

                {/* Notification Settings */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Bell className="h-5 w-5" />
                            <span>Notification Settings</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <Label htmlFor="emailNotifications">Email Notifications</Label>
                                <p className="text-sm text-gray-600 dark:text-slate-400">
                                    Receive email notifications for important updates
                                </p>
                            </div>
                            <input
                                type="checkbox"
                                id="emailNotifications"
                                checked={settings.emailNotifications}
                                onChange={(e) => handleInputChange('emailNotifications', e.target.checked)}
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <Label htmlFor="newMessageAlerts">New Message Alerts</Label>
                                <p className="text-sm text-gray-600 dark:text-slate-400">
                                    Get notified when someone sends you a message
                                </p>
                            </div>
                            <input
                                type="checkbox"
                                id="newMessageAlerts"
                                checked={settings.newMessageAlerts}
                                onChange={(e) => handleInputChange('newMessageAlerts', e.target.checked)}
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <Label htmlFor="portfolioViewUpdates">Portfolio View Updates</Label>
                                <p className="text-sm text-gray-600 dark:text-slate-400">
                                    Weekly summary of portfolio views and engagement
                                </p>
                            </div>
                            <input
                                type="checkbox"
                                id="portfolioViewUpdates"
                                checked={settings.portfolioViewUpdates}
                                onChange={(e) => handleInputChange('portfolioViewUpdates', e.target.checked)}
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Analytics & SEO */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Database className="h-5 w-5" />
                            <span>Analytics & SEO</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <Label htmlFor="analyticsEnabled">Enable Analytics</Label>
                                <p className="text-sm text-gray-600 dark:text-slate-400">
                                    Track portfolio views and visitor behavior
                                </p>
                            </div>
                            <input
                                type="checkbox"
                                id="analyticsEnabled"
                                checked={settings.analyticsEnabled}
                                onChange={(e) => handleInputChange('analyticsEnabled', e.target.checked)}
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                        </div>

                        <div className="flex items-center justify-between">
                            <div>
                                <Label htmlFor="seoEnabled">Enable SEO</Label>
                                <p className="text-sm text-gray-600 dark:text-slate-400">
                                    Optimize your portfolio for search engines
                                </p>
                            </div>
                            <input
                                type="checkbox"
                                id="seoEnabled"
                                checked={settings.seoEnabled}
                                onChange={(e) => handleInputChange('seoEnabled', e.target.checked)}
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Advanced Settings */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Shield className="h-5 w-5" />
                            <span>Advanced Settings</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <Label htmlFor="maintenanceMode">Maintenance Mode</Label>
                                <p className="text-sm text-gray-600 dark:text-slate-400">
                                    Temporarily disable your portfolio for maintenance
                                </p>
                            </div>
                            <input
                                type="checkbox"
                                id="maintenanceMode"
                                checked={settings.maintenanceMode}
                                onChange={(e) => handleInputChange('maintenanceMode', e.target.checked)}
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <Label htmlFor="customDomain">Custom Domain</Label>
                            <Input
                                id="customDomain"
                                value={settings.customDomain}
                                onChange={(e) => handleInputChange('customDomain', e.target.value)}
                                placeholder="e.g., portfolio.yourdomain.com"
                            />
                            <p className="text-sm text-gray-600 dark:text-slate-400 mt-1">
                                Leave empty to use the default domain
                            </p>
                        </div>

                        <div>
                            <Label htmlFor="backupFrequency">Backup Frequency</Label>
                            <select
                                id="backupFrequency"
                                value={settings.backupFrequency}
                                onChange={(e) => handleInputChange('backupFrequency', e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-100"
                            >
                                <option value="daily">Daily</option>
                                <option value="weekly">Weekly</option>
                                <option value="monthly">Monthly</option>
                            </select>
                        </div>
                    </CardContent>
                </Card>

                {/* Save Button */}
                <div className="flex justify-end">
                    <Button
                        type="submit"
                        disabled={saving}
                        className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                    >
                        {saving ? (
                            <>
                                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save className="mr-2 h-4 w-4" />
                                Save Settings
                            </>
                        )}
                    </Button>
                </div>
            </form>
        </div>
    )
}
