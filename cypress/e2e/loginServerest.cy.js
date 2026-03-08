describe('Login', () => {

    it('Realizar login com sucesso', () => {
        cy.request({
            method: 'POST',
            url: '/login',
            body: {
                email: cy.env('email'),
                password: cy.env('password')
            }
        }).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body.message).to.eq('Login realizado com sucesso')
            expect(response.body).to.have.property('authorization')
            cy.env('token', response.body.authorization)
        })
    });

    it('Realizar login com sucesso, otimizado', () => {
        cy.login().then((token) => {
            expect(token).to.exist
            expect(token).to.include('Bearer')
        })

    })

})
