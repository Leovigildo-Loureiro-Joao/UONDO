import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react"
import type { IconType } from "react-icons"

export interface FieldBaseProps {
  labelText: string
  required?: boolean 
}

export interface InputFieldProps extends FieldBaseProps, InputHTMLAttributes<HTMLInputElement> {
  as?: 'input'
}

export interface SelectFieldProps extends FieldBaseProps, SelectHTMLAttributes<HTMLSelectElement> {
  as: 'select'
  children: React.ReactNode
}

export interface TextareaFieldProps extends FieldBaseProps, TextareaHTMLAttributes<HTMLTextAreaElement> {
  as: 'textarea'
  children?: React.ReactNode
}

export type FormFieldProps = InputFieldProps | SelectFieldProps | TextareaFieldProps


export interface Step {
  icon: IconType
  title: string
  description: string
}

export interface TicketSidebarProps {
  sectionTitle: string
  steps: Step[]
  helpText?: string
}

export interface TicketBlockProps {
  stepNumber: number 
  title: string
  icon: IconType
  children: ReactNode
}