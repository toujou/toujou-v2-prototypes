/// <reference types="cypress" />
/// <reference types="cypress-real-events" />

import { colorTokens as colors, captureColors } from '../../../../../../cypress/support/colors';
const tokens = Cypress.expose('tokens');

describe('Forms / single checkbox input [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--checkbox-inputs');
        captureColors();
        // @ts-ignore
        cy.get('body').resetRealHover();
    });

    it('has correct structure', () => {
        cy.get('.input-group--check').invoke('prop', 'tagName').should('eq', 'TOUJOU-INPUT-GROUP');
        cy.get('.input-group--check').invoke('prop', 'class').should('contain', 'checkbox-group');
        cy.get('.input-group--check .checkbox-group').should('exist');
        cy.get('.input-group--check .checkbox-group .checkbox').should('exist');
        cy.get('.input-group--check .checkbox-group .checkbox-group__label').should('exist');
        cy.get('.input-group--check .checkbox-group .input-description.input-description--checkbox-group').should('exist');
        cy.get('.input-group--check .form__error').should('exist');
    });

    it('select input has correct styles', () => {
        cy.get('.input-group--check .checkbox-group').then((checkboxGroup) => {
            expect(checkboxGroup).to.have.css('display').equal('grid');
            expect(checkboxGroup).to.have.css('grid-gap').equal(`0px ${tokens.spacing.s}`);
        });
        cy.get('.input-group--check .checkbox').then((checkbox) => {
            expect(checkbox).to.have.css('appearance').equal('none');
            expect(checkbox).to.have.css('height').equal('16px');
            expect(checkbox).to.have.css('width').equal('16px');
            expect(checkbox).to.have.css('background-color').equal(colors.colorBg);
            expect(checkbox).to.have.css('border').equal(`${tokens.border.m} solid ${colors.colorFont}`);
            expect(checkbox).to.have.css('border-radius').equal(tokens.borderRadius.s);
            expect(checkbox).to.have.css('position').equal('relative');
        });
    });

    it('select has correct hover styles', () => {
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorFont}`);
        cy.get('.input-group--check:first-child .checkbox-group').realHover();
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorPrimary}`);
        // @ts-ignore
        cy.get('.input-group--check:first-child .checkbox-group').resetRealHover();
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorFont}`);
        cy.get('.input-group--check:first-child .checkbox').realHover();
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorPrimary}`);
    });

    it('select has correct checked styles', () => {
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorFont}`);
        cy.get('.input-group--check:first-child .checkbox').click();
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorPrimary}`);
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'background-color', colors.colorPrimary);
        // @ts-ignore
        cy.get('.input-group--check:first-child .checkbox').after('background-color').should('eq', colors.colorBg);
        // @ts-ignore
        cy.get('.input-group--check:first-child .checkbox').after('-webkit-mask-image').should('contain', 'check');
        cy.get('.input-group--check:first-child .checkbox').realHover();
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorPrimaryLight}`);
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'background-color', colors.colorPrimaryLight);
        // @ts-ignore
        cy.get('.input-group--check:first-child .checkbox').after('background-color').should('eq', colors.colorBg);
        // @ts-ignore
        cy.get('.input-group--check:first-child .checkbox').after('-webkit-mask-image').should('contain', 'check');
    });

    it('select has correct focus styles', () => {
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorFont}`);
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'outline', 'rgb(0, 0, 0) none 1.5px');
        cy.get('.input-group--check:first-child .checkbox').focus();
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorFont}`);
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'outline', `${colors.colorPrimary} solid ${tokens.border.m}`);

    });
});

describe('Forms / checkbox input - disabled [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--checkbox-inputs&args=state:disabled');
        captureColors();
        // @ts-ignore
        cy.get('body').resetRealHover();
    });

    it('checkbox has correct disabled styles', () => {
        cy.get('.input-group--check:first-child').invoke('attr', 'class').should('contain', 'input-group--disabled');
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorFontLight}`);
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorFontLight}`);
    });

    it('checkbox has correct hover styles when disabled', () => {
        cy.get('.input-group--check:first-child .checkbox-group').realHover()
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorFontLight}`);
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorFontLight}`);
        cy.get('.input-group--check:first-child .checkbox').realHover()
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorFontLight}`);
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorFontLight}`);
    });
});

describe('Forms / checkbox - success [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--checkbox-inputs&args=state:success');
        captureColors();
        // @ts-ignore
        cy.get('body').resetRealHover();
    });

    it('radio group has correct success styles', () => {
        cy.get('.input-group--check:first-child').invoke('attr', 'class').should('contain', 'input-group--has-success');
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorPrimary}`);
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'background-color', colors.colorBg);
        cy.get('.input-group--check:first-child .checkbox').click();
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorPrimary}`);
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'background-color', colors.colorPrimary);
        // @ts-ignore
        cy.get('.input-group--check:first-child .checkbox').after('-webkit-mask-image').should('contain', 'check');
        // @ts-ignore
        cy.get('.input-group--check:first-child .checkbox').after('background-color').should('contain', colors.colorBg);
    });
});

describe('Forms / checkbox - error [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-forms--checkbox-inputs&args=state:error');
        captureColors();
        // @ts-ignore
        cy.get('body').resetRealHover();
    });

    it('radio group has correct success styles', () => {
        cy.get('.input-group--check:first-child').invoke('attr', 'class').should('contain', 'input-group--has-error');
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorError}`);
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'background-color', colors.colorErrorO25Alpha);
        cy.get('.input-group--check:first-child .checkbox').click();
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'border', `${tokens.border.m} solid ${colors.colorError}`);
        cy.get('.input-group--check:first-child .checkbox').should('have.css', 'background-color', colors.colorError);
        // @ts-ignore
        cy.get('.input-group--check:first-child .checkbox').after('-webkit-mask-image').should('contain', 'check');
        // @ts-ignore
        cy.get('.input-group--check:first-child .checkbox').after('background-color').should('contain', colors.colorBg);
    });
});

export {}
