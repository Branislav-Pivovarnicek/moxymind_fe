describe(' Login Page', () => {
  beforeEach(() => {
    
  });

    it('Test-01 Should display the login page', () => {
        cy.visit('/');
        cy.wait(500);
        cy.get(".login_logo").should('be.visible').and('contain', 'Swag Labs');  // Check page header
        cy.get('#user-name').should('be.visible').and('have.attr','placeholder','Username');  // Check if username input is visible and has correct placeholder
        cy.get('#password').should('be.visible').and('have.attr','placeholder','Password');  // Check if password input is visible and has correct placeholder
        cy.get('#login-button').should('be.visible').and('contain', 'Login');  // Check if login button is visible and has correct text
    });

    it('Test-02 Login without password', () => {
        cy.visit('/');
        cy.wait(500);
        cy.get('#user-name').type(Cypress.env('username'));
        cy.get('#login-button').click();
        cy.get('[data-test="error"]').should('be.visible').and('contain', 'Password is required');  // Verify error message for missing password  
        cy.get('[data-test="error-button"]').click();  // Close the error message
        cy.get('[data-test="error"]').should('not.exist');  // Verify that the error message is closed
    });

    it('Test-03 Login with invalid password', () => {
        cy.visit('/');
        cy.wait(500);
        cy.get('#user-name').type(Cypress.env('username'));
        cy.get('#password').type('wrong_password');
        cy.get('#login-button').click();
        cy.get('[data-test="error"]').should('be.visible').and('contain','Username and password do not match any user in this service');
        cy.get('[data-test="error-button"]').click();  // Close the error message
        cy.get('[data-test="error"]').should('not.exist');  // Verify that the error message is closed)
    });

    it('Test-04 Login with valid credentials', () => {
        cy.visit('/');
        cy.get('#user-name').type(Cypress.env('username'));
        cy.get('#password').type(Cypress.env('password'));
        cy.get('#login-button').click();
        cy.wait(500);
        cy.url().should('include', '/inventory.html');  // Verify that the URL is correct after login
        cy.get('#login-button').should('not.exist');  // Verify that the login button is no longer visible
    })

    it('Test-05 Logout from eshop', () => {
        cy.visit('/');
        cy.get('#user-name').type(Cypress.env('username'));
        cy.get('#password').type(Cypress.env('password'));
        cy.get('#login-button').click();
        cy.wait(500);
        cy.get('.app_logo').should('be.visible').and('contain','Swag Labs');  // Verify that we are on the inventory page
        cy.get('#react-burger-menu-btn').should('be.visible').click();  // Open the side menu
        cy.get('#logout_sidebar_link').should('be.visible').click();  // Click the logout link')
        cy.url().should('eq', Cypress.config().baseUrl);  // Verify that we are back on the login page
        cy.get('#login-button').should('be.visible');  // Verify that the login button is visible again
    });
});