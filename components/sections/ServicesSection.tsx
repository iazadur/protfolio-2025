'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
    Code,
    Database,
    Cloud,
    Bot,
    Zap,
    Settings,
    Globe,
    Shield,
    Clock,
    Star,
    Check,
    ArrowRight,
    DollarSign,
    Calendar
} from 'lucide-react'

interface Service {
    _id?: string
    name: string
    description: string
    icon: string
    category: string
    hourlyRate: number
    fixedPrice?: number
    features: string[]
    deliveryTime: string
    complexity: 'basic' | 'standard' | 'premium'
    popular?: boolean
    enabled: boolean
    createdAt?: Date
    updatedAt?: Date
}

export function ServicesSection({ services: propServices }: { services?: Service[] }) {
    const [services, setServices] = useState<Service[]>(propServices || [])
    const [selectedCategory, setSelectedCategory] = useState('all')
    const [forceUpdate, setForceUpdate] = useState(0)

    // Force re-render when filter changes
    const handleCategoryChange = (categoryId: string) => {
        console.log('Changing category from', selectedCategory, 'to', categoryId)
        setSelectedCategory(categoryId)
        setForceUpdate(prev => prev + 1)
    }

    // Static fallback services
    const staticServices: Service[] = [
        {
            name: 'Full Stack Web Development',
            description: 'Complete web application development from frontend to backend with modern technologies',
            icon: 'Code',
            category: 'development',
            hourlyRate: 50,
            fixedPrice: 2500,
            features: [
                'React.js / Next.js Frontend',
                'Node.js / Express Backend',
                'Database Design & Integration',
                'API Development',
                'Authentication System',
                'Responsive Design',
                'Performance Optimization',
                'Deployment & Hosting'
            ],
            deliveryTime: '2-4 weeks',
            complexity: 'premium',
            popular: true,
            enabled: true
        },
        {
            name: 'AI Integration & Development',
            description: 'Integrate AI capabilities into your applications with OpenAI, LangChain, and custom AI solutions',
            icon: 'Bot',
            category: 'ai',
            hourlyRate: 75,
            fixedPrice: 3500,
            features: [
                'OpenAI API Integration',
                'Custom ChatBot Development',
                'LLM Fine-tuning',
                'Vector Database Setup',
                'AI-Powered Features',
                'Natural Language Processing',
                'Machine Learning Models',
                'AI Content Generation'
            ],
            deliveryTime: '2-3 weeks',
            complexity: 'premium',
            popular: true,
            enabled: true
        },
        {
            name: 'DevOps & Cloud Services',
            description: 'Complete DevOps setup with CI/CD, cloud deployment, and infrastructure management',
            icon: 'Cloud',
            category: 'devops',
            hourlyRate: 60,
            fixedPrice: 1800,
            features: [
                'Docker Containerization',
                'CI/CD Pipeline Setup',
                'AWS/Azure Cloud Deployment',
                'Server Configuration',
                'Database Management',
                'Monitoring & Logging',
                'Security Implementation',
                'Performance Optimization'
            ],
            deliveryTime: '1-2 weeks',
            complexity: 'standard',
            enabled: true
        },
        {
            name: 'N8N Workflow Automation',
            description: 'Automate your business processes with custom N8N workflows and integrations',
            icon: 'Zap',
            category: 'automation',
            hourlyRate: 45,
            fixedPrice: 1200,
            features: [
                'Custom Workflow Design',
                'API Integrations',
                'Data Processing Automation',
                'Email & Notification Systems',
                'Database Synchronization',
                'Third-party App Connections',
                'Scheduled Tasks',
                'Error Handling & Monitoring'
            ],
            deliveryTime: '1 week',
            complexity: 'standard',
            enabled: true
        },
        {
            name: 'E-commerce Development',
            description: 'Build powerful e-commerce platforms with payment integration and inventory management',
            icon: 'Globe',
            category: 'ecommerce',
            hourlyRate: 55,
            fixedPrice: 3000,
            features: [
                'Custom E-commerce Platform',
                'Payment Gateway Integration',
                'Inventory Management',
                'User Account System',
                'Order Management',
                'Admin Dashboard',
                'Mobile Responsive',
                'SEO Optimization'
            ],
            deliveryTime: '3-5 weeks',
            complexity: 'premium',
            enabled: true
        },
        {
            name: 'Database Design & Optimization',
            description: 'Design, implement, and optimize databases for maximum performance and scalability',
            icon: 'Database',
            category: 'database',
            hourlyRate: 40,
            fixedPrice: 800,
            features: [
                'Database Schema Design',
                'Query Optimization',
                'Performance Tuning',
                'Data Migration',
                'Backup & Recovery Setup',
                'Security Implementation',
                'Monitoring Setup',
                'Documentation'
            ],
            deliveryTime: '3-7 days',
            complexity: 'basic',
            enabled: true
        }
    ]

    useEffect(() => {
        if (propServices && propServices.length > 0) {
            setServices(propServices)
        } else {
            setServices(staticServices)
        }
    }, [propServices])

    const getIcon = (iconName: string) => {
        const icons: Record<string, any> = {
            Code, Database, Cloud, Bot, Zap, Settings, Globe, Shield
        }
        return icons[iconName] || Code
    }

    const categories = [
        { id: 'all', label: 'All Services' },
        { id: 'development', label: 'Development' },
        { id: 'ai', label: 'AI & ML' },
        { id: 'devops', label: 'DevOps' },
        { id: 'automation', label: 'Automation' },
        { id: 'ecommerce', label: 'E-commerce' },
        { id: 'database', label: 'Database' }
    ]

    const filteredServices = selectedCategory === 'all'
        ? services.filter(service => service.enabled)
        : services.filter(service => service.category === selectedCategory && service.enabled)

    // Ensure all services have proper fallback values
    const displayServices = filteredServices.map(service => ({
        ...service,
        name: service.name || 'Untitled Service',
        description: service.description || 'No description available',
        icon: service.icon || 'Code',
        category: service.category || 'development',
        hourlyRate: service.hourlyRate || 50,
        fixedPrice: service.fixedPrice || 0,
        features: service.features || [],
        deliveryTime: service.deliveryTime || '1-2 weeks',
        complexity: service.complexity || 'standard',
        popular: service.popular || false,
        enabled: service.enabled !== undefined ? service.enabled : true
    }))

    // Debug logging to help troubleshoot filter issues
    useEffect(() => {
        console.log('Services Section Debug:', {
            totalServices: services.length,
            selectedCategory,
            filteredServicesCount: filteredServices.length,
            displayServicesCount: displayServices.length,
            enabledServices: services.filter(s => s.enabled).length,
            allServices: services.map(s => ({ name: s.name, category: s.category, enabled: s.enabled })),
            forceUpdate
        })
    }, [selectedCategory, services, filteredServices, displayServices, forceUpdate])

    const getComplexityColor = (complexity: string) => {
        switch (complexity) {
            case 'basic': return 'from-green-500 to-emerald-500'
            case 'standard': return 'from-blue-500 to-cyan-500'
            case 'premium': return 'from-purple-500 to-pink-500'
            default: return 'from-gray-500 to-gray-600'
        }
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delayChildren: 0.3,
                staggerChildren: 0.2
            }
        }
    }

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5
            }
        }
    }

    return (
        <section id="services" className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 right-20 w-64 h-64 bg-blue-200/30 dark:bg-blue-500/10 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-pulse"></div>
                <div className="absolute bottom-20 left-20 w-64 h-64 bg-purple-200/30 dark:bg-purple-500/10 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-pulse animation-delay-2000"></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-pink-200/30 dark:bg-pink-500/10 rounded-full mix-blend-multiply filter blur-xl opacity-60 animate-pulse animation-delay-4000"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <motion.div variants={itemVariants}>
                        <Badge variant="outline" className="mb-4 text-sm font-medium bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30 dark:border-blue-400/30">
                            💼 Professional Services
                        </Badge>
                    </motion.div>
                    <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-bold mb-6">
                        Services & <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Pricing</span>
                    </motion.h2>
                    <motion.p
                        variants={itemVariants}
                        className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed"
                    >
                        Professional development services with transparent pricing. From AI integration to full-stack development.
                    </motion.p>
                </motion.div>

                {/* Enhanced Category Filter */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-3 mb-12"
                >
                    {categories.map((category) => (
                        <motion.button
                            key={category.id}
                            variants={itemVariants}
                            onClick={() => handleCategoryChange(category.id)}
                            className={`px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105 ${selectedCategory === category.id
                                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg ring-2 ring-blue-400 ring-opacity-50'
                                : 'bg-white/60 dark:bg-slate-800/60 text-gray-700 dark:text-gray-300 hover:bg-white/80 dark:hover:bg-slate-800/80 backdrop-blur-sm border border-white/30 dark:border-slate-700/30 hover:border-blue-300 dark:hover:border-blue-600'
                                }`}
                        >
                            {category.label}
                            {selectedCategory === category.id && (
                                <span className="ml-2 text-xs">✓</span>
                            )}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Filter Status */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="text-center mb-8"
                >
                    <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Badge variant="outline" className="text-sm font-medium bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30 dark:border-blue-400/30">
                            {selectedCategory === 'all'
                                ? `Showing all ${displayServices.length} services`
                                : `Showing ${displayServices.length} ${selectedCategory} services`
                            }
                        </Badge>
                        {selectedCategory !== 'all' && (
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleCategoryChange('all')}
                                className="text-xs border-blue-300 dark:border-blue-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                            >
                                Clear Filter
                            </Button>
                        )}
                    </motion.div>
                </motion.div>

                {/* Enhanced Services Grid */}
                <motion.div
                    key={`services-grid-${selectedCategory}`}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8"
                >
                    {displayServices.length === 0 ? (
                        <motion.div
                            variants={itemVariants}
                            className="col-span-full text-center py-12"
                        >
                            <Card className="p-8 bg-gradient-to-r from-gray-50/80 to-slate-50/80 dark:from-gray-800/30 dark:to-slate-800/30 border border-gray-200/50 dark:border-gray-700/30 backdrop-blur-sm">
                                <CardContent className="p-0">
                                    <div className="text-6xl mb-4">🔍</div>
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                                        No services found
                                    </h3>
                                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                                        No services match the selected category "{selectedCategory}".
                                    </p>
                                    <Button
                                        onClick={() => handleCategoryChange('all')}
                                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                                    >
                                        View All Services
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ) : (
                        displayServices.map((service, index) => {
                            const IconComponent = getIcon(service.icon)
                            return (
                                <motion.div key={`${service._id || service.name}-${selectedCategory}-${index}`} variants={itemVariants}>
                                    <Card className={`h-full hover:shadow-2xl transition-all duration-300 group relative overflow-hidden bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm border border-white/30 dark:border-slate-700/30 hover:bg-white/80 dark:hover:bg-slate-800/80 ${service.popular ? 'ring-2 ring-purple-500 ring-opacity-50' : ''}`}>
                                        {service.popular && (
                                            <div className="absolute top-4 right-4 z-10">
                                                <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg">
                                                    <Star className="w-3 h-3 mr-1" />
                                                    Popular
                                                </Badge>
                                            </div>
                                        )}

                                        <CardHeader className="pb-4">
                                            <div className="flex items-center space-x-4 mb-4">
                                                <div className={`p-4 rounded-2xl bg-gradient-to-r ${getComplexityColor(service.complexity)} text-white group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                                                    <IconComponent size={28} />
                                                </div>
                                                <div className="flex-1">
                                                    <CardTitle className="text-xl group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                                        {service.name}
                                                    </CardTitle>
                                                    <Badge variant="outline" className="mt-2 capitalize bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30 dark:border-blue-400/30">
                                                        {service.complexity}
                                                    </Badge>
                                                </div>
                                            </div>
                                            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                                {service.description}
                                            </p>
                                        </CardHeader>

                                        <CardContent className="space-y-6">
                                            {/* Enhanced Pricing */}
                                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50/80 to-purple-50/80 dark:from-blue-900/30 dark:to-purple-900/30 rounded-xl border border-blue-200/50 dark:border-blue-700/30">
                                                <div className="flex items-center space-x-2">
                                                    <Clock className="w-4 h-4 text-blue-500" />
                                                    <span className="text-sm text-gray-600 dark:text-gray-400">Hourly Rate</span>
                                                </div>
                                                <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                                                    ${service.hourlyRate}
                                                </div>
                                            </div>

                                            {service.fixedPrice && (
                                                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-50/80 to-pink-50/80 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl border border-purple-200/50 dark:border-purple-700/30">
                                                    <div className="flex items-center space-x-2">
                                                        <DollarSign className="w-4 h-4 text-purple-500" />
                                                        <span className="text-sm text-gray-600 dark:text-gray-400">Project Rate</span>
                                                    </div>
                                                    <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                                                        ${service.fixedPrice}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Enhanced Delivery Time */}
                                            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50/80 to-emerald-50/80 dark:from-green-900/30 dark:to-emerald-900/30 rounded-xl border border-green-200/50 dark:border-green-700/30">
                                                <div className="flex items-center space-x-2">
                                                    <Calendar className="w-4 h-4 text-green-500" />
                                                    <span className="text-sm text-gray-600 dark:text-gray-400">Delivery</span>
                                                </div>
                                                <span className="font-semibold text-green-600 dark:text-green-400">
                                                    {service.deliveryTime}
                                                </span>
                                            </div>

                                            {/* Enhanced Features */}
                                            <div>
                                                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center">
                                                    <Check className="w-4 h-4 mr-2 text-green-500" />
                                                    What's Included
                                                </h4>
                                                <ul className="space-y-2">
                                                    {service.features.slice(0, 6).map((feature, featureIndex) => (
                                                        <li key={featureIndex} className="flex items-start space-x-2">
                                                            <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                                                            <span className="text-sm text-gray-600 dark:text-gray-400">{feature}</span>
                                                        </li>
                                                    ))}
                                                    {service.features.length > 6 && (
                                                        <li className="text-sm text-gray-500 dark:text-gray-500 ml-6">
                                                            +{service.features.length - 6} more features
                                                        </li>
                                                    )}
                                                </ul>
                                            </div>

                                            {/* Enhanced Action Buttons */}
                                            <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                                                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                                                    Get Quote
                                                    <ArrowRight className="w-4 h-4 ml-2" />
                                                </Button>
                                                <Button variant="outline" className="w-full border-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:border-blue-500 dark:hover:border-blue-400">
                                                    Schedule Consultation
                                                </Button>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            )
                        })
                    )}
                </motion.div>

                {/* Enhanced CTA Section */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="mt-20"
                >
                    <motion.div variants={itemVariants}>
                        <Card className="p-8 bg-gradient-to-r from-blue-50/80 to-purple-50/80 dark:from-blue-900/30 dark:to-purple-900/30 border border-blue-200/50 dark:border-blue-700/30 backdrop-blur-sm">
                            <CardContent className="p-0">
                                <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white text-center">
                                    Need Something Custom?
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto text-center">
                                    I offer flexible pricing and custom solutions for unique requirements.
                                    Let's discuss your project and find the perfect solution for your needs.
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                                        Start a Project
                                    </Button>
                                    <Button variant="outline" size="lg" className="border-2 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 hover:border-blue-500 dark:hover:border-blue-400">
                                        View Portfolio
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </motion.div>
            </div>

            <style jsx>{`
                @keyframes pulse {
                    0%, 100% {
                        opacity: 0.6;
                    }
                    50% {
                        opacity: 0.3;
                    }
                }
                .animate-pulse {
                    animation: pulse 4s ease-in-out infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
                .animation-delay-4000 {
                    animation-delay: 4s;
                }
            `}</style>
        </section>
    )
}
