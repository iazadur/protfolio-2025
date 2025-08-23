'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

interface QuickActionCardProps {
    title: string;
    description: string;
    icon: any;
    href: string;
    color: string;
    gradient: string;
    index: number;
}

export const EnhancedQuickActionCard = ({
    title,
    description,
    icon: Icon,
    href,
    color,
    gradient,
    index
}: QuickActionCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{
                scale: 1.05,
                y: -5,
                transition: { duration: 0.2 }
            }}
        >
            <Link href={href}>
                <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer group bg-gradient-to-br from-white to-gray-50 dark:from-slate-800 dark:to-slate-900 overflow-hidden">
                    {/* Background Gradient */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

                    <CardContent className="p-6 text-center relative z-10">
                        <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${color} text-white mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
                            <Icon className="h-8 w-8" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-slate-100 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                            {title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-slate-400 mb-4">
                            {description}
                        </p>

                        {/* Action Arrow */}
                        <div className="inline-flex items-center gap-2 text-blue-600 group-hover:text-blue-700 transition-colors duration-300">
                            <span className="text-sm font-medium">Get Started</span>
                            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                        </div>
                    </CardContent>

                    {/* Hover Border */}
                    <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-500"></div>
                </Card>
            </Link>
        </motion.div>
    )
}
