export class Page {
    url = '';

    visit() {
        cy.visit(this.url);
    }
}

export default Page;
