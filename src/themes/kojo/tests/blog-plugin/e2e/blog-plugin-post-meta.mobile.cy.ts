/// <reference types="cypress" />

import { colorTokens as colors, captureColors } from '../../../../../../cypress/support/colors';
const tokens = Cypress.expose('tokens');

describe('blog plugin: post meta [mobile]', () => {
    beforeEach(() => {
        cy.viewport('iphone-6');
        cy.visit('/iframe.html?viewMode=story&id=components-blog-plugin--post-meta');
        captureColors();
        // @ts-ignore
        cy.get('body').resetRealHover();
    });

    it('has correct structure', () => {
        cy.get('.post-meta').should('exist');
        cy.get('.post-meta').children('.post-meta__group').should('have.length', 5);
        cy.get('.post-meta .post-meta__group:nth-child(1) .post-meta__author-avatar').should('exist');
        cy.get('.post-meta .post-meta__group:nth-child(1) .post-meta__text').should('exist');
        cy.get('.post-meta .post-meta__group:nth-child(2) .chip').should('exist');
        cy.get('.post-meta .post-meta__group:nth-child(3) .chip').should('exist');
        cy.get('.post-meta .post-meta__group:nth-child(4) .icon').should('exist');
        cy.get('.post-meta .post-meta__group:nth-child(4) .post-meta__text').should('exist');
        cy.get('.post-meta .post-meta__group:nth-child(5) .icon').should('exist');
        cy.get('.post-meta .post-meta__group:nth-child(5) .post-meta__text').should('exist');
    });

    it('has correct post meta styles', () => {
        cy.get('.post-meta').should('have.css', 'background-color', colors.colorBlackO05);
        cy.get('.post-meta').should('have.css', 'padding', tokens.spacing.m);
        cy.get('.post-meta').should('have.css', 'width', '311px');
        cy.get('.post-meta').should('have.css', 'max-width', '960px');
        cy.get('.post-meta').should('have.css', 'border-radius', tokens.borderRadius.normal);
        cy.get('.post-meta').should('have.css', 'margin', `${tokens.spacing.l} ${tokens.spacing.normal}`);
        cy.get('.post-meta').should('have.css', 'display', 'flex');
        cy.get('.post-meta').should('have.css', 'flex-direction', 'row');
        cy.get('.post-meta').should('have.css', 'align-items', 'center');
        cy.get('.post-meta').should('have.css', 'justify-content', 'flex-start');
        cy.get('.post-meta').should('have.css', 'flex-wrap', 'wrap');
        cy.get('.post-meta').should('have.css', 'gap', `${tokens.spacing.normal} ${tokens.spacing.l}`);

        cy.get('.post-meta .post-meta__group:nth-child(1)').should('have.css', 'display', 'flex');
        cy.get('.post-meta .post-meta__group:nth-child(1)').should('have.css', 'flex-direction', 'row');
        cy.get('.post-meta .post-meta__group:nth-child(1)').should('have.css', 'align-items', 'center');
        cy.get('.post-meta .post-meta__group:nth-child(1)').should('have.css', 'justify-content', 'flex-start');
        cy.get('.post-meta .post-meta__group:nth-child(1)').should('have.css', 'gap', tokens.spacing.s);
        cy.get('.post-meta .post-meta__group:nth-child(1)').should('have.css', 'text-decoration', 'none');

        cy.get('.post-meta .post-meta__group:nth-child(1) .post-meta__author-avatar').should('have.css', 'height', tokens.spacing.xl);
        cy.get('.post-meta .post-meta__group:nth-child(1) .post-meta__author-avatar').should('have.css', 'width', tokens.spacing.xl);
        cy.get('.post-meta .post-meta__group:nth-child(1) .post-meta__author-avatar').should('have.css', 'border-radius', tokens.borderRadius.circle);
        cy.get('.post-meta .post-meta__group:nth-child(1) .post-meta__author-avatar').should('have.css', 'object-fit', 'cover');

        cy.get('.post-meta .post-meta__group:nth-child(1) .post-meta__text').should('have.css', 'margin', '0px');
        cy.get('.post-meta .post-meta__group:nth-child(1) .post-meta__text').should('have.css', 'font-family', tokens.type.fontFamily.text);
        cy.get('.post-meta .post-meta__group:nth-child(1) .post-meta__text').should('have.css', 'font-size', tokens.type.size.normal);
        cy.get('.post-meta .post-meta__group:nth-child(1) .post-meta__text').should('have.css', 'color', colors.colorFont);

        cy.get('.post-meta .post-meta__group:nth-child(4) .icon').should('have.css', 'background-color', colors.colorFont);
        cy.get('.post-meta .post-meta__group:nth-child(4) .icon').should('have.css', '-webkit-mask-image', 'url("http://localhost:6006/src/themes/kojo/assets/icons/icon-article.svg")');

        cy.get('.post-meta .post-meta__group:nth-child(5) .icon').should('have.css', 'background-color', colors.colorFont);
        cy.get('.post-meta .post-meta__group:nth-child(5) .icon').should('have.css', '-webkit-mask-image', 'url("http://localhost:6006/src/themes/kojo/assets/icons/icon-calendar-lines.svg")');
    });
});

export {}
