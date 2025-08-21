'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Send, CheckCircle, AlertCircle, Loader2, Sparkles, Mail, User, MessageSquare } from 'lucide-react'

interface ContactFormProps {
    fields: {
        name: boolean
        email: boolean
        subject: boolean
        message: boolean
    }
    submitButtonText: string
}

// Zod validation schema
const createContactSchema = (fields: ContactFormProps['fields']) => {
    const baseSchema: any = {}

    if (fields.name) {
        baseSchema.name = z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name must be less than 50 characters')
    }

    if (fields.email) {
        baseSchema.email = z.string().email('Please enter a valid email address').min(1, 'Email is required')
    }

    if (fields.subject) {
        baseSchema.subject = z.string().min(3, 'Subject must be at least 3 characters').max(100, 'Subject must be less than 100 characters').optional()
    }

    if (fields.message) {
        baseSchema.message = z.string().min(10, 'Message must be at least 10 characters').max(1000, 'Message must be less than 1000 characters')
    }

    return z.object(baseSchema)
}

export default function ContactForm({ fields, submitButtonText }: ContactFormProps) {
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')
    const [submitMessage, setSubmitMessage] = useState('')

    const contactSchema = createContactSchema(fields)
    type ContactFormData = z.infer<typeof contactSchema>

    const form = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
        defaultValues: {
            name: '',
            email: '',
            subject: '',
            message: ''
        }
    })

    const onSubmit = async (data: ContactFormData) => {
        try {
            setSubmitStatus('idle')
            setSubmitMessage('')

            const response = await fetch('/api/contact/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            })

            const result = await response.json()

            if (response.ok) {
                setSubmitStatus('success')
                setSubmitMessage(result.message || 'Thank you! Your message has been sent successfully.')
                form.reset()
            } else {
                setSubmitStatus('error')
                setSubmitMessage(result.error || 'Failed to send message. Please try again.')
            }
        } catch (error) {
            console.error('Error submitting form:', error)
            setSubmitStatus('error')
            setSubmitMessage('An unexpected error occurred. Please try again.')
        }
    }

    const isSubmitting = form.formState.isSubmitting

    return (
        <div className="relative">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 dark:from-blue-900/10 dark:to-purple-900/10 rounded-2xl"></div>
            <div className="absolute inset-0 bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm rounded-2xl border border-white/20 dark:border-gray-700/20"></div>

            <div className="relative p-8">
                {/* Header */}
                <div className="text-center mb-8">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", duration: 0.6 }}
                        className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-4 shadow-lg"
                    >
                        <Mail className="w-8 h-8 text-white" />
                    </motion.div>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-2xl font-bold text-gray-900 dark:text-white mb-2"
                    >
                        Get In Touch
                    </motion.h3>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="text-gray-600 dark:text-gray-400"
                    >
                        I'd love to hear from you. Send me a message and I'll respond as soon as possible.
                    </motion.p>
                </div>

                {/* Form */}
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {fields.name && (
                                <FormField
                                    control={form.control}
                                    name="name"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                                <User className="w-4 h-4" />
                                                Full Name
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Enter your full name"
                                                    className="h-12 bg-white/50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage className="text-red-500 text-sm" />
                                        </FormItem>
                                    )}
                                />
                            )}

                            {fields.email && (
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                                <Mail className="w-4 h-4" />
                                                Email Address
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    type="email"
                                                    placeholder="Enter your email address"
                                                    className="h-12 bg-white/50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage className="text-red-500 text-sm" />
                                        </FormItem>
                                    )}
                                />
                            )}
                        </div>

                        {fields.subject && (
                            <FormField
                                control={form.control}
                                name="subject"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                            <Sparkles className="w-4 h-4" />
                                            Subject
                                        </FormLabel>
                                        <FormControl>
                                            <Input
                                                placeholder="What's this about?"
                                                className="h-12 bg-white/50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage className="text-red-500 text-sm" />
                                    </FormItem>
                                )}
                            />
                        )}

                        {fields.message && (
                            <FormField
                                control={form.control}
                                name="message"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                                            <MessageSquare className="w-4 h-4" />
                                            Message
                                        </FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Tell me about your project, ideas, or just say hello..."
                                                className="min-h-[120px] bg-white/50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage className="text-red-500 text-sm" />
                                    </FormItem>
                                )}
                            />
                        )}

                        {/* Submit Button */}
                        <div className="pt-4">
                            <Button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full h-14 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium rounded-xl shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                            >
                                {isSubmitting ? (
                                    <div className="flex items-center gap-2">
                                        <Loader2 className="w-5 h-5 animate-spin" />
                                        Sending Message...
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-2">
                                        <Send className="w-5 h-5" />
                                        {submitButtonText || 'Send Message'}
                                    </div>
                                )}
                            </Button>
                        </div>
                    </form>
                </Form>

                {/* Status Messages */}
                <AnimatePresence>
                    {submitStatus !== 'idle' && (
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.9 }}
                            transition={{ type: "spring", duration: 0.5 }}
                            className="mt-6"
                        >
                            <div className={`p-4 rounded-xl border ${submitStatus === 'success'
                                    ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
                                    : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
                                }`}>
                                <div className="flex items-center gap-3">
                                    {submitStatus === 'success' ? (
                                        <div className="flex-shrink-0">
                                            <CheckCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                                        </div>
                                    ) : (
                                        <div className="flex-shrink-0">
                                            <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400" />
                                        </div>
                                    )}
                                    <div>
                                        <h4 className={`font-medium ${submitStatus === 'success'
                                                ? 'text-green-800 dark:text-green-200'
                                                : 'text-red-800 dark:text-red-200'
                                            }`}>
                                            {submitStatus === 'success' ? 'Message Sent!' : 'Error Occurred'}
                                        </h4>
                                        <p className={`text-sm ${submitStatus === 'success'
                                                ? 'text-green-600 dark:text-green-400'
                                                : 'text-red-600 dark:text-red-400'
                                            }`}>
                                            {submitMessage}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-xl"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-xl"></div>
            </div>
        </div>
    )
}