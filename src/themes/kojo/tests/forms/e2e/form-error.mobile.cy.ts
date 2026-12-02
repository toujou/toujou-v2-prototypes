/// <reference types="cypress" />

import { colorTokens as colors, captureColors } from '../../../../../../cypress/support/colors';
const tokens = Cypress.expose('tokens');

describe('Forms / form error [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--text-inputs');
        captureColors();
    });

    it('has correct styles', () => {
        cy.get('.input-group--text .form__error').then((errorEl) => {
            expect(errorEl).to.have.prop('tagName').equal('SPAN');
            expect(errorEl).to.have.css('display').equal('none');
            expect(errorEl).to.have.css('order').equal('20');
            expect(errorEl).to.have.css('color').equal(colors.colorError);
            expect(errorEl).to.have.css('padding').equal(`0px ${tokens.spacing.xs}`);
            expect(errorEl).to.have.css('font-size').equal(tokens.type.size.s);
            expect(errorEl).to.have.css('grid-column').equal('1 / -1');
        });
    });
})

describe('Forms / form error - visible [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--text-inputs&args=state:error');
    });

    it('has correct styles', () => {
        cy.get('.input-group--text.input-group--has-error').should('exist');
        cy.get('.input-group--text .form__error').should('have.css', 'display', 'block');
    });
})

export {}
