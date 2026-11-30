Cypress.Commands.add('visitCleanApp', () => {
    cy.visit('/index.html', {
        onBeforeLoad(window) {
            window.localStorage.clear();
        },
    });
});