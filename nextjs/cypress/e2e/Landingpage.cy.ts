describe('Landing page', () => {
    it('redirects to the default language', () => {
        cy.visit('/')
        cy.url().should('include', '/de')
        cy.contains('Lang: de')
    })

    it('renders the english version', () => {
        cy.visit('/en')
        cy.contains('Lang: en')
    })
})
