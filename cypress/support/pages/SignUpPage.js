import Page from "./Page";

export class SignUpPage extends Page {
    url = '/sign_up';

    // All selectors stored in one place
    selectors = {
        fullname: '[data-testid="SignUpForm__Name--Input"]',
        email: '[data-testid="SignUpForm__Email--Input"]',
        jobTitle: '[data-testid="SignUpForm__JobTitle--Input"]',
        phone: '[data-testid="SignUpForm__Phone--Input"]',
        mailingsSubscription: '[data-testid="SignUpForm__Mail--Checkbox"]',
        joinButton: '[data-testid="SignUpForm__Submit--Button"]',
    };

    // ---------- Actions ----------

    typeFullName(name) {
        cy.get(this.selectors.fullname).clear().type(name);
    }

    typeEmail(email) {
        cy.get(this.selectors.email).clear().type(email);
    }

    typeJobTitle(title) {
        cy.get(this.selectors.jobTitle).clear().type(title);
    }

    typePhone(phone) {
        cy.get(this.selectors.phone).clear().type(phone);
    }

    toggleMailSubscription() {
        cy.get(this.selectors.mailingsSubscription).click();
    }

    clickJoin() {
        cy.get(this.selectors.joinButton).click();
    }

    /**
     * Fill complete signup form
     * @param {Object} data - form data: { fullname, email, jobTitle, phone, subscribe }
     */
    fillForm(data) {
        if (data.fullname) this.typeFullName(data.fullname);
        if (data.email) this.typeEmail(data.email);
        if (data.jobTitle) this.typeJobTitle(data.jobTitle);
        if (data.phone) this.typePhone(data.phone);

        if (data.subscribe === true) {
            cy.get(this.selectors.mailingsSubscription)
              .check({ force: true });
        }

        if (data.subscribe === false) {
            cy.get(this.selectors.mailingsSubscription)
              .uncheck({ force: true });
        }
    }

    // ---------- Error Getter ----------

    getError(selector) {
        return cy.get(selector).closest('.ant-form-item-control').find('.ant-form-item-explain-error');
    }
}

export default new SignUpPage();
