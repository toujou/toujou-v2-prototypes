/// <reference types="cypress" />

import { colorTokens as colors, captureColors } from '../../../../../../cypress/support/colors';
const tokens = Cypress.expose('tokens');

describe('alert [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6')
        cy.visit('/iframe.html?viewMode=story&id=components-alert--alert');
        captureColors();
    });

    it('has correct class and tag name', () => {
        cy.get('toujou-alert').should('have.prop', 'tagName').should('eq', 'TOUJOU-ALERT');
        cy.get('toujou-alert').invoke('attr', 'class').should('eq', 'alert');
    });

    it('has correct attributes', () => {
        cy.get('toujou-alert').should('have.prop', 'role').should('eq', 'alert');
        cy.get('toujou-alert').invoke('attr', 'alert-variant').should('eq', 'primary');
    });

    it('has correct styles', () => {
        cy.get('toujou-alert').should('have.css', 'display', 'flex');
        cy.get('toujou-alert').should('have.css', 'font-size', tokens.type.size.normal);
        cy.get('toujou-alert').should('have.css', 'padding', `${tokens.spacing.s} ${tokens.spacing.normal}`);
        cy.get('toujou-alert').should('have.css', 'border-radius', tokens.borderRadius.normal);
        cy.get('toujou-alert').should('have.css', 'text-decoration', `none`);
        cy.get('toujou-alert').should('have.css', 'color', colors.colorFont);
    });
})

describe('alert - primary [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6')
        cy.visit('/iframe.html?viewMode=story&id=components-alert--alert');
        captureColors();
    });

    it('has correct primary styles', () => {
        cy.get('toujou-alert').invoke('attr', 'alert-variant').should('eq', 'primary');
        cy.get('toujou-alert').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorPrimary}`);
        cy.get('toujou-alert').should('have.css', 'background-color', colors.colorPrimaryO10);
    });
})

describe('alert - secondary [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6')
        cy.visit('/iframe.html?viewMode=story&id=components-alert--alert&args=alertVariant:secondary');
        captureColors();
    });

    it('has correct secondary styles', () => {
        cy.get('toujou-alert').invoke('attr', 'alert-variant').should('eq', 'secondary');
        cy.get('toujou-alert').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorSecondaryDark}`);
        cy.get('toujou-alert').should('have.css', 'background-color', colors.colorSecondaryO10);
    });
})

describe('alert - warning [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6')
        cy.visit('/iframe.html?viewMode=story&id=components-alert--alert&args=alertVariant:warning');
        captureColors();
    });

    it('has correct warning styles', () => {
        cy.get('toujou-alert').invoke('attr', 'alert-variant').should('eq', 'warning');
        cy.get('toujou-alert').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorWarningDarken15}`);
        cy.get('toujou-alert').should('have.css', 'background-color', colors.colorWarningO15);
    });
})

describe('alert - error [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6')
        cy.visit('/iframe.html?viewMode=story&id=components-alert--alert&args=alertVariant:error');
        captureColors();
    });

    it('has correct warning styles', () => {
        cy.get('toujou-alert').invoke('attr', 'alert-variant').should('eq', 'error');
        cy.get('toujou-alert').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorErrorDarken15}`);
        cy.get('toujou-alert').should('have.css', 'background-color', colors.colorErrorDarken25);
    });
})

describe('alert - success [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6')
        cy.visit('/iframe.html?viewMode=story&id=components-alert--alert&args=alertVariant:success');
        captureColors();
    });

    it('has correct success styles', () => {
        cy.get('toujou-alert').invoke('attr', 'alert-variant').should('eq', 'success');
        cy.get('toujou-alert').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorSuccessDarken15}`);
        cy.get('toujou-alert').should('have.css', 'background-color', colors.colorSuccessDarken25);
    });
})

describe('alert - info [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6')
        cy.visit('/iframe.html?viewMode=story&id=components-alert--alert&args=alertVariant:info');
        captureColors();
    });

    it('has correct info styles', () => {
        cy.get('toujou-alert').invoke('attr', 'alert-variant').should('eq', 'info');
        cy.get('toujou-alert').should('have.css', 'border', `${tokens.border.normal} solid ${colors.colorInfoDarken15}`);
        cy.get('toujou-alert').should('have.css', 'background-color', colors.colorInfoO25Alpha);
    });
})

export {}
