describe('Usuários', () => {

    it('Deve listar os usuários cadastrados', () => {
        cy.request({
            method: 'GET',
            url: '/usuarios',
        }).then((response) => {
            expect(response.status).to.eq(200)
        })
    });

    it('Deve listar o usuário especifico por id', () => {
        const usuario = {
            _id: "0uxuPY0cbmQhpEz1",
            nome: "Fulano da Silva",
            email: "fulano@qa.com",
            password: "teste",
            administrador: "true"
        };
        cy.request({
            method: 'GET',
            url: `/usuarios/${usuario._id}`,
        }).then((response) => {
            expect(response.status).to.eq(200)
            expect(response.body).to.have.property('_id', usuario._id);
            expect(response.body).to.have.property('nome', usuario.nome);
            expect(response.body).to.have.property('email', usuario.email);
            expect(response.body).to.have.property('administrador', usuario.administrador);
        })
    });

    it('Deve exibir mensagem de erro para usuário não encontrado', () => {
        cy.request({
            method: 'GET',
            url: '/usuarios/1234567890asdfgh',
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.eq(400);
            expect(response.body.message).to.eq('Usuário não encontrado');
            expect(response.body).to.not.have.property('nome');
        })
    })

    it('Deve exibir mensagem de erro para id usuário tamanho diferente de 16', () => {
        cy.request({
            method: 'GET',
            url: '/usuarios/1234567890asdf',
            failOnStatusCode: false
        }).then((response) => {
            expect(response.status).to.eq(400);
            expect(response.body.id).to.eq('id deve ter exatamente 16 caracteres alfanuméricos');
            expect(response.body).to.not.have.property('nome');
        })
    })
})