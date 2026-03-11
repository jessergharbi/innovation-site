import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach } from 'vitest'
import Inscription from './Inscription'

describe('Inscription component', () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear()
    // Mock window.alert
    vi.stubGlobal('alert', vi.fn())
  })

  it('renders the inscription form', () => {
    render(<Inscription />)
    expect(screen.getByText('Inscription')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Name')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Field')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Specialty')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /send/i })).toBeInTheDocument()
  })

  it('updates input values on change', () => {
    render(<Inscription />)
    const nameInput = screen.getByPlaceholderText('Name') as HTMLInputElement
    fireEvent.change(nameInput, { target: { value: 'John Doe', name: 'name' } })
    expect(nameInput.value).toBe('John Doe')
  })

  it('submits the form and saves to localStorage', () => {
    render(<Inscription />)

    fireEvent.change(screen.getByPlaceholderText('Name'), { target: { value: 'John Doe', name: 'name' } })
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'john@example.com', name: 'email' } })
    fireEvent.change(screen.getByPlaceholderText('Field'), { target: { value: 'CS', name: 'field' } })
    fireEvent.change(screen.getByPlaceholderText('Specialty'), { target: { value: 'AI', name: 'specialty' } })

    fireEvent.click(screen.getByRole('button', { name: /send/i }))

    const saved = JSON.parse(localStorage.getItem('inscriptions') || '[]')
    expect(saved).toHaveLength(1)
    expect(saved[0]).toEqual({
      name: 'John Doe',
      email: 'john@example.com',
      field: 'CS',
      specialty: 'AI'
    })

    expect(window.alert).toHaveBeenCalledWith('Inscription envoyée ✅')
  })
})
