/// <reference types="cypress" />
/// <reference types="cypress-real-events" />

import { colorTokens as colors, captureColors } from '../../../../../../cypress/support/colors';
const tokens = Cypress.expose('tokens');

describe('Forms / multi-select input [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--other-inputs');
        captureColors();
        // @ts-ignore
        cy.get('body').resetRealHover();
    });

    it('has correct structure', () => {
        cy.get('.input-group--multi-select').invoke('prop', 'tagName').should('eq', 'TOUJOU-INPUT-GROUP');
        cy.get('.input-group--multi-select input[type="hidden"]').should('exist');
        cy.get('.input-group--multi-select .input-label').should('exist');
        cy.get('.input-group--multi-select .input-description').should('exist');
        cy.get('.input-group--multi-select .form__error').should('exist');
        cy.get('.input-group--multi-select .multi-select option').should('exist');
        cy.get('.input-group--multi-select .multi-select').children('option').should('have.length', 10);
    });

    it('multi-select select input has correct styles', () => {
        cy.get('.multi-select').should('have.css', 'background-color', colors.colorBg);
        cy.get('.multi-select').should('have.css', 'border-radius', tokens.borderRadius.normal);
        cy.get('.multi-select').should('have.css', 'padding', `${tokens.spacing.m} ${tokens.spacing.s} ${tokens.spacing.s}`);
        cy.get('.multi-select').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorFontLight}`);
    });

    it('select has correct hover styles', () => {
        cy.get('.multi-select').realHover();
        cy.get('.multi-select').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorFont}`);
        cy.get('.multi-select').should('have.css', 'outline', `${colors.colorFont} solid ${tokens.border.normal}`);
    });

    it('select has correct focus styles', () => {
        cy.get('.multi-select').focus();
        cy.get('.multi-select').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorPrimary}`);
        cy.get('.multi-select').should('have.css', 'outline', `${colors.colorPrimary} solid ${tokens.border.normal}`);
    });
});

describe('Forms / multi-select input - disabled [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--other-inputs&args=state:disabled');
        captureColors();
        // @ts-ignore
        cy.get('body').resetRealHover();
    });

    it('multi-select has correct disabled styles', () => {
        cy.get('.input-group--multi-select').invoke('attr', 'class').should('contain', 'input-group--disabled');
        cy.get('.input-group--multi-select .multi-select').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorFontLight}`);
        cy.get('.input-group--multi-select .multi-select').should('have.css', 'pointer-events', 'none');
        // @ts-ignore
    });

    it('multi-select has correct hover styles when disabled', () => {
        cy.get('.input-group--multi-select .multi-select').invoke('attr', 'disabled').should('exist');
        cy.get('.input-group--multi-select .multi-select').realHover();
        cy.get('.input-group--multi-select .multi-select').invoke('attr', 'disabled').should('exist');
        // @ts-ignore
    });
});

describe('Forms / multi-select - success [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--other-inputs&args=state:success');
        captureColors();
        // @ts-ignore
        cy.get('body').resetRealHover();
    });

    it('multi-select has correct success styles', () => {
        cy.get('.input-group--multi-select .multi-select').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorSuccess}`);
        cy.get('.input-group--multi-select .multi-select').should('have.css', 'outline', `${colors.colorSuccess} solid ${tokens.border.normal}`);
    });
});

describe('Forms / multi-select - error [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--other-inputs&args=state:error');
        captureColors();
        // @ts-ignore
        cy.get('body').resetRealHover();
    });

    it('multi-select has correct error styles', () => {
        cy.get('.input-group--multi-select .multi-select').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorError}`);
        cy.get('.input-group--multi-select .multi-select').should('have.css', 'outline', `${colors.colorError} solid ${tokens.border.normal}`);
    });
});

export {}
