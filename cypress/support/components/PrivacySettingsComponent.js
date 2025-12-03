export class PrivacySettingsComponent {
    // --- Selectors inside Shadow DOM ---

    // Get the root element containing the shadow DOM
    shadowRoot = () => cy.get('#usercentrics-root').shadow();

    // The main modal container inside the shadow DOM
    modalContainer = () => this.shadowRoot().find('#uc-center-container');

    // Button to "Continue without accepting"
    continueWithoutAcceptingButton = () =>
        this.shadowRoot().find('[data-testid="uc-cnil-deny-all"]');

    // Button to "Accept All" services
    acceptAllButton = () =>
        this.shadowRoot().find('[data-testid="uc-accept-all-button"]');

    // Button to "Deny" all services
    denyAllButton = () =>
        this.shadowRoot().find('[data-testid="uc-deny-all-button"]');

    // Button to view "More" settings
    moreSettingsButton = () =>
        this.shadowRoot().find('[data-testid="uc-more-button"]');

    // --- Action Methods ---

    clickContinueWithoutAccepting() {
        this.continueWithoutAcceptingButton().click();
        return this;
    }

    clickAcceptAll() {
        this.acceptAllButton().click();
        return this;
    }

    clickDenyAll() {
        this.denyAllButton().click();
        return this;
    }

    clickMoreSettings() {
        this.moreSettingsButton().click();
        return this;
    }

    // --- Check/Assertion Methods ---

    checkModalIsOpened() {
        this.modalContainer().should('be.visible');
        return this;
    }

    isModalOpened() {
        return this.modalContainer({ timeout: 30000 });
    }

    checkModalIsClosed() {
        this.modalContainer().should('not.exist');
        return this;
    }
}

export default new PrivacySettingsComponent();
