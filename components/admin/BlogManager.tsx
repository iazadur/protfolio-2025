'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'

export default function BlogManager() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        <span>Blog Posts</span>
                        <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Add Post
                        </Button>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-gray-600 dark:text-slate-400">
                        Blog management functionality coming soon...
                    </p>
                </CardContent>
            </Card>
        </div>
    )
}
