describe('Login', () => {
    it('Realizar login completo com sucesso', () => {
        cy.request({
            method: 'POST',
            url: 'https://serverest.dev/login',
            body: {
                "email": "fulano@qa.com",
                "password": "teste"
            }
        }).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body.message).to.eq('Login realizado com sucesso')
            expect(response.body).to.have.property('authorization')
        })
    }),
    it('Realizar login com sucesso', () => {
        cy.request({
            method: 'POST',
            url: '/login',
            body: {
                email: Cypress.env('email'),
                password: Cypress.env('password')
            }
        }).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body.message).to.eq('Login realizado com sucesso')
            expect(response.body).to.have.property('authorization')
            // Cypress.env('token', response.body.authorization)
        })
    })
})