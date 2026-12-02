/// <reference types="cypress" />

import { colorTokens as colors, captureColors } from '../../../../../../cypress/support/colors';
const tokens = Cypress.expose('tokens');

describe('blog plugin: footer [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-blog-plugin--footer');
        captureColors();
        // @ts-ignore
        cy.get('body').resetRealHover();
    });

    it('has correct structure', () => {
        cy.get('.blog-footer').should('exist');
        cy.get('.blog-footer .blog-footer__content').should('exist');
        cy.get('.blog-footer .blog-footer__content').children('.chips-list').should('have.length', 2);
    });

    it('has correct footer styles', () => {
        cy.get('.blog-footer').should('have.css', 'padding', `${tokens.spacing.l} 0px`);
        cy.get('.blog-footer').should('have.css', 'background-color', colors.colorPrimary);

        cy.get('.blog-footer .chips-list__title').should('have.css', 'color', colors.colorBg);
    });
});

export {}
