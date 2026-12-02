/// <reference types="cypress" />

import { colorTokens as colors, captureColors } from '../../../../../../cypress/support/colors';
const tokens = Cypress.expose('tokens');

describe('Forms / input label [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--text-inputs');
        captureColors();
    });

    it('has correct styles', () => {
        cy.get('.input-group--text .input-label').then((label) => {
           expect(label).to.have.prop('tagName').equal('LABEL');
           expect(label).to.have.css('position').equal('absolute');
           expect(label).to.have.css('top').equal(tokens.spacing.s);
           expect(label).to.have.css('left').equal(tokens.spacing.s);
           expect(label).to.have.css('font-size').equal(tokens.type.size.xs);
           expect(label).to.have.css('color').equal(colors.colorFont);
           expect(label).to.have.css('z-index').equal('1');
        });
    });

    it('has correct styles when group has focus', () => {
        cy.get('.input-group--text .input--text').focus();
        cy.get('.input-group--text .input-label').should('have.css', 'color', colors.colorPrimary);
    });
});

describe('Forms / input label - disabled group [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--text-inputs&args=state:disabled');
        captureColors();
    });

    it('has correct styles when group is disabled', () => {
        cy.get('.input-group--text .input-label').should('have.css', 'color', colors.colorFontLight);
    });
})

describe('Forms / input label - success group [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--text-inputs&args=state:success');
        captureColors();
    });

    it('has correct styles when group has success', () => {
        cy.get('.input-group--text .input-label').should('have.css', 'color', colors.colorSuccess);
    });
})

describe('Forms / input label - error group [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--text-inputs&args=state:error');
        captureColors();
    });

    it('has correct styles when group has error', () => {
        cy.get('.input-group--text .input-label').should('have.css', 'color', colors.colorError);
    });
})

export {}
