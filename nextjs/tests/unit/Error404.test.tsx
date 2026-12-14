import { render, screen } from '@testing-library/react'
import Error404 from '@/components/Error/404'

describe('Error404', () => {
    it('renders the 404 headline', () => {
        render(<Error404 />)

        expect(screen.getByRole('heading', { name: '404 Not Found' })).toBeInTheDocument()
    })
})
