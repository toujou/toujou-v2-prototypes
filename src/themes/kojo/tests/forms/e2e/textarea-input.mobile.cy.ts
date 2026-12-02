/// <reference types="cypress" />
/// <reference types="cypress-real-events" />

import { colorTokens as colors, captureColors } from '../../../../../../cypress/support/colors';
const tokens = Cypress.expose('tokens');

describe('Forms / textarea [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--textarea-inputs');
        captureColors();
        // @ts-ignore
        cy.get('body').resetRealHover();
    });

    it('textarea has correct styles', () => {
        cy.get('.input-group--textarea .input--textarea').then((textInput) => {
            expect(textInput).to.exist;
            expect(textInput).to.have.css('position').equal('relative');
            expect(textInput).to.have.css('border').equal(`${tokens.border.normal} solid ${colors.colorFontLight}`);
            expect(textInput).to.have.css('background-color').equal(colors.colorBg);
            expect(textInput).to.have.css('padding').equal(`${tokens.spacing.m} ${tokens.spacing.s} ${tokens.spacing.s}`);
            expect(textInput).to.have.css('color').equal(colors.colorFont);
            expect(textInput).to.have.css('font-size').equal(tokens.type.size.normal);
            expect(textInput).to.have.css('font-weight').equal(tokens.type.fontWeight.normal);
        });
        cy.get('.input-group--textarea .input--textarea').realHover();
        cy.get('.input-group--textarea .input--textarea').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorFont}`)
    });

    it('textarea has correct hover styles', () => {
        cy.get('.input-group--textarea .input--textarea').realHover();
        cy.get('.input-group--textarea .input--textarea').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorFont}`)
    });

    it('textarea has correct focus styles', () => {
        cy.get('.input-group--textarea .input--textarea').focus();
        cy.get('.input-group--textarea .input--textarea').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorPrimary}`)
    });
});

describe('Forms / textarea - disabled [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--textarea-inputs&args=state:disabled');
        captureColors();
        // @ts-ignore
        cy.get('body').resetRealHover();
    });

    it('textarea has correct disabled styles', () => {
        cy.get('.input-group--textarea .input--textarea').invoke('attr', 'disabled').should('exist');
        cy.get('.input-group--textarea .input--textarea').should('have.css', 'color', colors.colorFontLight)
        cy.get('.input-group--textarea .input--textarea').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorFontLight}`);
        cy.get('.input-group--textarea .input--textarea').should('have.css', 'pointer-events', 'none');
    });

    it('textarea has correct hover styles when disabled', () => {
        cy.get('.input-group--textarea .input--textarea').invoke('attr', 'disabled').should('exist');
        cy.get('.input-group--textarea .input--textarea').realHover();
        cy.get('.input-group--textarea .input--textarea').invoke('attr', 'disabled').should('exist');
    });
});

describe('Forms / textarea - success [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--textarea-inputs&args=state:success');
        captureColors();
        // @ts-ignore
        cy.get('body').resetRealHover();
    });

    it('textarea has correct success styles', () => {
        cy.get('.input-group--textarea .input--textarea').should('have.css', 'color', colors.colorFont)
        cy.get('.input-group--textarea .input--textarea').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorSuccess}`);
        cy.get('.input-group--textarea .input--textarea').should('have.css', 'outline', `${colors.colorSuccess} solid ${tokens.border.normal}`);
    });
});

describe('Forms / textarea - error [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--textarea-inputs&args=state:error');
        captureColors();
        // @ts-ignore
        cy.get('body').resetRealHover();
    });

    it('textarea has correct success styles', () => {
        cy.get('.input-group--textarea .input--textarea').should('have.css', 'color', colors.colorFont)
        cy.get('.input-group--textarea .input--textarea').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorError}`);
        cy.get('.input-group--textarea .input--textarea').should('have.css', 'outline', `${colors.colorError} solid ${tokens.border.normal}`);
    });
});

export {}
