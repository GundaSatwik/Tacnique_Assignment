import { describe, expect, it, vi } from 'vitest'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import UserFormDialog from './UserFormDialog'

describe('UserFormDialog', () => {
  it('shows validation errors for empty required fields', async () => {
    render(
      <UserFormDialog
        isOpen
        mode="create"
        initialUser={null}
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    await waitFor(() => {
      expect(screen.getByText('First name is required.')).toBeInTheDocument()
      expect(screen.getByText('Last name is required.')).toBeInTheDocument()
      expect(screen.getByText('Email is required.')).toBeInTheDocument()
      expect(screen.getByText('Department is required.')).toBeInTheDocument()
    })
  })

  it('submits normalized data when form is valid', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    const onClose = vi.fn()

    render(
      <UserFormDialog
        isOpen
        mode="create"
        initialUser={null}
        onClose={onClose}
        onSubmit={onSubmit}
      />,
    )

    fireEvent.change(screen.getByLabelText(/First Name/i), {
      target: { value: '  John ' },
    })
    fireEvent.change(screen.getByLabelText(/Last Name/i), {
      target: { value: ' Doe ' },
    })
    fireEvent.change(screen.getByLabelText(/^Email/i), {
      target: { value: ' John.Doe@Example.com ' },
    })
    fireEvent.change(screen.getByLabelText(/Department/i), {
      target: { value: 'Engineering' },
    })

    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    await waitFor(() => {
      expect(onSubmit).toHaveBeenCalledTimes(1)
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          firstName: 'John',
          lastName: 'Doe',
          email: 'john.doe@example.com',
          department: 'Engineering',
        }),
      )
      expect(onClose).toHaveBeenCalledTimes(1)
    })
  })

  it('shows loading state while edit user data is being fetched', () => {
    render(
      <UserFormDialog
        isOpen
        mode="edit"
        initialUser={null}
        isLoading
        onClose={vi.fn()}
        onSubmit={vi.fn()}
      />,
    )

    expect(screen.getByText('Loading user details…')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
  })
})
