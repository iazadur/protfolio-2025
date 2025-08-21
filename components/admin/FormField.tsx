'use client'

import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { X } from 'lucide-react'

interface FormFieldProps {
    label: string
    type?: 'text' | 'email' | 'textarea' | 'select' | 'multiselect' | 'url' | 'number'
    value: string | string[] | number
    onChange: (value: string | string[] | number) => void
    placeholder?: string
    required?: boolean
    options?: { value: string; label: string }[]
    error?: string
    className?: string
}

export const FormField = ({
    label,
    type = 'text',
    value,
    onChange,
    placeholder,
    required = false,
    options = [],
    error,
    className = ''
}: FormFieldProps) => {
    const handleArrayChange = (newValue: string, index?: number) => {
        if (Array.isArray(value)) {
            if (index !== undefined) {
                const newArray = [...value]
                newArray[index] = newValue
                onChange(newArray)
            } else {
                onChange([...value, newValue])
            }
        }
    }

    const removeArrayItem = (index: number) => {
        if (Array.isArray(value)) {
            const newArray = value.filter((_, i) => i !== index)
            onChange(newArray)
        }
    }

    const renderField = () => {
        switch (type) {
            case 'textarea':
                return (
                    <textarea
                        value={value as string}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder={placeholder}
                        className={`w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${error ? 'border-red-500' : ''}`}
                        rows={4}
                    />
                )

            case 'select':
                return (
                    <select
                        value={value as string}
                        onChange={(e) => onChange(e.target.value)}
                        className={`w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-800 text-gray-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent ${error ? 'border-red-500' : ''}`}
                    >
                        <option value="">Select an option</option>
                        {options.map(option => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                )

            case 'multiselect':
                return (
                    <div className="space-y-2">
                        <div className="flex gap-2">
                            <Input
                                type="text"
                                placeholder="Add new item..."
                                onKeyPress={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault()
                                        const target = e.target as HTMLInputElement
                                        if (target.value.trim()) {
                                            handleArrayChange(target.value.trim())
                                            target.value = ''
                                        }
                                    }
                                }}
                                className="flex-1"
                            />
                        </div>
                        {Array.isArray(value) && value.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {value.map((item, index) => (
                                    <Badge key={index} variant="secondary" className="flex items-center gap-1">
                                        {item}
                                        <button
                                            type="button"
                                            onClick={() => removeArrayItem(index)}
                                            className="ml-1 hover:text-red-500"
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    </Badge>
                                ))}
                            </div>
                        )}
                    </div>
                )

            case 'number':
                return (
                    <Input
                        type="number"
                        value={value as number}
                        onChange={(e) => onChange(Number(e.target.value))}
                        placeholder={placeholder}
                        className={`w-full ${error ? 'border-red-500' : ''}`}
                    />
                )

            default:
                return (
                    <Input
                        type={type}
                        value={value as string}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder={placeholder}
                        className={`w-full ${error ? 'border-red-500' : ''}`}
                    />
                )
        }
    }

    return (
        <div className={`space-y-2 ${className}`}>
            <label className="block text-sm font-medium text-gray-700 dark:text-slate-200">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            {renderField()}
            {error && (
                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            )}
        </div>
    )
}
