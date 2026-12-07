Cypress.Commands.add('visitCleanApp', () => {
    cy.visit('/stockflow_controle_estoque.html', {
        onBeforeLoad(window) {
            window.localStorage.clear();
        },
    });
});