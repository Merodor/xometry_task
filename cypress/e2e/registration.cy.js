import PrivacySettingsComponent from "../support/components/PrivacySettingsComponent";
import SignUpPage from "../support/pages/SignUpPage";

describe('Signup tests', () => {

  beforeEach(() => {
    // Always visit signup page before each test
    SignUpPage.visit();

    // Check if the privacy modal is visible
    PrivacySettingsComponent.isModalOpened()
      .then(($modal) => {
        if ($modal.length > 0) {
          cy.log("Privacy modal is open → closing it");

          PrivacySettingsComponent.clickAcceptAll();
          PrivacySettingsComponent.checkModalIsClosed();
        } else {
          cy.log("Privacy modal is NOT open → continue");
        }
      });
  });

  // -------------------------------------------------------------
  // UI Renders Correctly
  // -------------------------------------------------------------
  it("should display all required fields", () => {
    cy.get(SignUpPage.selectors.fullname).should("be.visible");
    cy.get(SignUpPage.selectors.email).should("be.visible");
    cy.get(SignUpPage.selectors.jobTitle).should("be.visible");
    cy.get(SignUpPage.selectors.phone).should("be.visible");
    cy.get(SignUpPage.selectors.mailingsSubscription).closest('label').should("be.visible");
    cy.get(SignUpPage.selectors.joinButton).should("be.visible");
  });

  // --------------------------
  // Empty field validation
  // --------------------------
  it("should show error when email is empty", () => {
    cy.get(SignUpPage.selectors.email).clear();
    SignUpPage.clickJoin();

    SignUpPage.getError(SignUpPage.selectors.email)
      .should("be.visible")
      .and("contain", "Required");
  });

  // --------------------------
  // Invalid emails FAILED (Blocked By Captcha, But when solved manually invalid email passed here is BUG)
  // --------------------------
  it("should validate invalid email formats", () => {
    SignUpPage.fillForm({
      fullname: 'Yelena Test',
      jobTitle: 'My job',
      phone: '+37477665544',
    })
    cy.fixture("email-templates.json").then((data) => {
      data.Invalid.forEach((email) => {
        cy.log(`Testing invalid email: ${email}`);

        SignUpPage.typeEmail(email);
        SignUpPage.clickJoin();

        SignUpPage.getError(SignUpPage.selectors.email)
          .should("be.visible")
          .and("contain", "Invalid email");
      });
    });
  });

  // --------------------------
  // Valid emails (optional)
  // --------------------------
  it("should accept valid email formats", () => {
    cy.fixture("email-templates.json").then((data) => {
      data.Valid.forEach((email) => {
        SignUpPage.fillForm({
          fullname: 'Yelena Test',
          jobTitle: 'My job',
          phone: '+37477665544', 
        });

        cy.log(`Testing valid email: ${email}`);

        SignUpPage.typeEmail(email);
        // no inline validation
        SignUpPage.clickJoin();
        // Check success -> log out try again
      });
    });
  });

  // --------------------------
  // Existing email
  // --------------------------
  it("should display error for already registered email", () => {
    const existingEmail = "existing_user@example.com";

    SignUpPage.typeEmail(existingEmail);
    SignUpPage.clickJoin();

    SignUpPage.getError(SignUpPage.selectors.email)
      .should("be.visible")
      .and("contain", "already exists");
  });

  // --------------------------
  // Too short email
  // --------------------------
  it("should reject too-short email", () => {
    const shortEmail = "a@b.c";

    SignUpPage.typeEmail(shortEmail);
    SignUpPage.clickJoin();

    SignUpPage.getError(SignUpPage.selectors.email)
      .should("be.visible")
      .and("contain", "Invalid email");
  });

  // --------------------------
  // Too long email
  // --------------------------
  it("should reject overly long email", () => {
    const longEmail = `${"a".repeat(200)}@example.com`;

    SignUpPage.typeEmail(longEmail);
    SignUpPage.clickJoin();

    SignUpPage.getError(SignUpPage.selectors.email)
      .should("be.visible")
      .and("contain", "Invalid email");
  });

  // --------------------------
  // Multiple emails (comma separated)
  // --------------------------
  it("should reject multiple emails in the field", () => {
    const multiEmail = "user1@example.com, user2@example.com";

    SignUpPage.typeEmail(multiEmail);
    SignUpPage.clickJoin();

    SignUpPage.getError(SignUpPage.selectors.email)
      .should("be.visible")
      .and("contain", "Invalid email");
  });
});